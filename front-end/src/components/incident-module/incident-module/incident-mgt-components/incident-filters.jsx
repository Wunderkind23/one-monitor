import { Calendar, Filter, RotateCcw, Search } from "lucide-react";

const IncidentFilters = ({
  fromDateInput,
  toDateInput,
  platformSearch,
  selectedStatus,
  selectedDuration,
  selectedPriority,
  onFromDateChange,
  onToDateChange,
  onPlatformSearchChange,
  onStatusChange,
  onDurationChange,
  onPriorityChange,
  onApplyFilters,
  onResetFilters,
  getTodayInputFormat,
}) => {
  return (
    <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-8">
      <h2 className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-1">
        <Calendar className="w-4 h-4" />
        Filters
      </h2>

      <div className="flex flex-wrap items-end gap-2">
        {/* From Date */}
        <div className="flex-1 min-w-[100px]">
          <label
            htmlFor="from-date"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            From Date
          </label>
          <div className="relative">
            <input
              id="from-date"
              type="datetime-local"
              value={fromDateInput}
              max={getTodayInputFormat("end")}
              onChange={onFromDateChange}
              className="w-full px-2 py-2 pl-8 text-xs border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
            />
            <Calendar className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* To Date */}
        <div className="flex-1 min-w-[100px]">
          <label
            htmlFor="to-date"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            To Date
          </label>
          <div className="relative">
            <input
              id="to-date"
              type="datetime-local"
              value={toDateInput}
              max={getTodayInputFormat("end")}
              onChange={onToDateChange}
              className="w-full px-2 py-2 pl-8 text-xs border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
            />
            <Calendar className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onApplyFilters}
            className="flex items-center gap-1 px-3 py-2 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:ring-offset-1 transition-colors font-medium whitespace-nowrap"
          >
            <Filter className="w-4 h-4" />
            Apply time range
          </button>

          <button
            onClick={onResetFilters}
            className="flex items-center gap-1 px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-500 focus:ring-offset-1 transition-colors font-medium whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Reset time
          </button>
        </div>
      </div>

      {/* Other filters on separate line */}
      <div className="mt-3 flex flex-col md:flex md:flex-row md:items-center gap-4">
        {/* Platform Search */}
        <div>
          <label
            htmlFor="platform-search"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            Search Platform
          </label>
          <div className="relative max-w-md">
            <input
              id="platform-search"
              type="text"
              value={platformSearch}
              onChange={onPlatformSearchChange}
              placeholder="Start typing to search platform..."
              className="w-full px-2 py-2 pl-8 text-xs border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
            />
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label
            htmlFor="status-filter"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            Status
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={onStatusChange}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-0"
          >
            <option value="All">All</option>
            <option value="recovered">recovered</option>
            <option value="Ongoing">ongoing</option> //value for ongoing must be camel case to match data
          </select>
        </div>

        {/* Incident Duration Filter */}
        <div>
          <label
            htmlFor="duration-filter"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            Incident Duration
          </label>
          <select
            id="duration-filter"
            value={selectedDuration}
            onChange={onDurationChange}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-0"
          >
            <option value="All">All</option>
            <option value="10">10 mins</option>
            <option value="11-15">11 - 15 mins</option>
            <option value="16-30">16 - 30 mins</option>
            <option value=">30">30 mins+</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label
            htmlFor="priority-filter"
            className="block text-xs font-medium text-gray-700 mb-1"
          >
            Priority
          </label>
          <select
            id="priority-filter"
            value={selectedPriority}
            onChange={onPriorityChange}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-0"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default IncidentFilters;
