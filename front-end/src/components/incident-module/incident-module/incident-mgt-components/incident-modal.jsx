import { useState, useEffect } from "react";
import {
  X,
  AlertTriangle,
  Clock,
  FileText,
  Server,
  Boxes,
  Plus,
  Edit,
  Save,
  XCircle,
  Check,
  Timer,
} from "lucide-react";
import Toaster from "../../../toaster";

const IncidentModal = ({
  selectedIncident,
  activeTab,
  modulePermissions,
  user,
  onClose,
  onSave,
  triggerAddKnownError,
  onApproveOrReject,
  updateSuccess,
  updateError,
  buttonSpinner,
  addButtonClickability,
  knownApprovalStatus,
  onFinishUpdates,
  getPriorityBadgeColor,
  incidents,
  isBulk,
}) => {
  // if (!selectedIncident && !isBulk) return null;

  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [isEditingCategory, setIsEditingCategory] = useState(false);
  const [isEditingResponseTime, setIsEditingResponseTime] = useState(false);
  const [isEditingSeverity, setIsEditingSeverity] = useState(false);

  const [editedDescription, setEditedDescription] = useState(
    selectedIncident?.root_cause_desc || ""
  );
  const [editedCategory, setEditedCategory] = useState(
    selectedIncident?.root_cause_catg || ""
  );
  const [editedResponseTime, setEditedResponseTime] = useState(
    selectedIncident?.supportresponsetime?.toString() || ""
  );
  const [editedSeverity, setEditedSeverity] = useState(
    selectedIncident?.priority || ""
  );
  const [editedKey, setEditedKey] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [lastSavedCategory, setLastSavedCategory] = useState("");
  const [lastSavedResponseTime, setLastSavedResponseTime] = useState("");
  const [lastSavedDescription, setLastSavedDescription] = useState("");
  const [lastSavedSeverity, setLastSavedSeverity] = useState("");

  // ADD THIS USEEFFECT HERE - right after state declarations
  useEffect(() => {
    // Reset saved values when component unmounts (modal closes)
    return () => {
      setLastSavedResponseTime("");
      setLastSavedDescription("");
      setLastSavedCategory("");
      setLastSavedSeverity("");
    };
  }, []); // Empty dependency array means this runs on unmount

  const getStatusStyle = (status) => {
    if (status === "recovered") {
      return "bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-sm font-medium";
    } else {
      return "bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-sm font-medium";
    }
  };

  const startEditingDescription = () => {
    setIsEditingDescription(true);
    setEditedDescription(
      activeTab === "Incidents"
        ? selectedIncident?.root_cause_desc
        : selectedIncident?.description
    );
    setEditedKey(activeTab === "Incidents" ? "root_cause_desc" : "description");
  };

  const startEditingResponseTime = () => {
    setIsEditingResponseTime(true);
    setEditedResponseTime(
      selectedIncident?.supportresponsetime?.toString() || ""
    );
    setEditedKey("supportresponsetime");
  };

  const startEditingSeverity = () => {
    setIsEditingSeverity(true);
    setEditedSeverity(selectedIncident?.priority || "");
    setEditedKey("priority");
  };

  const startEditingCategory = () => {
    setEditedCategory(
      selectedIncident?.root_cause_catg === "others"
        ? ""
        : selectedIncident?.root_cause_catg || ""
    );
    setCustomCategory(
      selectedIncident?.root_cause_catg === "others"
        ? selectedIncident?.root_cause_catg
        : ""
    );
    setEditedKey("root_cause_catg");
    setIsEditingCategory(true);
  };

  const cancelEditingDescription = () => {
    setIsEditingDescription(false);
    setEditedDescription(selectedIncident?.root_cause_desc || "");
  };

  const cancelEditingCategory = () => {
    setEditedCategory("");
    setCustomCategory("");
    setIsEditingCategory(false);
  };

  const cancelEditingResponseTime = () => {
    setIsEditingResponseTime(false);
    setEditedResponseTime(
      selectedIncident?.supportresponsetime?.toString() || ""
    );
  };

  const cancelEditingSeverity = () => {
    setIsEditingSeverity(false);
    setEditedSeverity(selectedIncident?.priority || "");
  };

  const handleSave = () => {
    let formattedValue;

    if (editedKey === "root_cause_desc" || editedKey === "description") {
      formattedValue = editedDescription.replace(/[,;"'\r\n]/g, "");
      if (isBulk) setLastSavedDescription(formattedValue);
    } else if (editedKey === "root_cause_catg") {
      formattedValue =
        editedCategory === "others"
          ? customCategory.replace(/[,;"'\r\n]/g, "")
          : editedCategory.replace(/[,;"'\r\n]/g, "");
      if (isBulk) setLastSavedCategory(formattedValue);
    } else if (editedKey === "supportresponsetime") {
      formattedValue = editedResponseTime.toString();
      if (isBulk) setLastSavedResponseTime(formattedValue);
    } else {
      formattedValue = editedSeverity;
      if (isBulk) setLastSavedSeverity(formattedValue);
    }

    // ✅
    // Handling
    if (isBulk && incidents && incidents.length > 0) {
      // Send the same update to all selected incidents
      // incidents.forEach((incident) => {
      onSave(
        incidents[0],
        editedKey,
        formattedValue,
        user,
        modulePermissions,
        true // optional flag for bulk mode
      );
      // });
    }
    // ✅ Single Update Handling
    else {
      onSave(
        selectedIncident,
        editedKey,
        formattedValue,
        user,
        modulePermissions
      );
    }

    // ✅ STORE THE SAVED VALUE FOR DISPLAY (ADD THIS)
    if (editedKey === "root_cause_catg") {
      setLastSavedCategory(formattedValue);
    }

    // ✅ Reset editing states
    if (editedKey === "root_cause_desc" || editedKey === "description") {
      setIsEditingDescription(false);
    } else if (editedKey === "root_cause_catg") {
      setIsEditingCategory(false);
    } else if (editedKey === "supportresponsetime") {
      setIsEditingResponseTime(false);
    } else {
      setIsEditingSeverity(false);
    }
  };

  if (!selectedIncident && !isBulk) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      {updateSuccess && (
        <Toaster
          title={"Success"}
          message={updateSuccess}
          variant={"success"}
        />
      )}
      {updateError && (
        <Toaster title={"Error"} message={updateError} variant={"error"} />
      )}
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex text-wrap items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 relative">
            {isBulk ? (
              // ✅ Bulk update: show first incident details + count
              <div className="flex items-center w-full">
                <a
                  href={incidents?.[0]?.alert_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left pl-3 w-[90%] hover:underline hover:text-blue-400 group relative block"
                >
                  Incident Details - {incidents?.[0]?.id || "N/A"}
                </a>
                {incidents?.length > 1 && (
                  <div className="ml-1 flex justify-center items-center rounded-full w-5 h-5 bg-blue-600 text-[10px] text-white font-semibold translate-y-[-20px]">
                    +{(incidents?.length || 0) - 1}
                  </div>
                )}
              </div>
            ) : activeTab === "Incidents" ? (
              // ✅ Single incident: normal behavior
              <div className="flex items-center w-full">
                <a
                  href={selectedIncident?.alert_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left pl-3 w-full hover:underline hover:text-blue-400 group relative block"
                >
                  Incident Details - {selectedIncident?.id}
                </a>
              </div>
            ) : (
              `Known Error - ${selectedIncident?.errorid}`
            )}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* ✅ ADD THE BULK MODE BANNER RIGHT HERE */}
        {isBulk && (
          <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-4 mx-6 mt-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">
                Bulk Update Mode
              </span>
            </div>
            <p className="text-xs text-blue-600 mt-1">
              Changes will be applied to all {incidents?.length} selected
              incidents
            </p>
          </div>
        )}

        <div className="p-6 space-y-6">
          {/* Status and Priority */}
          {activeTab === "Incidents" && (
            <div className="flex items-center gap-4">
              <span
                className={getStatusStyle(
                  isBulk ? incidents?.[0]?.status : selectedIncident?.status
                )}
              >
                {isBulk ? incidents?.[0]?.status : selectedIncident?.status}
              </span>
              <div className="flex items-center gap-2">
                {!isEditingSeverity ? (
                  modulePermissions.Incidents?.includes("approve") ||
                  (modulePermissions.Incidents?.includes("edit") &&
                    (!selectedIncident?.approved_by ||
                      !selectedIncident?.priority)) ? (
                    <>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityBadgeColor(
                          selectedIncident?.priority
                        )}`}
                      >
                        <AlertTriangle className="w-4 h-4 inline mr-1" />
                        {selectedIncident?.priority} Priority
                      </span>
                      <div className="flex items-center">
                        <button
                          onClick={startEditingSeverity}
                          className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Edit className="w-3 h-3" />
                          Edit
                        </button>
                      </div>
                    </>
                  ) : selectedIncident?.approved_by &&
                    selectedIncident?.priority ? (
                    <>
                      {!isEditingSeverity ? (
                        <>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityBadgeColor(
                              isBulk
                                ? lastSavedSeverity
                                : selectedIncident?.priority
                            )}`}
                          >
                            <AlertTriangle className="w-4 h-4 inline mr-1" />
                            {isBulk
                              ? lastSavedSeverity
                                ? `${lastSavedSeverity} Priority (applied to all incidents)`
                                : "Click edit to set priority for all incidents"
                              : `${selectedIncident?.priority} Priority`}
                          </span>
                          {(modulePermissions.Incidents?.includes("approve") ||
                            modulePermissions.Incidents?.includes("edit")) && (
                            <button
                              onClick={startEditingSeverity}
                              className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                            >
                              <Edit className="w-3 h-3" />
                              Edit
                            </button>
                          )}
                        </>
                      ) : (
                        <div className="flex items-center gap-2">
                          <select
                            value={editedSeverity}
                            onChange={(e) => {
                              setEditedSeverity(e.target.value);
                              setEditedKey("priority");
                            }}
                            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">Select priority</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                          </select>
                          <button
                            onClick={handleSave}
                            disabled={
                              !editedSeverity ||
                              editedSeverity === selectedIncident?.priority
                            }
                            className={`flex items-center gap-1 px-2 py-1 text-xs ${
                              !editedSeverity ||
                              editedSeverity === selectedIncident?.priority
                                ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                                : "text-green-600 hover:text-green-800 hover:bg-green-50"
                            } rounded transition-colors`}
                          >
                            <Save className="w-3 h-3" />
                            Save
                          </button>
                          <button
                            onClick={cancelEditingSeverity}
                            className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                          >
                            <XCircle className="w-3 h-3" />
                            Cancel
                          </button>
                        </div>
                      )}

                      <span className="flex items-center text-xs text-gray-400 ml-2">
                        <Check className="w-4 h-4" />
                        approved by {selectedIncident?.approved_by}
                      </span>
                    </>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityBadgeColor(
                        isBulk ? lastSavedSeverity : selectedIncident?.priority
                      )}`}
                    >
                      <AlertTriangle className="w-4 h-4 inline mr-1" />
                      {isBulk
                        ? lastSavedSeverity
                          ? `${lastSavedSeverity} Priority (applied to all incidents)`
                          : "Click edit to set priority for all incidents"
                        : `${selectedIncident?.priority} Priority`}
                    </span>
                  )
                ) : (
                  <div className="flex items-center gap-2">
                    <select
                      value={editedSeverity}
                      onChange={(e) => {
                        setEditedSeverity(e.target.value);
                        setEditedKey("priority");
                      }}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select priority</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                    <button
                      onClick={handleSave}
                      disabled={
                        !editedSeverity ||
                        editedSeverity === selectedIncident?.priority
                      }
                      className={`flex items-center gap-1 px-2 py-1 text-xs ${
                        !editedSeverity ||
                        editedSeverity === selectedIncident?.priority
                          ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                          : "text-green-600 hover:text-green-800 hover:bg-green-50"
                      } rounded transition-colors`}
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </button>
                    <button
                      onClick={cancelEditingSeverity}
                      className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                    >
                      <XCircle className="w-3 h-3" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Platform */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-gray-400 mt-[-35px]" />
              <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-900">Platform</p>
                <div className="flex items-center gap-8 text-sm text-gray-600">
                  {/* ✅ Show platform of the first incident */}
                  {isBulk ? (
                    <div className="flex items-center gap-2 relative">
                      <span>{incidents?.[0]?.platform || "N/A"}</span>
                      <div className="flex justify-center items-center rounded-full border w-5 h-5 cursor-pointer bg-blue-600 text-xs text-white absolute right-[-20px] top-[-15px]">
                        +{(incidents?.length || 0) - 1}
                      </div>
                    </div>
                  ) : (
                    <span>{selectedIncident?.platform || "N/A"}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Response Time */}
          {activeTab === "Incidents" && (
            <div className="flex items-start gap-2">
              <Timer className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-gray-900">
                    Support Response Time
                  </p>
                  {!isEditingResponseTime ? (
                    modulePermissions.Incidents?.includes("approve") ||
                    (modulePermissions.Incidents?.includes("edit") &&
                      (!selectedIncident?.approved_by ||
                        !selectedIncident?.supportresponsetime)) ? (
                      <div className="flex items-center">
                        <button
                          onClick={startEditingResponseTime}
                          className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Edit className="w-3 h-3" />
                          Edit
                        </button>
                      </div>
                    ) : selectedIncident?.approved_by &&
                      selectedIncident?.supportresponsetime ? (
                      <span className="flex items-center text-xs text-gray-400 ml-2">
                        <Check className="w-4 h-4" />
                        approved by {selectedIncident?.approved_by}
                      </span>
                    ) : (
                      <></>
                    )
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                      >
                        <Save className="w-3 h-3" />
                        Save
                      </button>
                      <button
                        onClick={cancelEditingResponseTime}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                      >
                        <XCircle className="w-3 h-3" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
                {!isEditingResponseTime ? (
                  <p className="text-sm text-gray-600">
                    {isBulk
                      ? lastSavedResponseTime
                        ? `${lastSavedResponseTime} minutes`
                        : ""
                      : `${selectedIncident?.supportresponsetime} minutes`}
                  </p>
                ) : (
                  <input
                    type="number"
                    value={editedResponseTime}
                    onChange={(e) => {
                      setEditedResponseTime(e.target.value);
                      setEditedKey("supportresponsetime");
                    }}
                    className="w-32 p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Minutes"
                    min="0"
                  />
                )}
              </div>
            </div>
          )}

          {/* Timestamps */}
          {/* Timestamps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {(
                    isBulk
                      ? incidents?.[0]?.starttime
                      : selectedIncident?.starttime
                  )
                    ? "Start Date"
                    : "Created Date"}
                </p>
                <p className="text-sm text-gray-600">
                  {isBulk
                    ? incidents?.[0]?.starttime ||
                      incidents?.[0]?.createdtime ||
                      "N/A"
                    : selectedIncident?.starttime ||
                      selectedIncident?.createdtime ||
                      "N/A"}
                </p>
              </div>
            </div>

            {/* End Date - Show if any incident has endtime */}
            {(isBulk
              ? incidents?.some((inc) => inc.endtime)
              : selectedIncident?.endtime) && (
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">End Date</p>
                  <p className="text-sm text-gray-600">
                    {isBulk
                      ? incidents?.[0]?.endtime || "N/A"
                      : selectedIncident?.endtime || "N/A"}
                  </p>
                </div>
              </div>
            )}

            {/* Approved Date - Show if any incident has approvedtime */}
            {(isBulk
              ? incidents?.some((inc) => inc.approvedtime)
              : selectedIncident?.approvedtime) && (
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Approved Date
                  </p>
                  <p className="text-sm text-gray-600">
                    {isBulk
                      ? incidents?.[0]?.approvedtime || "N/A"
                      : selectedIncident?.approvedtime || "N/A"}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="flex items-start gap-2">
            <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium text-gray-900">
                  {activeTab === "Incidents" ? "Root Cause" : "Description"}
                </p>
                {!isEditingDescription ? (
                  modulePermissions.Incidents?.includes("approve") ||
                  (modulePermissions.Incidents?.includes("edit") &&
                    (!selectedIncident?.approved_by ||
                      selectedIncident?.root_cause_desc ===
                        "Still learning..." ||
                      selectedIncident?.description ===
                        "Still learning...")) ? (
                    <div className="flex items-center">
                      <button
                        onClick={startEditingDescription}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                        Edit
                      </button>
                    </div>
                  ) : selectedIncident?.approved_by &&
                    selectedIncident?.root_cause_desc !== "Still learning..." &&
                    selectedIncident?.description !== "Still learning..." ? (
                    <span className="flex items-center text-xs text-gray-400 ml-2">
                      <Check className="w-4 h-4" />
                      approved by {selectedIncident?.approved_by}
                    </span>
                  ) : (
                    <></>
                  )
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1 px-2 py-1 text-xs text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </button>
                    <button
                      onClick={cancelEditingDescription}
                      className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                    >
                      <XCircle className="w-3 h-3" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              {!isEditingDescription ? (
                activeTab === "Incidents" ? (
                  <p className="text-sm text-gray-600">
                    {isBulk
                      ? lastSavedDescription
                        ? `${lastSavedDescription}`
                        : ""
                      : selectedIncident?.root_cause_desc}
                  </p>
                ) : (
                  <p className="text-sm text-gray-600">
                    {selectedIncident?.description}
                  </p>
                )
              ) : activeTab === "Incidents" ? (
                <textarea
                  value={editedDescription}
                  onChange={(e) => {
                    setEditedDescription(e.target.value);
                    setEditedKey("root_cause_desc");
                  }}
                  className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={3}
                  placeholder="Enter incident description..."
                />
              ) : (
                <textarea
                  value={editedDescription}
                  onChange={(e) => {
                    setEditedDescription(e.target.value);
                    setEditedKey("description");
                  }}
                  className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={3}
                  placeholder="Enter incident description..."
                />
              )}
            </div>
          </div>

          {/* Category */}
          {activeTab === "Incidents" && (
            <div className="flex items-start gap-2">
              <Boxes className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Category
                  </p>
                  {!isEditingCategory ? (
                    modulePermissions.Incidents?.includes("approve") ||
                    (modulePermissions.Incidents?.includes("edit") &&
                      (!selectedIncident?.approved_by ||
                        !selectedIncident?.root_cause_catg)) ? (
                      <div className="flex items-center">
                        <button
                          onClick={startEditingCategory}
                          className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Edit className="w-3 h-3" />
                          Edit
                        </button>
                      </div>
                    ) : selectedIncident?.approved_by &&
                      selectedIncident?.root_cause_catg ? (
                      <span className="flex items-center text-xs text-gray-400 ml-2">
                        <Check className="w-4 h-4" />
                        approved by {selectedIncident?.approved_by}
                      </span>
                    ) : (
                      <></>
                    )
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleSave}
                        disabled={
                          !editedCategory ||
                          (editedCategory === "others" &&
                            customCategory.trim() === "") ||
                          (editedCategory ===
                            selectedIncident?.root_cause_catg &&
                            editedCategory !== "others") ||
                          (editedCategory === "others" &&
                            customCategory.trim() ===
                              selectedIncident?.root_cause_catg)
                        }
                        className={`flex items-center gap-1 px-2 py-1 text-xs ${
                          !editedCategory ||
                          (editedCategory === "others" &&
                            customCategory.trim() === "") ||
                          (editedCategory ===
                            selectedIncident?.root_cause_catg &&
                            editedCategory !== "others") ||
                          (editedCategory === "others" &&
                            customCategory.trim() ===
                              selectedIncident?.root_cause_catg)
                            ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                            : "text-green-600 hover:text-green-800 hover:bg-green-50"
                        } rounded transition-colors`}
                      >
                        <Save className="w-3 h-3" />
                        Save
                      </button>
                      <button
                        onClick={cancelEditingCategory}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                      >
                        <XCircle className="w-3 h-3" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingCategory ? (
                  <p className="text-sm text-gray-600">
                    {isBulk
                      ? lastSavedCategory
                        ? `${lastSavedCategory}`
                        : ""
                      : selectedIncident?.root_cause_catg}
                  </p>
                ) : (
                  <>
                    <select
                      value={editedCategory}
                      onChange={(e) => {
                        setEditedCategory(e.target.value);
                        setEditedKey("root_cause_catg");
                        if (e.target.value !== "others") {
                          setCustomCategory("");
                        }
                      }}
                      className="w-[25%] p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select incident category</option>
                      <option value="Application">Application</option>
                      <option value="Database">Database</option>
                      <option value="Network">Network</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option>NIBSS</option>
                      <option>Beneficiary Bank</option>
                      <option value="Consumer lag">Consumer Lag</option>
                      <option value="others">Others</option>
                    </select>

                    {editedCategory === "others" && (
                      <input
                        type="text"
                        placeholder="Please specify"
                        value={customCategory}
                        onChange={(e) => {
                          setCustomCategory(e.target.value);
                          setEditedKey("root_cause_catg");
                        }}
                        className="mt-2 ml-4 w-[25%] p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* incident error with add to known error DB button */}
        {activeTab === "Incidents" &&
          modulePermissions.Incidents?.includes("edit") && (
            <div className="px-6 flex items-center mt-1 mb-2 gap-4">
              <button
                onClick={triggerAddKnownError}
                className={`flex items-center px-4 py-2 bg-yellow-600 gap-1 text-white text-xs rounded-md hover:bg-yellow-500 ${
                  !addButtonClickability
                    ? "pointer-events-none opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {buttonSpinner ? (
                  <div className=" w-5 h-5 border-[3px] border-white/70 border-t-2 border-t-white rounded-full animate-spin visible opacity-100"></div>
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                Add to Known Errors
              </button>

              <button className="px-4 py-2 text-xs  bg-blue-600 hover:bg-blue-700 rounded-md text-white">
                Categorize one incident
              </button>
            </div>
          )}

        {/* known error with approve/reject buttons if approvedby is null */}
        {!isBulk &&
          activeTab !== "Incidents" &&
          !selectedIncident?.approved_by &&
          modulePermissions.Incidents.includes("approve") && (
            <div className="px-6 flex items-start mt-1 mb-1 gap-2">
              <button
                onClick={() => onApproveOrReject("approved")}
                className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-300 transition-colors"
              >
                <span className="flex items-center gap-2">
                  {buttonSpinner && knownApprovalStatus === "approved" ? ( // Fixed spinner logic
                    <div className="w-5 h-5 border-[3px] border-white/70 border-t-2 border-t-white rounded-full animate-spin visible opacity-100"></div>
                  ) : (
                    "Approve"
                  )}
                </span>
              </button>

              <button
                onClick={() => onApproveOrReject("rejected")}
                className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-300 transition-colors"
              >
                <span className="flex items-center gap-2">
                  {buttonSpinner && knownApprovalStatus === "rejected" ? ( // Fixed spinner logic
                    <div className="w-5 h-5 border-[3px] border-white/70 border-t-2 border-t-white rounded-full animate-spin visible opacity-100"></div>
                  ) : (
                    "Reject"
                  )}
                </span>
              </button>
            </div>
          )}

        {/* known error with approve/reject by if approvedby is not null */}
        {activeTab !== "Incidents" && selectedIncident?.approved_by && (
          <div className="px-6 flex items-start mt-1 mb-1 gap-2">
            <span className="flex items-center text-sm text-gray-700 ml-2 bg-gray-100">
              {selectedIncident?.status === "approved" ? (
                <>
                  <Check className="w-5 h-5 text-green-700" />
                  Addition approved by {selectedIncident?.approved_by}
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-red-700" />
                  Addition rejected by {selectedIncident?.approved_by}
                </>
              )}
            </span>
          </div>
        )}

        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onFinishUpdates}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-400 transition-colors"
          >
            Finish Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncidentModal;
