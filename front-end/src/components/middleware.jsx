import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, ChevronUp, Settings } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  LabelList,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getBarChartOptions } from "./charts.js";
import Chart from "react-apexcharts";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { condProgressColor, transformObject } from "./helpers.js";
import { useGetData } from "../hooks/useGetData.js";
import { useAuth } from "../hooks/useAuth.jsx";
import Unauthorised from "./UnAuthorised.jsx";
import configuration from "../AppConfig.js";
import { Tooltip as Tooltip2 } from "react-tooltip";
import Toaster from "./toaster.jsx";
import { Link } from "react-router-dom";

const vw = Math.max(
  document.documentElement.clientWidth || 0,
  window.innerWidth || 0
);

// Custom dropdown component
export function Dropdown({ label, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="px-4 py-4 h-auto hover:bg-gray-700 text-white flex items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {label} <ChevronDown className="ml-1 h-4 w-4" />
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-1 w-48 rounded-md bg-white shadow-lg">
          <div className="py-1">{children}</div>
        </div>
      )}
    </div>
  );
}

// Custom dropdown item component
export function DropdownItem({ children, urlPath, appendParams }) {
  return (
    <Link
      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      to={"/monitoring/" + urlPath + appendParams}
    >
      {children}
    </Link>
  );
}

// Custom progress bar component
function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="h-2 rounded-full"
        style={{
          width: `${value}`,
          backgroundColor: condProgressColor(value),
        }}
      ></div>
    </div>
  );
}

