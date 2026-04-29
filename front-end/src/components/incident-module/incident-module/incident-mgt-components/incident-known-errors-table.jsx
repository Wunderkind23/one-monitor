import { ChevronLeft, ChevronRight } from "lucide-react";

const KnownErrorsTable = ({
  onRowClick,
  currentPage,
  setCurrentPage, // Changed from onPageChange to match original
  totalKnownPages,
  currentKnownErrors,
  getApprovalBgColor,
}) => {
  // Page change handlers to match original pattern
  const goToPreviousKnownPage = () => {
    setCurrentPage(Math.max(1, currentPage - 1));
  };

  const goToNextKnownPage = () => {
    setCurrentPage(Math.min(totalKnownPages, currentPage + 1));
  };

  const goToKnownPage = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="border border-gray-200 rounded-lg overflow-x-scroll shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                ID
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Created Date
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Approved Date
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Approved By
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Platform
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Type
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900 ">
                Description
              </th>
              <th className="px-3 py-3 text-left text-sm font-semibold text-gray-900">
                Approval Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentKnownErrors.map((known, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onRowClick(known)}
              >
                <td className="px-3 py-3">
                  <span className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                    {known.errorid.length > 10
                      ? `${known.errorid.substring(0, 10)}...`
                      : known.errorid}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm text-gray-600">
                  {known.createdtime}
                </td>
                <td className="px-3 py-3 text-sm text-gray-600">
                  {known.approvedtime || "-"}
                </td>
                <td className="px-3 py-3 text-sm text-gray-900">
                  {known.approved_by}
                </td>
                <td className="px-3 py-3 text-sm text-gray-900">
                  {known.platform}
                </td>
                <td className="px-3 py-3 text-sm text-gray-900">
                  {known.alert_type}
                </td>
                <td
                  className={
                    known.description !== "" && known.description !== null
                      ? "px-3 font-bold py-3 text-sm text-gray-600"
                      : "px-3 py-3 text-sm text-gray-600"
                  }
                >
                  {known.description.length > 100
                    ? `${known.description.substring(0, 100)}...`
                    : known.description}
                </td>
                <td className="px-3 py-3 text-sm">
                  <span className={getApprovalBgColor(known.status)}>
                    {known.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Known Errors Pagination - matches original pattern */}
      {totalKnownPages > 1 && (
        <div className="flex items-center justify-between gap-6 mt-3 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={goToPreviousKnownPage}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3 h-3" />
              Prev
            </button>
            <button
              onClick={goToNextKnownPage}
              disabled={currentPage === totalKnownPages}
              className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div
            className={
              totalKnownPages < 30
                ? "flex overflow-x-hidden items-center gap-1"
                : "flex overflow-x-scroll items-center gap-1"
            }
          >
            {Array.from({ length: totalKnownPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => goToKnownPage(page)}
                  className={`px-2 py-1 text-xs rounded-md ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>

          <div className="text-gray-600">
            Page {currentPage} of {totalKnownPages}
          </div>
        </div>
      )}
    </>
  );
};

export default KnownErrorsTable;
