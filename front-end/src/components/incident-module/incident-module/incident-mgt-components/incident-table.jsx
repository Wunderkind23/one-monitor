// IncidentMgtComponent/IncidentTable.jsx
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function IncidentTable({
  currentIncidents,
  currentKnown,
  handleRowClick,
  getPriorityColor,
  getStatusStyle,
  activeTab,
  totalPages,
  currentPage,
  goToPreviousPage,
  goToNextPage,
  goToPage,
  selectedIncidents,
  onSelectionChange,
}) {
  const handleCheckboxChange = (incidentId) => {
    const updated = selectedIncidents.includes(incidentId)
      ? selectedIncidents.filter((id) => id !== incidentId)
      : [...selectedIncidents, incidentId];
    onSelectionChange(updated);
  };

  return (
    <>
      <div className="border border-gray-200 rounded-lg overflow-x-scroll shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                S/N
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                ID
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Start Date
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                End Date
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Response (mins)
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Platform
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Root Cause
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Category
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Priority
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentIncidents.map((incident, index) =>
              !currentKnown.some(
                (
                  obj // checking if any of the known errors does not match the incident
                ) =>
                  Object.values(obj).some((val) =>
                    val?.toString().includes(
                      incident.id
                        .split("-")
                        .slice(1, incident.id.length - 1)
                        .join("-")
                    )
                  )
              ) ||
              currentKnown.filter(
                (
                  eachKnown // or if the status is not pending or approved
                ) =>
                  eachKnown.errorid ===
                    incident.id
                      .split("-")
                      .slice(1, incident.id.length - 1)
                      .join("-") &&
                  ["pending", "approved"].includes(eachKnown.status)
              ).length === 0 ? (
                <tr
                  key={`incident-${incident.id}-${index}`}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleRowClick(incident)}
                >
                  <td className="px-3 py-3">
                    <span className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      {/* {incident.id.length > 20
                        ? `${incident.id.substring(0, 20)}...`
                        : incident.id} */}
                      <input
                        type="checkbox"
                        checked={selectedIncidents.includes(incident.id)}
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => handleCheckboxChange(incident.id)}
                      />
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      {incident.id.length > 20
                        ? `${incident.id.substring(0, 20)}...`
                        : incident.id}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-600">
                    {incident.starttime}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-600">
                    {incident.endtime || "-"}
                  </td>
                  <td
                    className={
                      incident.supportresponsetime !== "" &&
                      incident.supportresponsetime !== null
                        ? "px-3 font-bold py-3 text-sm text-gray-600"
                        : "px-3 py-3 text-sm text-gray-600"
                    }
                  >
                    {incident.supportresponsetime}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-900">
                    {incident.platform}
                  </td>
                  <td
                    className={
                      incident.root_cause_desc !== "Still learning..." &&
                      incident.root_cause_desc !== "" &&
                      incident.root_cause_desc !== null
                        ? "px-3 font-bold py-3 text-sm text-gray-600"
                        : "px-3 py-3 text-sm text-gray-600"
                    }
                  >
                    {incident.root_cause_desc.length > 100
                      ? `${incident.root_cause_desc.substring(0, 100)}...`
                      : incident.root_cause_desc}
                  </td>
                  <td
                    className={
                      incident.root_cause_catg !== "" &&
                      incident.root_cause_desc !== null
                        ? "px-3 py-3 font-bold text-sm text-gray-600"
                        : "px-3 py-3 text-sm text-gray-600"
                    }
                  >
                    {incident.root_cause_catg}
                  </td>
                  <td
                    className={`px-3 py-3 text-sm font-medium ${getPriorityColor(
                      incident.priority
                    )}`}
                  >
                    {incident.priority}
                  </td>
                  <td className="px-3 py-3">
                    <span className={getStatusStyle(incident.status)}>
                      {incident.status}
                    </span>
                  </td>
                </tr>
              ) : currentKnown.some(
                  (
                    obj // checking if any of the known error matches the incident
                  ) =>
                    Object.values(obj).some((val) =>
                      val?.toString().includes(
                        incident.id
                          .split("-")
                          .slice(1, incident.id.length - 1)
                          .join("-")
                      )
                    )
                ) &&
                currentKnown.filter(
                  (
                    eachKnown // and if the status is pending meaning a user just assigned the incident as known error pending approval
                  ) =>
                    eachKnown.errorid ===
                      incident.id
                        .split("-")
                        .slice(1, incident.id.length - 1)
                        .join("-") && eachKnown.status === "pending"
                ).length > 0 ? (
                // then make the text faint with no handleclick
                <tr key={`incident-gray-${incident.id}-${index}`} className="">
                  <td className="px-3 py-3 font-medium text-sm text-gray-300">
                    <span className="">
                      {incident.id.length > 20
                        ? `${incident.id.substring(0, 20)}...`
                        : incident.id}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-300">
                    {incident.starttime}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-300">
                    {incident.endtime || "-"}
                  </td>
                  <td
                    className={
                      incident.supportresponsetime !== "" &&
                      incident.supportresponsetime !== null
                        ? "px-3 font-medium py-3 text-sm text-gray-300"
                        : "px-3 py-3 text-sm text-gray-300"
                    }
                  >
                    {incident.supportresponsetime}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-300">
                    {incident.platform}
                  </td>
                  <td
                    className={
                      incident.root_cause_desc !== "Still learning..." &&
                      incident.root_cause_desc !== "" &&
                      incident.root_cause_desc !== null
                        ? "px-3 font-medium py-3 text-sm text-gray-300"
                        : "px-3 py-3 text-sm text-gray-300"
                    }
                  >
                    {incident.root_cause_desc.length > 100
                      ? `${incident.root_cause_desc.substring(0, 100)}...`
                      : incident.root_cause_desc}
                  </td>
                  <td
                    className={
                      incident.root_cause_catg !== "" &&
                      incident.root_cause_desc !== null
                        ? "px-3 py-3 font-medium text-sm text-gray-300"
                        : "px-3 py-3 text-sm text-gray-300"
                    }
                  >
                    {incident.root_cause_catg}
                  </td>
                  <td className={"px-3 py-3 text-sm font-medium"}>
                    {incident.priority}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-300">
                    {incident.status}
                  </td>
                </tr>
              ) : (
                <tr key={`empty-${index}`}></tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && activeTab === "Incidents" && (
        <div className="flex items-center justify-between gap-6 mt-3 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3 h-3" />
              Prev
            </button>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div
            className={
              totalPages < 30
                ? "flex overflow-x-hidden items-center gap-1"
                : "flex overflow-x-scroll items-center gap-1"
            }
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={`page-${page}`}
                onClick={() => goToPage(page)}
                className={`px-2 py-1 text-xs rounded-md ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <div className="text-gray-600">
            Page {currentPage} of {totalPages}
          </div>
        </div>
      )}
    </>
  );
}