export function HeaderComponent() {
  // const { user } = useAuth();
  // let [firstName, lastName] = [" ", " "];
  // try {
  //   [firstName, lastName] = user.split("@")[0].split(".");
  // } catch (err) {
  //   [firstName, lastName] = [" ", " "];
  // }
  // console.log(firstName, lastName);

  // const userName = firstName + ". " + lastName[0];

  // const navigate = useNavigate();
  // const location = useLocation();
  // const useQuery = () => new URLSearchParams(location.search);
  // const [ChevronDirection, setChevronDirection] = useState(() => {
  //   const headerUrlStateStr = useQuery().get("CollapsedHeader");
  //   const headerUrlStateBool = headerUrlStateStr === "true" ? true : false;
  //   return headerUrlStateBool;
  // });
  // const [urlParams, setUrlParams] = useState(location.search);

  // const updateQueryParams = (params) => {
  //   const searchParams = new URLSearchParams(params);
  //   setUrlParams(`?${searchParams.toString()}`);
  //   navigate(`?${searchParams.toString()}`, { replace: true });
  // };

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

  console.log(firstName, lastName); // for debugging

  const navigate = useNavigate();
  const location = useLocation();
  const useQuery = () => new URLSearchParams(location.search);

  const [ChevronDirection, setChevronDirection] = useState(() => {
    const headerUrlStateStr = useQuery().get("CollapsedHeader");
    return headerUrlStateStr === "true";
  });

  const [urlParams, setUrlParams] = useState(location.search);

  const updateQueryParams = (params) => {
    const searchParams = new URLSearchParams(params);
    setUrlParams(`?${searchParams.toString()}`);
    navigate(`?${searchParams.toString()}`, { replace: true });
  };

  return !ChevronDirection ? (
    <>
      <header className="bg-white border-b px-5 py-1 mt-2 mb-2 rounded-lg">
        <div className="flex-col space-y-1 mt-1 py-1  sm:flex sm:flex-row sm:items-center sm:px-6 md:py-1">
          <div className="flex items-center">
            <div className="mr-2">
              <svg
                width="32"
                height="32"
                viewBox="0 0 23 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <div className="flex items-center">
                <h1 className="text-sm font-medium">Monitoring Dashboards</h1>
              </div>
            </div>
          </div>
          <div className="flex ml-auto sm:items-center">
            <div className="text-sm text-gray-500">Welcome, {userName}</div>
            <span className="ml-2 text-gray-500">|</span>
            <button
              id="collapse"
              onClick={() => {
                setChevronDirection(!ChevronDirection);
                updateQueryParams({ CollapsedHeader: !ChevronDirection });
              }}
            >
              <ChevronUp className="ml-1 h-5 w-5 text-gray-500 bg-gray-100 rounded-xl" />
            </button>
            <Tooltip2 anchorSelect="#collapse" place="right">
              <p className="inline-flex items-center">
                <span>Collapse Header</span>
              </p>
            </Tooltip2>
          </div>
        </div>
      </header>
      <nav className="bg-gray-800 text-white rounded-t-lg">
        <div className="flex flex-wrap sm:items-center sm:px-6">
          <Link
            to={"/monitoring/home-page" + urlParams}
            className="px-4 py-4 hover:bg-gray-700"
          >
            Home
          </Link>
          <Link
            to={"/monitoring/nip-inward" + urlParams}
            className="px-4 py-4 hover:bg-gray-700"
          >
            Inward
          </Link>
          <Link
            to={"/monitoring/nip-outward" + urlParams}
            className="px-4 py-4 hover:bg-gray-700"
          >
            Outward
          </Link>
          <Link
            to={"/monitoring/bulk-payments" + urlParams}
            className="px-4 py-4 hover:bg-gray-700"
          >
            Bulk Payments
          </Link>
          <Dropdown label="Intrabank">
            <DropdownItem urlPath={"intrabank-conv"} appendParams={urlParams}>
              Conventional
            </DropdownItem>
            <DropdownItem urlPath={"intrabank-tab"} appendParams={urlParams}>
              TAB
            </DropdownItem>
          </Dropdown>
          <Dropdown label="Channels">
            <DropdownItem urlPath={"products-conv-1"} appendParams={urlParams}>
              Convt. - Page 1
            </DropdownItem>
            <DropdownItem urlPath={"products-conv-2"} appendParams={urlParams}>
              Convt. - Page 2
            </DropdownItem>
            <DropdownItem urlPath={"products-conv-3"} appendParams={urlParams}>
              Convt. - Page 3
            </DropdownItem>
            <DropdownItem urlPath={"products-tab-1"} appendParams={urlParams}>
              TAB - Page 1
            </DropdownItem>
            <DropdownItem urlPath={"products-tab-2"} appendParams={urlParams}>
              TAB - Page 2
            </DropdownItem>
          </Dropdown>
          <Dropdown label="Bills Payment">
            <DropdownItem
              urlPath={"bills-payment-conv"}
              appendParams={urlParams}
            >
              Conventional
            </DropdownItem>
            <DropdownItem
              urlPath={"bills-payment-tab"}
              appendParams={urlParams}
            >
              TAB
            </DropdownItem>
          </Dropdown>
          <Dropdown label="Notifications">
            <DropdownItem
              urlPath={"notifications-conv"}
              appendParams={urlParams}
            >
              Conventional
            </DropdownItem>
            <DropdownItem
              urlPath={"notifications-tab"}
              appendParams={urlParams}
            >
              TAB
            </DropdownItem>
            <DropdownItem
              urlPath={"fintech-notifications"}
              appendParams={urlParams}
            >
              Fintech
            </DropdownItem>
          </Dropdown>
          <Link
            to={"/monitoring/third-party" + urlParams}
            className="px-4 py-4 hover:bg-gray-700"
          >
            Third Party
          </Link>
        </div>
      </nav>
    </>
  ) : (
    <nav className="bg-gray-800 text-white rounded-t-lg">
      <div className="flex flex-wrap sm:items-center sm:px-6">
        <Link
          to={"/monitoring/home-page" + urlParams}
          className="px-4 py-4 hover:bg-gray-700"
        >
          Home
        </Link>
        <Link
          to={"/monitoring/nip-inward" + urlParams}
          className="px-4 py-4 hover:bg-gray-700"
        >
          Inward
        </Link>
        <Link
          to={"/monitoring/nip-outward" + urlParams}
          className="px-4 py-4 hover:bg-gray-700"
        >
          Outward
        </Link>
        <Link
          to={"/monitoring/bulk-payments" + urlParams}
          className="px-4 py-4 hover:bg-gray-700"
        >
          Bulk Payments
        </Link>
        <Dropdown label="Intrabank">
          <DropdownItem urlPath={"intrabank-conv"} appendParams={urlParams}>
            Conventional
          </DropdownItem>
          <DropdownItem urlPath={"intrabank-tab"} appendParams={urlParams}>
            TAB
          </DropdownItem>
        </Dropdown>
        <Dropdown label="Channels">
          <DropdownItem urlPath={"products-conv-1"} appendParams={urlParams}>
            Convt. - Page 1
          </DropdownItem>
          <DropdownItem urlPath={"products-conv-2"} appendParams={urlParams}>
            Convt. - Page 2
          </DropdownItem>
          <DropdownItem urlPath={"products-conv-3"} appendParams={urlParams}>
            Convt. - Page 3
          </DropdownItem>
          <DropdownItem urlPath={"products-tab-1"} appendParams={urlParams}>
            TAB - Page 1
          </DropdownItem>
          <DropdownItem urlPath={"products-tab-2"} appendParams={urlParams}>
            TAB - Page 2
          </DropdownItem>
        </Dropdown>
        <Dropdown label="Bills Payment">
          <DropdownItem urlPath={"bills-payment-conv"} appendParams={urlParams}>
            Conventional
          </DropdownItem>
          <DropdownItem urlPath={"bills-payment-tab"} appendParams={urlParams}>
            TAB
          </DropdownItem>
        </Dropdown>
        <Dropdown label="Notifications">
          <DropdownItem urlPath={"notifications-conv"} appendParams={urlParams}>
            Conventional
          </DropdownItem>
          <DropdownItem urlPath={"notifications-tab"} appendParams={urlParams}>
            TAB
          </DropdownItem>
          <DropdownItem
            urlPath={"fintech-notifications"}
            appendParams={urlParams}
          >
            Fintech
          </DropdownItem>
        </Dropdown>
        <Link
          to={"/monitoring/third-party" + urlParams}
          className="px-4 py-4 hover:bg-gray-700"
        >
          Third Party
        </Link>
        <div className="ml-auto mr-2 px-6">
          <button
            id="expand"
            onClick={() => {
              setChevronDirection(!ChevronDirection);
              updateQueryParams({ CollapsedHeader: !ChevronDirection });
            }}
          >
            {!ChevronDirection ? (
              <ChevronUp className="h-5 w-5 text-gray-200 bg-gray-500 rounded-xl" />
            ) : (
              <ChevronDown className=" h-5 w-5 text-gray-200 bg-gray-500 rounded-xl" />
            )}
          </button>
          <Tooltip2 anchorSelect="#expand" place="bottom">
            <p className="inline-flex items-center">
              <span>Expand Header</span>
            </p>
          </Tooltip2>
        </div>
      </div>
    </nav>
  );
}

export function MainPageComponent({ children }) {
  return (
    <>
      <div className="flex-1 flex flex-col ml-[3.0rem] sm:ml-[3.4rem] overflow-y-auto px-2 sm:px-6">
        {children}
      </div>
    </>
  );
}

