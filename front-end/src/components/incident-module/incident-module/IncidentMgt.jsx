import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MainPageComponent, CountdownTimer } from "../../middleware.jsx";
import { useAuth } from "../../../hooks/useAuth.jsx";
import configuration from "../../../AppConfig.js";
import Toaster from "../../toaster.jsx";
import Unauthorised from "../../UnAuthorised.jsx";
import IncidentFilters from "./incident-mgt-components/incident-filters.jsx";
import IncidentTable from "./incident-mgt-components/incident-table.jsx";
import KnownErrorsTable from "./incident-mgt-components/incident-known-errors-table.jsx";
import ReadOnlyFilters from "./incident-mgt-components/incident-loading-filters.jsx";
import IncidentModal from "./incident-mgt-components/incident-modal.jsx";

const environment = import.meta.env.VITE_ENV;
const apiKey =
  environment === "dev"
    ? import.meta.env.VITE_DEV_API_KEY
    : import.meta.env.VITE_PROD_API_KEY;
const appName =
  environment === "dev"
    ? import.meta.env.VITE_DEV_APP_NAME
    : import.meta.env.VITE_PROD_APP_NAME;
const authorize_url = configuration["endpoints"]["authorizeUser"][environment];
const base_url_others =
  configuration["endpoints"]["oneMonitor_base_endpoint"][environment]["others"];

// Get today's date in YYYY-MM-DDTHH:MM format for datetime-local input fields
const getTodayInputFormat = (direction) => {
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, "0");
  const day = today.getDate().toString().padStart(2, "0");
  if (direction === "start") {
    return `${year}-${month}-${day} ${"00"}:${"00"}`;
  } else if (direction === "end") {
    return `${year}-${month}-${day} ${"23"}:${"59"}`;
  } else {
    const hour = today.getHours().toString().padStart(2, "0");
    const minute = today.getMinutes().toString().padStart(2, "0");
    return `${year}-${month}-${day} ${hour}:${minute}`;
  }
};

function CustomLoader({}) {
  return (
    <div className="flex mt-12 items-center justify-center bg-white">
      <div
        className={
          "w-24 h-24 border-4 border-blue-300 border-t-transparent rounded-full animate-spin"
        }
      ></div>
    </div>
  );
}

function CustomHeaderComponent() {
  const { user } = useAuth();

  let firstName = "";
  let lastName = "";

  try {
    const localPart = user.split("@")[0];

    if (localPart.includes(".")) {
      // Case: firstname.lastname
      [firstName, lastName] = localPart.split(".");
    } else {
      // No dot, treat as full name
      firstName = localPart;
      lastName = "";
    }
  } catch (err) {
    firstName = "";
    lastName = "";
  }

  const capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  const userName = lastName
    ? `${capitalize(firstName)} ${capitalize(lastName)}`
    : capitalize(firstName);
  return (
    <>
      <header className="bg-white border-b px-5 py-1 mt-2 mb-2 rounded-lg">
        <div className="flex-col space-y-1 mt-1 py-1  sm:flex sm:flex-row sm:items-center sm:px-6 md:py-1">
          <div className="flex items-center">
            <div className="h-6 w-6 text-gray-500">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              </svg>
            </div>
            <div className="ml-2">
              <h1 className="text-sm font-medium">Incidents</h1>
            </div>
          </div>
          <div className="flex ml-auto sm:items-center">
            <div className="text-sm text-gray-500">Welcome, {userName}</div>
          </div>
        </div>
      </header>
    </>
  );
}

function CustomDashboardComponent({ children }) {
  return (
    <>
      <main className="flex-1 px-6 py-2 bg-white">{children}</main>
    </>
  );
}

const downloadCSV = (incidentData) => {
  const headers = [
    "ID",
    "Start Date",
    "End Date",
    "Response (mins)",
    "Platform",
    "Root Cause",
    "Category",
    "Priority",
    "Status",
  ];
  const csvContent = [
    headers.join(","),
    ...incidentData.map((incident) =>
      [
        incident.id,
        incident.starttime,
        incident.endtime || "",
        incident.supportresponsetime || "",
        `"${incident.platform}"`,
        `"${incident.root_cause_desc.replace(/"/g, '""')}"`,
        incident.root_cause_catg || "",
        incident.priority || "",
        incident.status,
      ].join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `incidents_${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};

export default function IncidentManagement() {
  // query paramters to initialize filters
  const navigate = useNavigate();
  const locationSearch = useLocation().search;
  let currentParams = new URLSearchParams(locationSearch);

  const todayInputStart = getTodayInputFormat("start");
  const todayInputEnd = getTodayInputFormat("end");

  // state for data fetching and rendering
  const data_refresh_others = 300000; // milliseconds == 5 minutes
  const [isLoadingAll, setIsLoadingAll] = useState(false);
  const [modulePermissions, setModulePermissions] = useState({});
  const { user, AuthToken } = useAuth();
  const [pageData, setPageData] = useState([]);
  // const [filteredData, setFilteredData] = useState([]);
  const [retrying, setRetrying] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [authRetrying, setAuthRetrying] = useState(null);
  const [authRetryCount, setAuthRetryCount] = useState(0);
  const [error, setError] = useState("");
  const [updateSuccess, setUpdateSuccess] = useState(null);
  const [updateError, setUpdateError] = useState(null);

  // Separate state for filter inputs and applied filters
  const [fromDateInput, setFromDateInput] = useState(() => {
    return currentParams.get("start")?.replace("T", " ") || todayInputStart;
  });
  const [toDateInput, setToDateInput] = useState(() => {
    return currentParams.get("end")?.replace("T", " ") || todayInputEnd;
  });
  const [platformSearch, setPlatformSearch] = useState(
    () => currentParams.get("search") || ""
  );
  const [appliedFromDate, setAppliedFromDate] = useState(() => {
    return currentParams.get("start")?.replace("T", " ") || todayInputStart;
  });
  const [appliedToDate, setAppliedToDate] = useState(() => {
    return currentParams.get("end")?.replace("T", " ") || todayInputEnd;
  });

  // state for active tabs
  const [activeTab, setActiveTab] = useState("Incidents");
  const dropdownRef = useRef(null);

  const [selectedIncidents, setSelectedIncidents] = useState([]);
  const [isBulkUpdate, setIsBulkUpdate] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(
    () => currentParams.get("status") || "All"
  );
  const [selectedPriority, setSelectedPriority] = useState(
    () => currentParams.get("priority") || "All"
  );
  const [selectedDuration, setSelectedDuration] = useState(
    () => currentParams.get("duration") || "All"
  );
  const [editedKey, setEditedKey] = useState("");
  const [saveButtonClickCounter, setSaveButtonClickCounter] = useState(0);
  const [addToKnownButtonCounter, setAddToKnownButtonCounter] = useState(0);
  const [approvalButtonCounter, setApprovalButtonCounter] = useState(0);
  const [knownApprovalStatus, setKnownApprovalStatus] = useState("");
  const [rejectionButtonCounter, setRejectionButtonCounter] = useState(0);
  const [finishUpdatesClickCounter, setFinishUpdatesClickCounter] = useState(0);
  const [isDisplayingMore, setIsDisplayingMore] = useState(false);
  const [addButtonClickability, setAddButtonClickability] = useState(true);
  const [buttonSpinner, setButtonSpinner] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentKnownPage, setCurrentKnownPage] = useState(1);
  const [lastFormattedValue, setLastFormattedValue] = useState("");

  const itemsPerPage = 10;
  const knownItemsPerPage = 10; // Same as incidents or adjust as needed

  // Convert date string from YYYY-MM-DD HH:MM to Date object for comparison
  const parseDate = (dateString) => {
    const [datePart, timePart] = dateString.split(" ");
    const [year, month, day] = datePart.split("-");
    const [hour, minute] = timePart ? timePart.split(":") : ["00", "00"];
    return new Date(
      Number.parseInt(year),
      Number.parseInt(month) - 1,
      Number.parseInt(day),
      Number.parseInt(hour),
      Number.parseInt(minute)
    );
  };

  // Convert date string from YYYY-MM-DD HH:MM to minutes
  const convertDateStrToMins = (dateString) => {
    const convertedDate = parseDate(dateString);
    const totalMinutes = Math.floor(convertedDate.getTime() / 60000);
    return totalMinutes;
  };

  const fetchWithRetry = async (url, retries = 2, delay = 1000) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        setRetrying(error.message + " Retrying...");
        setRetryCount(retries);
        await new Promise((resolve) => setTimeout(resolve, delay));
        return fetchWithRetry(url, retries - 1, delay);
      } else {
        const errMsg = typeof error !== "string" ? error.message : error;
        throw errMsg;
      }
    }
  };

  const authorizeUserWithRetry = async (retries = 2, delay = 1000) => {
    try {
      const response = await fetch(authorize_url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${AuthToken}`,
          "Content-Type": "application/json",
          "X-App-Name": appName,
          "X-Api-key": apiKey,
        },
      });

      const authResult = await response.json();
      return authResult;
    } catch (error) {
      if (retries > 0) {
        setAuthRetrying(error.message + " Retrying Authorization...");
        setAuthRetryCount(retries);
        await new Promise((resolve) => setTimeout(resolve, delay));
        return authorizeUserWithRetry(retries - 1, delay);
      } else {
        const errMsg = typeof error !== "string" ? error.message : error;
        throw errMsg;
      }
    }
  };

  const getData = async (url) => {
    setIsLoadingAll(true);
    try {
      const authResult = await authorizeUserWithRetry();
      if (authResult.status === "success") {
        setModulePermissions(authResult.data.modulePermissions);
        const response = await fetchWithRetry(url);
        const result = await response.json();
        setPageData(result);
        // setFilteredData(result["incidents_report"]); //still thinking about best way to do this...this means only incidents_report will be filtered
        setRetrying(null);
      } else {
        navigate("//", {
          state: {
            error: `Auth error - ${authResult.message} Please login again`,
          },
        }); // Go home but display pop up
      }
    } catch (error) {
      setError(error);
      setRetrying(null);
      setTimeout(() => {
        window.location.reload();
      }, 15000); // Automatically refresh in 15 seconds
    } finally {
      setIsLoadingAll(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDisplayingMore(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDisplayingMore]);

  useEffect(() => {
    const pathName = `${base_url_others}getIncidentsData/startDate/${appliedFromDate.replace(
      "T",
      " "
    )}/endDate/${appliedToDate.replace("T", " ")}`;

    //call immediately
    getData(pathName);

    //schedule call
    const interval = setInterval(() => {
      getData(pathName);
    }, data_refresh_others);

    return () => {
      clearInterval(interval);
    };
  }, [appliedFromDate, appliedToDate, finishUpdatesClickCounter]);

  const updateQueryParams = (params) => {
    // Merge new params into current ones
    Object.entries(params).forEach(([key, value]) => {
      currentParams.set(key, value);
    });

    navigate(`?${currentParams.toString()}`, { replace: true });
  };

  // Filter incidents based on applied filters
  const filterIncidents = (data) => {
    let filtered = data["incidents_report"];

    // platform search filtering
    if (platformSearch) {
      filtered = filtered.filter((incident) =>
        incident.platform.toLowerCase().includes(platformSearch.toLowerCase())
      );
    }

    // platform search filtering
    if (selectedStatus) {
      filtered =
        selectedStatus !== "All"
          ? filtered.filter((incident) => incident.status === selectedStatus)
          : filtered;
    }

    // duration filtering
    if (selectedDuration) {
      filtered =
        selectedDuration !== "All"
          ? filtered.filter((incident) => {
              if (incident.endtime) {
                const timeDiffInMins =
                  convertDateStrToMins(incident.endtime) -
                  convertDateStrToMins(incident.starttime);
                if (selectedDuration == "10" && timeDiffInMins <= 10) {
                  return true;
                } else if (
                  selectedDuration == "11-15" &&
                  timeDiffInMins > 10 &&
                  timeDiffInMins <= 15
                ) {
                  return true;
                } else if (
                  selectedDuration == "16-30" &&
                  timeDiffInMins > 15 &&
                  timeDiffInMins <= 30
                ) {
                  return true;
                } else if (selectedDuration == ">30" && timeDiffInMins > 30) {
                  return true;
                }
              } else {
                return false;
              }
            })
          : filtered;
    }

    // priority filtering
    if (selectedPriority) {
      selectedPriority !== "All"
        ? (filtered = filtered.filter(
            (incident) => incident.priority === selectedPriority
          ))
        : filtered;
    }

    // setFilteredData(filtered);

    // ✅ Reset page to 1 after filtering
    // setCurrentPage(1);
    return filtered;
  };

  // useEffect(() => {
  //   if (pageData["incidents_report"]){
  //   filterIncidents();
  //   }
  // }, [platformSearch, selectedStatus, selectedDuration, selectedPriority]);

  const postUpdates = async () => {
    const updatingUser = modulePermissions.Incidents?.includes("edit")
      ? user
      : "";
    const approvingUser = modulePermissions.Incidents?.includes("approve")
      ? user
      : "";

    const requestPayload = {
      alert_id:
        activeTab === "Incidents"
          ? selectedIncident.id
          : selectedIncident.errorid,
      columnName: editedKey,
      columnValue: lastFormattedValue, // Use the pre-formatted value from modal
      updated_by: updatingUser,
      reviewed_by: updatingUser,
      approved_by: approvingUser,
      initiated_by: user,
      update_table: activeTab,
    };

    // post request
    try {
      const response = await fetch(base_url_others + "updateIncidents/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        const data = await response.json();
        setUpdateError(
          data.message || "Something went wrong. Please try again"
        );
        setUpdateSuccess(null);
        return;
      }
      //response is ok
      const data = await response.json();
      if (data[0].status_message === "successfully updated") {
        // Update local state for immediate UI reflection
        const updatedSelectedIncident = {
          ...selectedIncident,
          [editedKey]: lastFormattedValue,
        };
        setSelectedIncident(updatedSelectedIncident);

        //Updates the main data array too
        setPageData((prevData) => ({
          ...prevData,
          incidents_report: prevData.incidents_report.map((incident) =>
            incident.id === selectedIncident.id
              ? { ...incident, [editedKey]: lastFormattedValue }
              : incident
          ),
        }));

        // // Also update filteredData to reflect changes immediately
        // setFilteredData((prev) =>
        //   prev.map((incident) =>
        //     incident.id === selectedIncident.id
        //       ? { ...incident, [editedKey]: lastFormattedValue }
        //       : incident
        //   )
        // );

        setUpdateSuccess("successfully updated field");
        setUpdateError(null);
      } else {
        throw new Error(`${data.status_message}`);
      }
    } catch (error) {
      setUpdateError(
        typeof error !== "string"
          ? error.message
          : error || "Something went wrong. Please try again"
      );
      setUpdateSuccess(null);
    }
  };

  useEffect(() => {
    if (saveButtonClickCounter > 0) {
      postUpdates();
    }
  }, [saveButtonClickCounter]);

  const postAddToKnown = async () => {
    const errorId = selectedIncident.id
      .split("-")
      .slice(1, selectedIncident.id.length - 1)
      .join("-");
    const createUser = modulePermissions.Incidents?.includes("edit")
      ? user
      : "";
    const alertType = selectedIncident.id
      .split("-")
      .slice(selectedIncident.id.split("-").length - 1)[0];

    const requestPayload = {
      errorid: errorId,
      createdtime: getTodayInputFormat("") + ":00",
      approvedtime: null,
      created_by: createUser,
      approved_by: null,
      alert_type: alertType,
      description: selectedIncident.root_cause_desc,
      platform: selectedIncident.platform,
      status: "pending",
    };

    // post request
    try {
      setButtonSpinner(!buttonSpinner);
      const response = await fetch(base_url_others + "addToKnownErrorDB/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        const data = await response.json();
        setUpdateError(
          data.message || "Something went wrong. Please try again"
        );
        setUpdateSuccess(null);
        setAddButtonClickability(true);
        return;
      }
      //response is ok
      const data = await response.json();
      if (data[0].status_message === "successfully updated") {
        setAddButtonClickability(false);
        setUpdateSuccess("successfully updated field");
        setUpdateError(null);
      } else {
        throw new Error(`${data.status_message}`);
      }
    } catch (error) {
      setUpdateError(
        typeof error !== "string"
          ? error.message
          : error || "Something went wrong. Please try again"
      );
      setUpdateSuccess(null);
      setAddButtonClickability(true);
    } finally {
      setButtonSpinner(false);
    }
  };

  useEffect(() => {
    if (addToKnownButtonCounter > 0) {
      postAddToKnown();
    }
  }, [addToKnownButtonCounter]);

  const postApproveOrReject = async (status) => {
    const errorId = selectedIncident.errorid;
    const approveUser = modulePermissions.Incidents?.includes("edit")
      ? user
      : "";

    const requestPayload = {
      errorid: errorId,
      approvedtime: getTodayInputFormat("") + ":00",
      approved_by: approveUser,
      status: status,
    };

    // post request
    try {
      setButtonSpinner(!buttonSpinner);
      const response = await fetch(base_url_others + "updateKnownErrorDB/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        const data = await response.json();
        setUpdateError(
          data.message || "Something went wrong. Please try again"
        );
        setUpdateSuccess(null);
        return;
      }
      //response is ok
      const data = await response.json();
      if (data[0].status_message === "successfully updated") {
        setUpdateSuccess("successfully updated field");
        setUpdateError(null);
      } else {
        throw new Error(`${data.status_message}`);
      }
    } catch (error) {
      setUpdateError(
        typeof error !== "string"
          ? error.message
          : error || "Something went wrong. Please try again"
      );
      setUpdateSuccess(null);
    } finally {
      setButtonSpinner(false);
    }
  };

  useEffect(() => {
    if (approvalButtonCounter > 0 || rejectionButtonCounter > 0) {
      postApproveOrReject(knownApprovalStatus);
    }
  }, [approvalButtonCounter, rejectionButtonCounter]);

  // const closeModal = () => {
  //   setSelectedIncident(null);
  //   setUpdateError(null);
  //   setUpdateSuccess(null);
  // };

  const finishUpdates = () => {
    setSelectedIncident(null);
    setUpdateError(null);
    setUpdateSuccess(null);
    setFinishUpdatesClickCounter((count) => count + 1);

    // ✅ Close the modal
    setIsModalOpen(false);

    // ✅ Clear selected checkboxes after update
    setSelectedIncidents([]);
  };

  // Handler functions for IncidentModal
  const handleModalSave = (
    incident,
    key,
    value,
    user,
    permissions,
    isBulk = false
  ) => {
    //Store the formatted value and key for postUpdates to use
    setLastFormattedValue(value);
    setEditedKey(key);

    // ✅ Reset toast states so React sees a change
    setUpdateSuccess(null);
    setUpdateError(null);

    if (isBulk) {
      // For bulk updates, we'll handle it differently - don't trigger the normal save counter
      console.log(
        `Bulk update: ${key} = ${value} for ${selectedIncident?.length} incidents`
      );
      // We'll implement the bulk API call separately
      postBulkUpdates(key, value);
    } else {
      // Trigger the save
      setSaveButtonClickCounter((count) => count + 1);
    }
  };

  const postBulkUpdates = async (key, value) => {
    const updatingUser = modulePermissions.Incidents?.includes("edit")
      ? user
      : "";
    const approvingUser = modulePermissions.Incidents?.includes("approve")
      ? user
      : "";

    // Get the selected incident objects
    const selectedIncidentObjects =
      pageData.incidents_report?.filter((incident) =>
        selectedIncidents.includes(incident.id)
      ) || [];

    try {
      setButtonSpinner(true);

      // Collect all alert IDs into an array
      const alert_ids = selectedIncidentObjects.map((incident) => incident.id);

      // Create a single bulk request payload
      const bulkRequestPayload = {
        alert_id: alert_ids, // ← Array of all alert IDs
        columnName: key,
        columnValue: value,
        updated_by: updatingUser,
        reviewed_by: updatingUser,
        approved_by: approvingUser,
        initiated_by: user,
        update_table: "Incidents",
      };

      // Make a single API call for bulk update
      const response = await fetch(base_url_others + "updateIncidents/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bulkRequestPayload),
      });

      if (response.ok) {
        const data = await response.json();

        if (data.status_message === "successfully updated") {
          // Update local state for immediate UI reflection
          setPageData((prevData) => ({
            ...prevData,
            incidents_report: prevData.incidents_report.map((incident) =>
              selectedIncidents.includes(incident.id)
                ? { ...incident, [key]: value }
                : incident
            ),
          }));

          setUpdateSuccess(
            `Successfully updated ${key} for ${selectedIncidentObjects.length} incidents`
          );
          setUpdateError(null);
        } else {
          throw new Error(data.status_message || "Update failed");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "HTTP error occurred");
      }
    } catch (error) {
      setUpdateError(
        typeof error !== "string"
          ? error.message
          : error || "Something went wrong with bulk update. Please try again"
      );
      setUpdateSuccess(null);
    } finally {
      setButtonSpinner(false);
    }
  };

  // const handleModalAddToKnown = () => {
  //   setAddToKnownButtonCounter((count) => count + 1);
  // };

  const handleModalApproveOrReject = (status) => {
    setKnownApprovalStatus(status);
    if (status === "approved") {
      setApprovalButtonCounter((count) => count + 1);
    } else {
      setRejectionButtonCounter((count) => count + 1);
    }
  };

  const handleModalClose = () => {
    setSelectedIncident(null);
    setUpdateError(null);
    setUpdateSuccess(null);
    setIsModalOpen(false);
    setIsBulkUpdate(false);
  };

  const triggerAddKnownError = () => {
    setAddToKnownButtonCounter((count) => count + 1);
  };

  const handleFromDateChange = (value) => {
    setFromDateInput(value);
    updateQueryParams({ start: value });
  };

  const handleToDateChange = (value) => {
    setToDateInput(value);
    updateQueryParams({ end: value });
  };

  const handlePlatformSearchChange = (value) => {
    setPlatformSearch(value);
    updateQueryParams({ search: value });
  };

  const handleStatusChange = (value) => {
    setSelectedStatus(value);
    updateQueryParams({ status: value });
  };

  const handleDurationChange = (value) => {
    setSelectedDuration(value);
    updateQueryParams({ duration: value });
  };

  const handlePriorityChange = (value) => {
    setSelectedPriority(value);
    updateQueryParams({ priority: value });
  };

  // const triggerApproval = () => {
  //   setKnownApprovalStatus("approved");
  //   setApprovalButtonCounter((count) => count + 1);
  // };

  // const triggerRejection = () => {
  //   setKnownApprovalStatus("rejected");
  //   setRejectionButtonCounter((count) => count + 1);
  // };

  // Apply filters function
  const applyFilters = () => {
    setAppliedFromDate(fromDateInput);
    setAppliedToDate(toDateInput);
    setCurrentPage(1);
  };

  // Reset filters function
  const resetFilters = () => {
    setFromDateInput(todayInputStart);
    setToDateInput(todayInputEnd);

    setAppliedFromDate(todayInputStart);
    setAppliedToDate(todayInputEnd);
    setCurrentPage(1);

    updateQueryParams({ start: todayInputStart });
    updateQueryParams({ end: todayInputEnd });
  };

  const handleRowClick = (incident) => {
    if (activeTab === "Incidents") {
      setSelectedIncident(incident);
      setIsModalOpen(true);
      setAddButtonClickability(true);
    } else {
      setSelectedIncident(incident); // this is a known error if it gets here
    }

    setUpdateError(null);
    setUpdateSuccess(null);
  };

  const handleBulkUpdate = () => {
    // console.log("Bulk Update button clicked");
    // console.log("Selected Incidents:", selectedIncidents);

    if (selectedIncidents.length < 2) {
      // ✅ Use Toaster instead of alert
      setUpdateError("Please select at least two incidents for bulk update.");
      setUpdateSuccess(null); // Clear any previous success messages
      return;
    }

    // // Make sure we're passing the actual incident objects, not just IDs
    // const selectedIncidentObjects = pageData.incidents_report.filter(
    //   (incident) => selectedIncidents.includes(incident.id)
    // );

    setIsBulkUpdate(true);
    setSelectedIncident(null);
    setIsModalOpen(true);

    // console.log("isModalOpen after click (before re-render):", isModalOpen);
  };

  const handleTabSelect = (tabName) => {
    setActiveTab(tabName);
    setCurrentPage(1);
    setCurrentKnownPage(1); // Add this line
  };

  const handleShowOptions = () => {
    setIsDisplayingMore(!isDisplayingMore);
  };

  const getPriorityColor = (priority) => {
    switch (priority ? priority.toLowerCase() : "default") {
      case "high":
        return "text-red-600";
      case "medium":
        return "text-yellow-600";
      case "low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch (priority ? priority.toLowerCase() : "default") {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getApprovalBgColor = (approvalStatus) => {
    switch (approvalStatus ? approvalStatus.toLowerCase() : "default") {
      case "rejected":
        return "bg-red-100 text-red-700";
      case "approved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusStyle = (status) => {
    if (status === "recovered") {
      return "bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-sm font-medium";
    } else {
      return "bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-sm font-medium";
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const goToPreviousPage = () => {
    setCurrentPage(Math.max(1, currentPage - 1));
  };

  const goToNextPage = () => {
    const totalPages = Math.ceil(pageData.length / itemsPerPage); // ✅ Declare here or before
    setCurrentPage(Math.min(totalPages, currentPage + 1));
  };

  if (error != "" && !error.includes("Auth")) {
    return (
      <>
        <div className="flex h-screen bg-gray-100">
          <MainPageComponent>
            <CustomHeaderComponent />
            <CustomDashboardComponent>
              <div className="w-full mb-6">
                <h1 className="text-2xl font-semibold mb-4 text-gray-900">
                  Incident Management
                </h1>
                {/* Then replace each of the three duplicate sections with: */}
                {/* Compact Filter Controls */}
                <ReadOnlyFilters
                  fromDateInput={fromDateInput}
                  toDateInput={toDateInput}
                  platformSearch={platformSearch}
                  selectedStatus={selectedStatus}
                  selectedDuration={selectedDuration}
                  selectedPriority={selectedPriority}
                />
                <div className="h-[36rem] md:h-[28rem] overflow-y-auto">
                  <div className="grid">
                    <div className="px-4 pt-30 md:pt-24">
                      <div className="flex flex-col justify-center mt-8 text-sm leading-normal text-indigo-800">
                        <div className="text-3xl font-black leading-10 mb-2">
                          Error:
                        </div>
                        <p className="text-2xl font-light leading-normal mb-2">
                          {error + " after 3 retries"}
                        </p>
                        <CountdownTimer initialSeconds={15} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CustomDashboardComponent>
          </MainPageComponent>
        </div>
      </>
    );
  } else if (isLoadingAll && (retrying !== null || authRetrying !== null)) {
    return (
      <>
        <Toaster
          key={retrying === null ? authRetryCount : retryCount}
          title={"Error"}
          message={retrying === null ? authRetrying : retrying}
          variant={"error"}
        />
        <div className="flex h-screen bg-gray-100">
          <MainPageComponent>
            <CustomHeaderComponent />
            <CustomDashboardComponent>
              <div className="w-full mb-6">
                <h1 className="text-2xl font-semibold mb-4 text-gray-900">
                  Incident Management
                </h1>

                {/* Compact Filter Controls */}
                <ReadOnlyFilters
                  fromDateInput={fromDateInput}
                  toDateInput={toDateInput}
                  platformSearch={platformSearch}
                  selectedStatus={selectedStatus}
                  selectedDuration={selectedDuration}
                  selectedPriority={selectedPriority}
                />

                <CustomLoader />
              </div>
            </CustomDashboardComponent>
          </MainPageComponent>
        </div>
      </>
    );
  } else if (isLoadingAll && (retrying === null || authRetrying === null)) {
    return (
      <div className="flex h-screen bg-gray-100">
        <MainPageComponent>
          <CustomHeaderComponent />
          <CustomDashboardComponent>
            <div className="w-full mb-6">
              <h1 className="text-2xl font-semibold mb-4 text-gray-900">
                Incident Management
              </h1>

              {/* Compact Filter Controls */}
              <ReadOnlyFilters
                fromDateInput={fromDateInput}
                toDateInput={toDateInput}
                platformSearch={platformSearch}
                selectedStatus={selectedStatus}
                selectedDuration={selectedDuration}
                selectedPriority={selectedPriority}
              />

              <CustomLoader />
            </div>
          </CustomDashboardComponent>
        </MainPageComponent>
      </div>
    );
  } else if (Object.keys(pageData).includes("incidents_report")) {
    // Calculate pagination
    const filteredData = filterIncidents(pageData);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currPage = currentPage > totalPages ? 1 : currentPage; //reset current page to 1 if it is greater than filtered data total pages
    const startIndex = (currPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentIncidents = filteredData.slice(startIndex, endIndex);

    // Known errors pagination calculations
    const totalKnownPages = Math.ceil(
      pageData["known_issues"]?.length / knownItemsPerPage
    );
    const startKnownIndex = (currentKnownPage - 1) * knownItemsPerPage;
    const endKnownIndex = startKnownIndex + knownItemsPerPage;
    const currentKnownErrors =
      pageData["known_issues"]?.slice(startKnownIndex, endKnownIndex) || [];

    const currentKnown = pageData["known_issues"];
    return modulePermissions.Incidents?.includes("view") ? (
      <div className="flex h-screen bg-gray-100">
        <MainPageComponent>
          <CustomHeaderComponent />
          <CustomDashboardComponent>
            <div className="w-full mb-6">
              <h1 className="text-2xl font-semibold mb-4 text-gray-900">
                Incident Management
              </h1>

              {/* Compact Filter Controls */}
              <IncidentFilters
                fromDateInput={fromDateInput}
                toDateInput={toDateInput}
                platformSearch={platformSearch}
                selectedStatus={selectedStatus}
                selectedDuration={selectedDuration}
                selectedPriority={selectedPriority}
                onFromDateChange={(e) => handleFromDateChange(e.target.value)}
                onToDateChange={(e) => handleToDateChange(e.target.value)}
                onPlatformSearchChange={(e) =>
                  handlePlatformSearchChange(e.target.value)
                }
                onStatusChange={(e) => handleStatusChange(e.target.value)}
                onDurationChange={(e) => handleDurationChange(e.target.value)}
                onPriorityChange={(e) => handlePriorityChange(e.target.value)}
                onApplyFilters={applyFilters}
                onResetFilters={resetFilters}
                getTodayInputFormat={getTodayInputFormat}
              />

              {/* Results Summary */}
              <div className="flex flex-col justify-between text-xs md:flex md:flex-row md:items-center ">
                {/* Tabs */}
                <div className="md:ml-2 text-sm font-medium text-center text-gray-500 ">
                  <ul className="flex">
                    <li className="me-2">
                      <button
                        onClick={() => handleTabSelect("Incidents")}
                        className={
                          activeTab === "Incidents"
                            ? "inline-block p-4 text-blue-600 font-bold"
                            : "inline-block p-4 border-b-2 border-transparent hover:text-gray-600 hover:border-gray-300"
                        }
                      >
                        Incidents
                      </button>
                    </li>
                    <li className="me-2">
                      <button
                        onClick={() => handleTabSelect("Known Issues")}
                        className={
                          activeTab === "Known Issues"
                            ? "inline-block p-4 text-blue-600 font-bold"
                            : "inline-block p-4 border-b-2 border-transparent hover:text-gray-600 hover:border-gray-300"
                        }
                      >
                        Known Errors
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="flex items-center justify-end gap-5">
                  {/* Conditional Rendering of button */}
                  {selectedIncidents.length > 1 && (
                    <button
                      onClick={handleBulkUpdate}
                      className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                    >
                      Bulk Update({selectedIncidents.length})
                    </button>
                  )}
                  {activeTab === "Incidents" ? (
                    <div className="text-gray-600">
                      Showing {startIndex + 1}-
                      {Math.min(endIndex, filteredData.length)} of{" "}
                      {filteredData.length} incidents
                      {appliedFromDate === appliedToDate &&
                        appliedFromDate === todayInputStart &&
                        !platformSearch && (
                          <span className="ml-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            Today
                          </span>
                        )}
                      {platformSearch && (
                        <span className="ml-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          {platformSearch}
                        </span>
                      )}
                    </div>
                  ) : (
                    // show all known errors:
                    <div className="text-gray-600">
                      Showing {startKnownIndex + 1}-
                      {Math.min(
                        endKnownIndex,
                        pageData["known_issues"]?.length || 0
                      )}{" "}
                      of {pageData["known_issues"]?.length || 0} known errors
                    </div>
                  )}

                  {/* Eliipsis Vertical */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={handleShowOptions}
                      className="inline-flex items-center p-2 text-sm font-medium text-center text-gray-600 bg-white rounded-lg hover:bg-gray-100"
                      type="button"
                    >
                      <svg
                        className="w-5 h-5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 4 15"
                      >
                        <path d="M3.5 1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 6.041a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 5.959a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                      </svg>
                    </button>

                    {isDisplayingMore && (
                      <div className="z-10 absolute top-full right-0 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44">
                        <ul
                          className="py-2 text-sm text-gray-700"
                          aria-labelledby="dropdownMenuIconButton"
                        >
                          <li>
                            <button
                              onClick={() => downloadCSV(filteredData)}
                              className="block w-full px-4 py-2 hover:bg-blue-200 "
                            >
                              Export As CSV
                            </button>
                          </li>
                          <li>
                            <button className="block w-full px-4 py-2 hover:bg-gray-100 ">
                              Export As PDF
                            </button>
                          </li>
                          <li>
                            <button className="block w-full px-4 py-2 hover:bg-gray-100 ">
                              Export As PPTX
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* <div className="text-gray-500">
                                {platformSearch ? (
                                    <>
                                    Filtered by platform "{platformSearch}" from{" "}
                                    {appliedFromDate === appliedToDate
                                        ? new Date(appliedFromDate).toLocaleDateString()
                                        : `${new Date(appliedFromDate).toLocaleDateString()} - ${new Date(appliedToDate).toLocaleDateString()}`}
                                    </>
                                ) : (
                                    <>
                                    Filtered from{" "}
                                    {appliedFromDate === appliedToDate
                                        ? new Date(appliedFromDate).toLocaleDateString()
                                        : `${new Date(appliedFromDate).toLocaleDateString()} - ${new Date(appliedToDate).toLocaleDateString()}`}
                                    </>
                                )}
                                </div> */}
              </div>

              {/* Incidents Table */}
              {activeTab === "Incidents" ? (
                <IncidentTable
                  currentIncidents={currentIncidents}
                  currentKnown={currentKnown}
                  handleRowClick={handleRowClick}
                  getPriorityColor={getPriorityColor}
                  getStatusStyle={getStatusStyle}
                  activeTab={activeTab}
                  totalPages={totalPages}
                  currentPage={currPage}
                  goToPreviousPage={goToPreviousPage}
                  goToNextPage={goToNextPage}
                  goToPage={goToPage}
                  onSelectionChange={setSelectedIncidents}
                  selectedIncidents={selectedIncidents}
                />
              ) : (
                <KnownErrorsTable
                  // knownIssues={pageData["known_issues"] || []}
                  onRowClick={handleRowClick}
                  currentPage={currentKnownPage}
                  setCurrentPage={setCurrentKnownPage}
                  itemsPerPage={knownItemsPerPage}
                  totalKnownPages={totalKnownPages}
                  startKnownIndex={startKnownIndex}
                  currentKnownErrors={currentKnownErrors}
                  getApprovalBgColor={getApprovalBgColor}
                />
              )}

              {/* Pagination */}
              {/* This has been added to IncidentTable Component */}

              {/* Modal Popup */}
              {/* {isModalOpen && console.log("Modal is open")} */}
              {isModalOpen && (
                <IncidentModal
                  selectedIncident={selectedIncident}
                  incidents={pageData.incidents_report?.filter((incident) =>
                    selectedIncidents.includes(incident.id)
                  )} // ✅ Pass actual objects, not just IDs
                  activeTab={activeTab}
                  modulePermissions={modulePermissions}
                  user={user}
                  onClose={handleModalClose}
                  onSave={handleModalSave}
                  triggerAddKnownError={triggerAddKnownError}
                  onApproveOrReject={handleModalApproveOrReject}
                  updateSuccess={updateSuccess}
                  updateError={updateError}
                  buttonSpinner={buttonSpinner}
                  addButtonClickability={addButtonClickability}
                  knownApprovalStatus={knownApprovalStatus}
                  setUpdateSuccess={setUpdateSuccess}
                  setUpdateError={setUpdateError}
                  onFinishUpdates={finishUpdates}
                  getPriorityBadgeColor={getPriorityBadgeColor}
                  isBulk={isBulkUpdate}
                />
              )}
            </div>
          </CustomDashboardComponent>
        </MainPageComponent>
      </div>
    ) : (
      <Unauthorised message={error} />
    );
  } else {
    return modulePermissions.Incidents?.includes("view") ? (
      <div className="flex h-screen bg-gray-100">
        <MainPageComponent>
          <CustomHeaderComponent />
          <CustomDashboardComponent>
            <div className="w-full mb-6">
              <h1 className="text-2xl font-semibold mb-4 text-gray-900">
                Incident Management
              </h1>

              {/* Compact Filter Controls */}
              <IncidentFilters
                fromDateInput={fromDateInput}
                toDateInput={toDateInput}
                platformSearch={platformSearch}
                selectedStatus={selectedStatus}
                selectedDuration={selectedDuration}
                selectedPriority={selectedPriority}
                onFromDateChange={(e) => handleFromDateChange(e.target.value)}
                onToDateChange={(e) => handleToDateChange(e.target.value)}
                onPlatformSearchChange={(e) =>
                  handlePlatformSearchChange(e.target.value)
                }
                onStatusChange={(e) => handleStatusChange(e.target.value)}
                onDurationChange={(e) => handleDurationChange(e.target.value)}
                onPriorityChange={(e) => handlePriorityChange(e.target.value)}
                onApplyFilters={applyFilters}
                onResetFilters={resetFilters}
                getTodayInputFormat={getTodayInputFormat}
              />

              <div className="h-[36rem] md:h-[28rem] overflow-y-auto">
                <div className="grid">
                  <div className="px-4 pt-30 md:pt-24">
                    <div className="text-center mt-8 text-2xl leading-normal text-gray-600">
                      No Data - your filter may be incorrect
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CustomDashboardComponent>
        </MainPageComponent>
      </div>
    ) : (
      <Unauthorised message={error} />
    );
  }
}