export function SideBarComponent() {
  const currentUrl = window.location.href;
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const [isActiveModule, setIsActiveModule] = useState(() => {
    if (currentUrl.includes("monitoring")) {
      return "Monitoring";
    } else if (currentUrl.includes("service-status")) {
      return "Service-status";
    } else if (currentUrl.includes("communication")) {
      return "Communications";
    } else if (currentUrl.includes("incidents")) {
      return "Incidents-tracker";
    } else {
      return "";
    }
  });

  const ToggledSideBarComponent = () => {
    return (
      <>
        <Link
          to="/monitoring/home-page"
          className={
            isActiveModule === "Monitoring"
              ? "px-6 py-3 bg-purple-700 w-full flex"
              : "px-6 py-3 w-full flex hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Monitoring")}
        >
          <div
            className={
              isActiveModule === "Monitoring"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <span
            className={
              isActiveModule === "Monitoring" ? "text-white ml-3" : "ml-3"
            }
          >
            {" "}
            Monitoring{" "}
          </span>
        </Link>

        {/* Incident Module button */}
        <Link
          to="/incidents"
          className={
            isActiveModule === "Incidents-tracker"
              ? "px-6 py-3 bg-purple-700 w-full flex"
              : "px-6 py-3 w-full flex hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Incidents-tracker")}
        >
          <div
            className={
              isActiveModule === "Incidents-tracker"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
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
          <span
            className={
              isActiveModule === "Incidents-tracker"
                ? "text-white ml-3"
                : "ml-3"
            }
          >
            {" "}
            Incidents Tracking{" "}
          </span>
        </Link>

        {/* Service status Module button */}
        <Link
          to="/service-status"
          className={
            isActiveModule === "Service-status"
              ? "px-6 py-3 bg-purple-700 w-full flex"
              : "px-6 py-3 w-full flex hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Service-status")}
        >
          <div
            className={
              isActiveModule === "Service-status"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </div>
          <span
            className={
              isActiveModule === "Service-status" ? "text-white ml-3" : "ml-3"
            }
          >
            Service Status
          </span>
        </Link>

        {/* Communication Module button */}
        <Link
          to="/communication"
          className={
            isActiveModule === "Communications"
              ? "px-6 py-3 bg-purple-700 w-full flex"
              : "px-6 py-3 w-full flex hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Communications")}
        >
          <div
            className={
              isActiveModule === "Communications"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <span
            className={
              isActiveModule === "Communications" ? "text-white ml-3" : "ml-3"
            }
          >
            Communications
          </span>
        </Link>

        {/* Settings button */}
        <button className="mt-auto p-3 w-full flex">
          <div className="h-6 w-6 text-gray-500">
            <Settings size={24} />
          </div>
        </button>
      </>
    );
  };

  const UnToggledSideBarComponent = () => {
    return (
      <>
        {/* Monitoring Module button */}
        <Link
          to="/monitoring/home-page"
          className={
            isActiveModule === "Monitoring"
              ? "p-3 bg-purple-700 w-full flex justify-center"
              : "p-3 w-full flex justify-center hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Monitoring")}
        >
          <div
            className={
              isActiveModule === "Monitoring"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
        </Link>

        {/* Incident Module button */}
        <Link
          to="/incidents"
          className={
            isActiveModule === "Incidents-tracker"
              ? "p-3 bg-purple-700 w-full flex justify-center"
              : "p-3 w-full flex justify-center hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Incidents-tracker")}
        >
          <div
            className={
              isActiveModule === "Incidents-tracker"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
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
        </Link>

        {/* Service status Module button */}
        <Link
          to="/service-status"
          className={
            isActiveModule === "Service-status"
              ? "p-3 bg-purple-700 w-full flex justify-center"
              : "p-3 w-full flex justify-center hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Service-status")}
        >
          <div
            className={
              isActiveModule === "Service-status"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </div>
        </Link>

        {/* Communication Module button */}
        <Link
          to="/communication"
          className={
            isActiveModule === "Communications"
              ? "p-3 bg-purple-700 w-full flex justify-center"
              : "p-3 w-full flex justify-center hover:bg-gray-200"
          }
          onClick={() => setIsActiveModule("Communications")}
        >
          <div
            className={
              isActiveModule === "Communications"
                ? "h-6 w-6 text-white"
                : "h-6 w-6 text-gray-500"
            }
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        </Link>

        {/* Settings button */}
        <button className="mt-auto p-3 w-full flex justify-center">
          <div className="h-6 w-6 text-gray-500">
            <Settings size={24} />
          </div>
        </button>
      </>
    );
  };

  if (
    currentUrl.includes("monitoring") ||
    currentUrl.includes("service-status") ||
    currentUrl.includes("communication") ||
    currentUrl.includes("incidents")
  ) {
    return (
      <>
        {isSideBarOpen ? (
          <div className="fixed top-0 left-0 z-40 h-screen overflow-y-auto transition-all duration-1 w-60 bg-white border-r flex flex-col items-center">
            <button
              className="p-3 w-full mt-6 mb-4 flex"
              onClick={() => setIsSideBarOpen(!isSideBarOpen)}
            >
              <div className="h-6 w-6 text-gray-500 transform rotate-180 transition-transform duration-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </div>
            </button>
            <ToggledSideBarComponent />
          </div>
        ) : (
          <div className="fixed top-0 left-0 z-40 h-screen overflow-y-auto w-[2.25rem] sm:w-16 bg-white border-r flex flex-col items-center">
            <button
              className="p-3 w-full mt-6 mb-4 flex justify-center"
              onClick={() => setIsSideBarOpen(!isSideBarOpen)}
            >
              <div className="h-6 w-6 text-gray-500 transition-transform duration-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </div>
            </button>
            <UnToggledSideBarComponent />
          </div>
        )}
      </>
    );
  }
}

export function DashboardContentComponent({ children }) {
  return <main className="flex-1 px-6 py-2 bg-[#F0F3F9]">{children}</main>;
}

const formatDate = (date) => {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${dayName}, ${day} ${month}, ${year} ${hours}:${minutes}:${seconds}`;
};

const currentDate = new Date();
const formattedDate = formatDate(currentDate);

export function DashboardTitle({ title, displayDate }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-xs text-gray-500">As of Date: {displayDate}</p>
      </div>
    </div>
  );
}

function createArray(length) {
  return Array.from({ length }, (_, index) => index + 1);
}

function DashboardLoadingComponent({ cardCount, title }) {
  let cardCountArray = createArray(cardCount);
  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-xs text-gray-500">
            As of Date:
            <Skeleton
              containerClassName="skeletonFlex"
              count={1}
              height={15}
              width={250}
            />
          </p>
        </div>
      </div>
      <div
        className={
          "grid grid-cols-1 gap-6 md:grid-cols-" + cardCount.toString()
        }
      >
        {cardCountArray.map((index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm overflow-hidden"
          >
            <div className="p-4">
              <h3 className="text-2xl font-bold">
                <Skeleton
                  containerClassName="skeletonFlex"
                  count={1}
                  height={20}
                  width={100}
                />
              </h3>
            </div>
            <div className="px-4">
              <div className="flex flex-wrap gap-2 mb-2">
                <div className="flex-col items-center sm:flex sm:flex-row">
                  <Skeleton
                    containerClassName="skeletonFlex"
                    count={1}
                    height={20}
                    width={100}
                  />
                </div>
                <div className="flex-col items-center sm:flex sm:flex-row">
                  <Skeleton
                    containerClassName="skeletonFlex"
                    count={1}
                    height={20}
                    width={100}
                  />
                </div>
                <div className="flex-col items-center sm:flex sm:flex-row">
                  <Skeleton
                    containerClassName="skeletonFlex"
                    count={1}
                    height={20}
                    width={100}
                  />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <Skeleton
                  containerClassName="skeletonFlex"
                  count={1}
                  height={10}
                />
              </div>

              <div className="h-32 mb-4 px-8">
                <Skeleton
                  containerClassName="skeletonFlex"
                  count={1}
                  height={128}
                />
              </div>

              <div>
                <h3 className="text-sm text-[#ADADAD] font-medium mb-2">
                  <Skeleton
                    containerClassName="skeletonFlex"
                    count={1}
                    height={10}
                  />
                </h3>
                <div className="space-y-2 h-40 px-8 mb-2">
                  <Skeleton
                    containerClassName="skeletonFlex"
                    count={1}
                    height={150}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function RevenueSection({ txnVal, estRevMade, estRevLost }) {
  return (
    <>
      <hr className="w-[95%] mb-1 mx-auto"></hr>
      <div className="w-full grid grid-cols-1 p-2 md:grid-cols-3 gap-2">
        {/* Transaction Value Card */}
        <div className="bg-gray-100 rounded-lg shadow-md p-3">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold mb-1">Txn. Value</p>
            <p className="text-sm font-bold">{txnVal}</p>
          </div>
        </div>

        {/* Estimated Revenue Card */}
        <div className="bg-green-50 rounded-lg shadow-md p-3">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold mb-1">Est. Revenue</p>
            <p className="text-sm font-bold text-green-600">{estRevMade}</p>
          </div>
        </div>

        {/* Estimated Revenue Lost Card */}
        <div className="bg-red-50 rounded-lg shadow-md p-3">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold mb-1">Est. Rev. Lost</p>
            <p className="text-sm font-bold text-red-600">{estRevLost}</p>
          </div>
        </div>
      </div>
      <hr className="w-[95%] mt-1 mb-3 mx-auto"></hr>
    </>
  );
}

function TransactionStatusTableComponent({
  tableData,
  chosenTab,
  pageName = "",
}) {
  return chosenTab !== "" ? (
    <div className="w-full max-w-md mx-auto border border-gray-200 rounded-md overflow-hidden mb-3">
      <div className="max-h-40 overflow-y-auto">
        <table className="w-full border-collapse">
          <thead className="bg-white sticky top-0">
            <tr>
              <th className="w-3/4 py-3 px-4 text-left text-sm font-bold text-black border-b border-gray-200">
                {chosenTab !== "tab2" || pageName !== "nip-inward"
                  ? "Status"
                  : "Txn. Flow"}
              </th>
              <th className="w-1/4 py-3 px-4 text-center text-sm font-bold text-black border-b border-gray-200">
                {chosenTab !== "tab2" || pageName !== "nip-inward"
                  ? "Count"
                  : "Value"}
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((item, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="py-3 px-4 text-left text-xs border-b border-gray-200">
                  {item.status}
                </td>
                <td
                  className={
                    index === 0
                      ? "py-3 px-4 text-center text-xs text-orange-500 border-b border-gray-200"
                      : "py-3 px-4 text-center text-xs border-b border-gray-200"
                  }
                >
                  {item.count}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ) : (
    <div className="w-[90%] mx-auto rounded-md overflow-hidden mb-6">
      <div className="max-h-[450px] overflow-y-auto">
        <table className="w-full border-collapse">
          <thead className="bg-white sticky top-0">
            <tr>
              {Object.keys(tableData.data[0]).map((eachColumn, index) => (
                <th
                  key={index}
                  className="w-2/3 px-4 py-2 text-left text-sm font-bold text-black border border-gray-300"
                >
                  {eachColumn}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.data.map((eachRow, rowIndex) => (
              <tr key={rowIndex} className="bg-white">
                {Object.values(eachRow).map((colVal, colIndex) => (
                  <td
                    className={
                      Object.keys(
                        configuration["thresholds"]["column-names"]
                      ).includes(Object.keys(tableData.data[0])[colIndex]) &
                      (colVal >
                        configuration["thresholds"]["column-names"][
                          Object.keys(tableData.data[0])[colIndex]
                        ])
                        ? "py-3 bg-red-500 px-4 text-left text-white text-xs border border-gray-300"
                        : "py-3 px-4 text-left text-xs border border-gray-300"
                    }
                  >
                    {colVal}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CountdownTimer({ initialSeconds }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft === 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount or update
  }, [secondsLeft]);

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <p className="text-lg leading-normal text-blue-700">
      Please check your internet connection the page will automatically refresh
      in <b>...{formatTime(secondsLeft)}</b>
    </p>
  );
}

export function DashboardCard(props) {
  const apiName = props.dashboardDataName;
  const api_paths = Object.keys(
    configuration["endpoints"]["oneMonitor_api_paths"]
  );
  const navigate = useNavigate();

  // check config if API name exists else returned does not exist on the front-end
  if (api_paths.includes(apiName)) {
    const {
      modulePermissions,
      pageData,
      isLoadingAll,
      authRetrying,
      authRetryCount,
      retrying,
      retryCount,
      error,
    } = useGetData(apiName);
    const [activeTab, setActiveTab] = useState("Null"); //"" empty string is already being checked which will return an exception
    const [activeSubTab, setActiveSubTab] = useState("ALL");

    if (error !== "" && !error.includes("Auth")) {
      return (
        <>
          <div>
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
          <DashboardLoadingComponent
            title={props.title}
            cardCount={props.cardCount}
          />
        </>
      );
    } else if (isLoadingAll && (retrying === null || authRetrying === null)) {
      return (
        <DashboardLoadingComponent
          title={props.title}
          cardCount={props.cardCount}
        />
      );
    } else if (
      pageData.length > 0 &&
      !["intrabank-conv", "intrabank-tab", "fintech-notifications"].includes(
        apiName
      )
    ) {
      // first design pattern
      let respData = pageData[0];
      let products = respData.overall.Products.slice(0, props.cardCount);
      // check if the user's card count matches the number of products in the data else return error in front-end
      return modulePermissions.Monitoring?.includes("view") ? (
        <>
          <DashboardTitle
            title={props.title}
            displayDate={respData.overall.DateTime}
          />
          <div
            className={
              props.cardCount === 2
                ? "grid grid-cols-1 gap-6 md:grid-cols-2"
                : "grid grid-cols-1 gap-6 md:grid-cols-3"
            }
          >
            {products.map((productName, index) => (
              <div
                key={productName}
                className="bg-white rounded-lg shadow-sm overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-x-16 p-3">
                  <h3
                    className="text-xl font-bold"
                    style={{
                      color: props.themes[index],
                    }}
                  >
                    {productName}
                  </h3>
                  {props.customizations.subcategories.hasSubCategories[
                    productName
                  ] && (
                    <div className="flex items-center justify-center gap-x-4">
                      {Object.keys(respData.overall[productName].metrics).map(
                        (subcat, index) => (
                          <div
                            id={subcat}
                            className="flex text-xs font-medium border-b border-gray-200"
                          >
                            <button
                              className={
                                activeSubTab === subcat
                                  ? "px-4 py-3 flex items-center justify-center text-white bg-blue-600 rounded-lg"
                                  : "px-4 py-3 flex items-center justify-center hover:text-gray-900 hover:bg-gray-100"
                              }
                              onClick={() => setActiveSubTab(subcat)}
                            >
                              {subcat}
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
                {props.customizations.revenueSection &&
                !props.customizations.subcategories.hasSubCategories[
                  productName
                ] ? (
                  <RevenueSection
                    txnVal={
                      Object.keys(
                        respData.overall[productName].metrics
                      ).includes("Txn. Value")
                        ? respData.overall[productName].metrics["Txn. Value"]
                        : "N/A"
                    }
                    estRevMade={
                      Object.keys(
                        respData.overall[productName].metrics
                      ).includes("Total Revenue")
                        ? respData.overall[productName].metrics["Total Revenue"]
                        : "N/A"
                    }
                    estRevLost={
                      Object.keys(
                        respData.overall[productName].metrics
                      ).includes("Total Revenue Loss")
                        ? respData.overall[productName].metrics[
                            "Total Revenue Loss"
                          ]
                        : "N/A"
                    }
                  />
                ) : props.customizations.revenueSection &&
                  props.customizations.subcategories.hasSubCategories[
                    productName
                  ] ? (
                  <RevenueSection
                    txnVal={
                      Object.keys(
                        respData.overall[productName].metrics[activeSubTab]
                      ).includes("Txn. Value")
                        ? respData.overall[productName].metrics[activeSubTab][
                            "Txn. Value"
                          ]
                        : "N/A"
                    }
                    estRevMade={
                      Object.keys(
                        respData.overall[productName].metrics[activeSubTab]
                      ).includes("Total Revenue")
                        ? respData.overall[productName].metrics[activeSubTab][
                            "Total Revenue"
                          ]
                        : "N/A"
                    }
                    estRevLost={
                      Object.keys(
                        respData.overall[productName].metrics[activeSubTab]
                      ).includes("Total Revenue Loss")
                        ? respData.overall[productName].metrics[activeSubTab][
                            "Total Revenue Loss"
                          ]
                        : "N/A"
                    }
                  />
                ) : (
                  ""
                )}
                <div className="px-4">
                  <div className="flex flex-wrap gap-1 mb-2">
                    <div className="flex-col items-center sm:flex sm:flex-row">
                      <span className="text-md font-bold">
                        {!props.customizations.subcategories.hasSubCategories[
                          productName
                        ]
                          ? respData.overall[productName].metrics["Total Txns"]
                          : respData.overall[productName].metrics[activeSubTab][
                              "Total Txns"
                            ]}
                      </span>
                      <span className="text-xs ml-1 text-gray-500">
                        Total Txns
                      </span>
                      <span className="">|</span>
                    </div>
                    <div className="flex-col items-center sm:flex sm:flex-row">
                      <span
                        className="text-md font-bold"
                        style={{
                          color: props.themes[index],
                        }}
                      >
                        {!props.customizations.subcategories.hasSubCategories[
                          productName
                        ]
                          ? respData.overall[productName].metrics["Succ. Txns"]
                          : respData.overall[productName].metrics[activeSubTab][
                              "Succ. Txns"
                            ]}
                      </span>
                      <span className="text-xs ml-1 text-gray-500">
                        Successful Txns
                      </span>
                      <span className="">|</span>
                    </div>
                    <div className="flex-col items-center sm:flex sm:flex-row">
                      <span
                        className="text-[0.7rem] font-medium"
                        style={{
                          color: props.themes[index],
                        }}
                      >
                        {!props.customizations.subcategories.hasSubCategories[
                          productName
                        ]
                          ? respData.overall[productName].metrics[
                              "Avg. Resp. Time"
                            ]
                          : respData.overall[productName].metrics[activeSubTab][
                              "Avg. Resp. Time"
                            ]}
                      </span>
                      <span className="text-[0.6rem] ml-1 mt-[0.2rem] text-gray-500">
                        Avg. Proc. Time
                      </span>
                    </div>
                  </div>

                  <div className="flex-col xl:grid xl:grid-cols-2 xl:gap-x-4 mb-1">
                    <div>
                      <div className="flex items-center">
                        <span className="text-xs">Delivery Rate:</span>
                        <span
                          className="text-md ml-2 font-bold"
                          style={{
                            color: !props.customizations.subcategories
                              .hasSubCategories[productName]
                              ? condProgressColor(
                                  respData.overall[productName].metrics[
                                    "Delivery Rate"
                                  ]
                                )
                              : condProgressColor(
                                  respData.overall[productName].metrics[
                                    activeSubTab
                                  ]["Delivery Rate"]
                                ),
                          }}
                        >
                          {!props.customizations.subcategories.hasSubCategories[
                            productName
                          ]
                            ? respData.overall[productName].metrics[
                                "Delivery Rate"
                              ]
                            : respData.overall[productName].metrics[
                                activeSubTab
                              ]["Delivery Rate"]}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center">
                        <span className="text-xs">
                          Delivery Rate (Last 5 mins):
                        </span>
                        <span
                          className="text-md ml-2 font-bold"
                          style={{
                            color: !props.customizations.subcategories
                              .hasSubCategories[productName]
                              ? condProgressColor(
                                  respData.overall[productName].metrics[
                                    "Delivery Rate (Last 5 mins)"
                                  ]
                                )
                              : condProgressColor(
                                  respData.overall[productName].metrics[
                                    activeSubTab
                                  ]["Delivery Rate (Last 5 mins)"]
                                ),
                          }}
                        >
                          {!props.customizations.subcategories.hasSubCategories[
                            productName
                          ]
                            ? respData.overall[productName].metrics[
                                "Delivery Rate (Last 5 mins)"
                              ]
                            : respData.overall[productName].metrics[
                                activeSubTab
                              ]["Delivery Rate (Last 5 mins)"]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <ProgressBar
                      value={
                        !props.customizations.subcategories.hasSubCategories[
                          productName
                        ]
                          ? respData.overall[productName].metrics[
                              "Delivery Rate"
                            ]
                          : respData.overall[productName].metrics[activeSubTab][
                              "Delivery Rate"
                            ]
                      }
                    />
                  </div>

                  <div className="h-32 mb-2 px-8">
                    <ResponsiveContainer width="100%" height="100%">
                      {props.customizations.trendLineFill ? (
                        <AreaChart
                          data={
                            !props.customizations.subcategories
                              .hasSubCategories[productName]
                              ? transformObject(
                                  respData.Trend[productName],
                                  "trend-data"
                                )
                              : transformObject(
                                  respData.Trend[productName][activeSubTab],
                                  "trend-data"
                                )
                          }
                        >
                          <defs>
                            <linearGradient
                              id={"colorGrad" + index.toString()}
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="25%"
                                stopColor={props.themes[index]}
                                stopOpacity={0.85}
                              />
                              <stop
                                offset="95%"
                                stopColor={props.themes[index]}
                                stopOpacity={0.5}
                              />
                            </linearGradient>
                          </defs>
                          <Area
                            type="monotone"
                            dataKey="Successful"
                            stroke={props.themes[index]}
                            fillOpacity={1}
                            fill={"url(#colorGrad" + index.toString() + ")"}
                            name={"Total " + productName}
                          />
                          <XAxis
                            dataKey="Hour of day"
                            axisLine={false} // Remove the X-axis line
                            tickLine={false} // Remove tick marks
                            label={{
                              value: "Hour of day",
                              position: "bottom",
                              offset: -5,
                              fontSize: "0.75rem",
                              fill: "#BFBFBF",
                            }}
                            tick={{ fill: "#BFBFBF" }}
                            fontSize={"0.688rem"}
                          />
                          <Tooltip />
                          <Legend
                            layout="horizontal"
                            verticalAlign="top"
                            align="left"
                            wrapperStyle={{ fontSize: "0.7rem" }}
                          />
                        </AreaChart>
                      ) : (
                        <LineChart
                          data={
                            !props.customizations.subcategories
                              .hasSubCategories[productName]
                              ? transformObject(
                                  respData.Trend[productName],
                                  "trend-data"
                                )
                              : transformObject(
                                  respData.Trend[productName][activeSubTab],
                                  "trend-data"
                                )
                          }
                        >
                          <XAxis
                            dataKey="Hour of day"
                            axisLine={false} // Remove the X-axis line
                            tickLine={false} // Remove tick marks
                            label={{
                              value: "Hour of day",
                              position: "bottom",
                              offset: -5,
                              fontSize: "0.75rem",
                              fill: "#BFBFBF",
                            }}
                            tick={{ fill: "#BFBFBF" }}
                            fontSize={"0.688rem"}
                          />
                          <Tooltip />
                          <Legend
                            layout="horizontal"
                            verticalAlign="top"
                            align="left"
                            wrapperStyle={{ fontSize: "0.8rem" }}
                          />
                          <Line
                            type="monotone"
                            dataKey="Total"
                            stroke="#9CA3AF"
                            strokeWidth={2}
                            dot={false}
                            name={"Total " + productName}
                          />
                          <Line
                            type="monotone"
                            dataKey="Successful"
                            stroke={props.themes[index]}
                            strokeWidth={2}
                            dot={false}
                            name="Successful"
                          />
                        </LineChart>
                      )}
                    </ResponsiveContainer>
                  </div>

                  <div>
                    <h3 className="text-xs text-[#ADADAD] font-medium mb-2">
                      {apiName !== "nip-inward"
                        ? "Undelivered Txn. Breakdown"
                        : ""}
                    </h3>
                    {props.customizations.undelivered.hasTabs[productName] && (
                      <div className="flex text-xs font-medium border-b border-gray-200">
                        <button
                          className={
                            activeTab ===
                              productName +
                                "_" +
                                Object.keys(
                                  props.customizations.undelivered.tabData[
                                    productName
                                  ]
                                )[0] || activeTab === "Null" // to highlight first tab by default
                              ? "w-full p-2 flex items-center justify-center text-gray-900 bg-[#F3F7FA] border-r border-gray-200 focus:ring-1 focus:ring-blue-300 focus:outline-none shadow-sm sm:flex"
                              : "w-full p-2 flex items-center justify-center text-gray-900 border-r border-gray-200 focus:ring-1 focus:ring-blue-300 focus:outline-none shadow-sm sm:flex"
                          }
                          onClick={() =>
                            setActiveTab(
                              productName +
                                "_" +
                                Object.keys(
                                  props.customizations.undelivered.tabData[
                                    productName
                                  ]
                                )[0]
                            )
                          }
                        >
                          {"Undelivered " +
                            Object.values(
                              props.customizations.undelivered.tabData[
                                productName
                              ]
                            )[0]}
                        </button>
                        <button
                          className={
                            activeTab ===
                            productName +
                              "_" +
                              Object.keys(
                                props.customizations.undelivered.tabData[
                                  productName
                                ]
                              )[1]
                              ? "w-full p-2 flex items-center justify-center text-gray-900 bg-[#F3F7FA] border-r border-gray-200 focus:ring-1 focus:ring-blue-300 focus:outline-none shadow-sm sm:flex"
                              : "w-full p-2 flex items-center justify-center text-gray-900 border-r border-gray-200 focus:ring-1 focus:ring-blue-300 focus:outline-none shadow-sm sm:flex"
                          }
                          onClick={() =>
                            setActiveTab(
                              productName +
                                "_" +
                                Object.keys(
                                  props.customizations.undelivered.tabData[
                                    productName
                                  ]
                                )[1]
                            )
                          }
                        >
                          {apiName !== "nip-inward"
                            ? "Undelivered " +
                              Object.values(
                                props.customizations.undelivered.tabData[
                                  productName
                                ]
                              )[1]
                            : "Avg. Latencies(s)"}{" "}
                        </button>
                      </div>
                    )}
                    {props.customizations.undelivered.type === "bar" ? (
                      <div className="space-y-2 h-40 px-8 mb-3 bg-[#F3F7FA]">
                        <Chart
                          options={getBarChartOptions(
                            activeTab ===
                              productName +
                                "_" +
                                Object.keys(
                                  props.customizations.undelivered.tabData[
                                    productName
                                  ]
                                )[0] &&
                              props.customizations.undelivered.hasTabs[
                                productName
                              ] &&
                              Object.keys(
                                props.customizations.undelivered.tabData
                              ).includes(productName)
                              ? respData[
                                  Object.keys(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[0]
                                ][productName].data[
                                  Object.values(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[0]
                                ]
                              : activeTab ===
                                  productName +
                                    "_" +
                                    Object.keys(
                                      props.customizations.undelivered.tabData[
                                        productName
                                      ]
                                    )[1] &&
                                props.customizations.undelivered.hasTabs[
                                  productName
                                ] &&
                                Object.keys(
                                  props.customizations.undelivered.tabData
                                ).includes(productName)
                              ? respData[
                                  Object.keys(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[1]
                                ][productName].data[
                                  Object.values(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[1]
                                ]
                              : !props.customizations.subcategories
                                  .hasSubCategories[productName]
                              ? respData.Undelivered[productName].data.status
                              : respData.Undelivered[productName][activeSubTab]
                                  .data.status
                          )}
                          type="bar"
                          series={[
                            {
                              name: "Count",
                              data:
                                activeTab ===
                                  productName +
                                    "_" +
                                    Object.keys(
                                      props.customizations.undelivered.tabData[
                                        productName
                                      ]
                                    )[0] &&
                                props.customizations.undelivered.hasTabs[
                                  productName
                                ] &&
                                Object.keys(
                                  props.customizations.undelivered.tabData
                                ).includes(productName)
                                  ? respData[
                                      Object.keys(
                                        props.customizations.undelivered
                                          .tabData[productName]
                                      )[0]
                                    ][productName].data.count
                                  : activeTab ===
                                      productName +
                                        "_" +
                                        Object.keys(
                                          props.customizations.undelivered
                                            .tabData[productName]
                                        )[1] &&
                                    props.customizations.undelivered.hasTabs[
                                      productName
                                    ] &&
                                    Object.keys(
                                      props.customizations.undelivered.tabData
                                    ).includes(productName)
                                  ? respData[
                                      Object.keys(
                                        props.customizations.undelivered
                                          .tabData[productName]
                                      )[1]
                                    ][productName].data.count
                                  : !props.customizations.subcategories
                                      .hasSubCategories[productName]
                                  ? respData.Undelivered[productName].data.count
                                  : respData.Undelivered[productName][
                                      activeSubTab
                                    ].data.count,
                            },
                          ]}
                          height={vw >= 768 ? 150 : "auto"}
                        />
                      </div>
                    ) : (
                      <TransactionStatusTableComponent
                        tableData={
                          activeTab ===
                            productName +
                              "_" +
                              Object.keys(
                                props.customizations.undelivered.tabData[
                                  productName
                                ]
                              )[0] &&
                          props.customizations.undelivered.hasTabs[
                            productName
                          ] &&
                          Object.keys(
                            props.customizations.undelivered.tabData
                          ).includes(productName)
                            ? transformObject(
                                respData[
                                  Object.keys(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[0]
                                ][productName],
                                "bar-data"
                              )
                            : activeTab ===
                                productName +
                                  "_" +
                                  Object.keys(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[1] &&
                              props.customizations.undelivered.hasTabs[
                                productName
                              ] &&
                              Object.keys(
                                props.customizations.undelivered.tabData
                              ).includes(productName)
                            ? transformObject(
                                respData[
                                  Object.keys(
                                    props.customizations.undelivered.tabData[
                                      productName
                                    ]
                                  )[1]
                                ][productName],
                                "bar-data"
                              )
                            : !props.customizations.subcategories
                                .hasSubCategories[productName]
                            ? transformObject(
                                respData.Undelivered[productName],
                                "bar-data"
                              )
                            : transformObject(
                                respData.Undelivered[productName][activeSubTab],
                                "bar-data"
                              )
                        }
                        chosenTab={activeTab}
                        pageName={apiName}
                      ></TransactionStatusTableComponent>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <Unauthorised message={error} />
      );
    } else if (
      pageData.length > 0 &&
      ["intrabank-conv", "intrabank-tab", "fintech-notifications"].includes(
        apiName
      )
    ) {
      // design 2
      let respData = pageData[0];
      let productName = respData.overall.Products[0];
      // check if the user's card count matches the number of products in the data else return error in front-end
      return modulePermissions.Monitoring?.includes("view") ? (
        <>
          <DashboardTitle
            title={props.title}
            displayDate={respData.overall.DateTime}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="flex flex-wrap items-center gap-x-16 p-4">
                <h3
                  className="text-xl font-bold"
                  style={{
                    color: props.themes,
                  }}
                >
                  {productName}
                </h3>
              </div>
              <div className="px-4">
                <div className="flex flex-wrap gap-2 mb-2">
                  <div className="flex-col items-center sm:flex sm:flex-row">
                    <span className="text-md font-bold">
                      {respData.overall[productName].metrics["Total Txns"]}
                    </span>
                    <span className="text-xs ml-2 text-gray-500">
                      Total Txns
                    </span>
                    <span className="mx-1">|</span>
                  </div>
                  <div className="flex-col items-center sm:flex sm:flex-row">
                    <span
                      className="text-md font-bold"
                      style={{
                        color: props.themes,
                      }}
                    >
                      {respData.overall[productName].metrics["Succ. Txns"]}
                    </span>
                    <span className="text-xs ml-2 text-gray-500">
                      Successful Txns
                    </span>
                    <span className="mx-1">|</span>
                  </div>
                  <div className="flex-col items-center sm:flex sm:flex-row">
                    <span
                      className="text-md font-medium"
                      style={{
                        color: props.themes,
                      }}
                    >
                      {respData.overall[productName].metrics["Avg. Resp. Time"]}
                    </span>
                    <span className="text-xs ml-2 text-gray-500">
                      Avg. Proc. Time
                    </span>
                  </div>
                </div>

                <div className="flex-col xl:grid xl:grid-cols-2 xl:gap-x-4 mb-1">
                  <div>
                    <div className="flex items-center">
                      <span className="text-xs">Delivery Rate:</span>
                      <span
                        className="text-md ml-2 font-bold"
                        style={{
                          color: condProgressColor(
                            respData.overall[productName].metrics[
                              "Delivery Rate"
                            ]
                          ),
                        }}
                      >
                        {respData.overall[productName].metrics["Delivery Rate"]}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <span className="text-xs">
                        Delivery Rate (Last 5 mins):
                      </span>
                      <span
                        className="text-md ml-2 font-bold"
                        style={{
                          color: condProgressColor(
                            respData.overall[productName].metrics[
                              "Delivery Rate (Last 5 mins)"
                            ]
                          ),
                        }}
                      >
                        {
                          respData.overall[productName].metrics[
                            "Delivery Rate (Last 5 mins)"
                          ]
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <ProgressBar
                    value={
                      respData.overall[productName].metrics["Delivery Rate"]
                    }
                  />
                </div>

                <div className="h-40 mb-4 px-8">
                  <ResponsiveContainer width="100%" height="100%">
                    {props.customizations.trendLineFill ? (
                      <AreaChart
                        data={transformObject(
                          respData.Trend[productName],
                          "trend-data"
                        )}
                      >
                        <defs>
                          <linearGradient
                            id="colorGrad1"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="25%"
                              stopColor={props.themes}
                              stopOpacity={0.85}
                            />
                            <stop
                              offset="95%"
                              stopColor={props.themes}
                              stopOpacity={0.5}
                            />
                          </linearGradient>
                        </defs>
                        <Area
                          type="monotone"
                          dataKey="Successful"
                          stroke={props.themes}
                          fillOpacity={1}
                          fill="url(#colorGrad1)"
                          name={"Total " + productName}
                        />
                        <XAxis
                          dataKey="Hour of day"
                          axisLine={false} // Remove the X-axis line
                          tickLine={false} // Remove tick marks
                          label={{
                            value: "Hour of day",
                            position: "bottom",
                            offset: -5,
                            fontSize: "0.75rem",
                            fill: "#BFBFBF",
                          }}
                          tick={{ fill: "#BFBFBF" }}
                          fontSize={"0.688rem"}
                        />
                        <Tooltip />
                        <Legend
                          layout="horizontal"
                          verticalAlign="top"
                          align="left"
                          wrapperStyle={{ fontSize: "0.8rem" }}
                        />
                      </AreaChart>
                    ) : (
                      <LineChart
                        data={transformObject(
                          respData.Trend[productName],
                          "trend-data"
                        )}
                      >
                        <XAxis
                          dataKey="Hour of day"
                          axisLine={false} // Remove the X-axis line
                          tickLine={false} // Remove tick marks
                          label={{
                            value: "Hour of day",
                            position: "bottom",
                            offset: -5,
                            fontSize: "0.75rem",
                            fill: "#BFBFBF",
                          }}
                          tick={{ fill: "#BFBFBF" }}
                          fontSize={"0.688rem"}
                        />
                        <Tooltip />
                        <Legend
                          layout="horizontal"
                          verticalAlign="top"
                          align="left"
                          wrapperStyle={{ fontSize: "0.8rem" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="Total"
                          stroke="#9CA3AF"
                          strokeWidth={2}
                          dot={false}
                          name={"Total " + productName}
                        />
                        <Line
                          type="monotone"
                          dataKey="Successful"
                          stroke={props.themes}
                          strokeWidth={2}
                          dot={false}
                          name="Successful"
                        />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="flex flex-col md:items-center md:flex-row md:justify-between text-sm text-gray-400 px-8 py-2 font-medium mb-4">
                <h3 className="">Undelivered Txn. Breakdown</h3>
                {apiName === "fintech-notfications" ? (
                  <span className="bg-red-500 max-w-[150px] p-1 rounded-md text-gray-100 text-xs">
                    {"Legend: count > 50"}
                  </span>
                ) : (
                  ""
                )}
              </div>

              <TransactionStatusTableComponent
                tableData={respData.Undelivered[productName]}
                chosenTab={""}
              ></TransactionStatusTableComponent>
            </div>
          </div>
        </>
      ) : (
        <Unauthorised message={error} />
      );
    } else {
      return <div> API returned no data </div>;
    }
  } else {
    return (
      <div>
        API Data - <b>{props.dashboardDataName}</b> not found
      </div>
    );
  }
}
