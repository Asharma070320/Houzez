import React, { useState, useCallback, useEffect } from "react";
import {
  Calendar,
  Filter,
  Search,
  ChevronDown,
  Eye,
  MapPin,
  User,
  Building,
  Users,
  Calendar as CalendarIcon,
} from "lucide-react";
import useAnalytics from "../../hooks/useAnalyticsDashboard";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import Pagination from "../../Components/Pagination";

const AnalyticsDashboard = () => {
  const {
    tableData,
    statusCounts,
    filters,
    project,
    setProject,
    loading,
    searchLoading,
    error,
    currentPage,
    totalPages,
    itemsPerPage,
    totalCount,
    searchTerm,
    handleFilterChange,
    handleProjectChange,
    handleSearch,
    handleReset,
    refreshData,
    isLocationSelected,
    setIsLocationSelected,

    isProjectSelected,
    setIsProjectSelected,
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
    getProjectOptions,
    getLocationOptions,
    getSubLocationOptions,
    getContributorOptions,
    getInspectorOptions,
    getContractorOptions,
    getTowerOptions,
    getFloorOptions,
    getProjectTypeOptions,
    getStatusOptions,
    getSeverityOptions,
    getZipcodeOptions,
    getAutoFailOptions,
    getActivityOptions,
    getCustomFieldsOptions,
  } = useAnalytics();
  const navigate = useNavigate();

  // Local search term for debouncing
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [autoSearchEnabled, setAutoSearchEnabled] = useState(true);
  const { projectId } = useParams();
  // Debounce function
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1); // Reset to first page when searching
    }, 500),
    []
  );

  // Update local search term and trigger debounced search
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync local search term with context search term when it changes externally
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);
  useEffect(() => {
    if (autoSearchEnabled && filters.project && filters.project !== "All") {
      // Use a small timeout to ensure the filter state is updated
      const timer = setTimeout(() => {
        handleSearch();
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [filters.project, autoSearchEnabled]);

  // Handle project filter change with auto-search
  const handleProjectFilterChange = (value) => {
    // Enable auto-search
    setAutoSearchEnabled(true);
    // Update the filter
    handleFilterChange("project", value);
  };

  // Handle manual search button click
  const handleManualSearch = () => {
    // Disable auto-search temporarily to prevent double calls
    setAutoSearchEnabled(false);
    handleSearch();
    // Re-enable auto-search after a short delay
    setTimeout(() => setAutoSearchEnabled(true), 1000);
  };

  // Handle reset - ensure auto-search is re-enabled
  const handleResetWithAutoSearch = () => {
    setAutoSearchEnabled(true);
    handleReset();
  };

  // Calculate pagination for current page data (now handled by API)
  const currentData = tableData;

  if (loading && !searchLoading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={refreshData}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Analytics Dashboard ({totalCount})
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Company Level Overview
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full text-sm transition-colors"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {searchLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Status Cards Row */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {statusCounts.open}
              </div>
              <div className="text-sm text-gray-600">Open</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {statusCounts.completed}
              </div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {statusCounts.overDue}
              </div>
              <div className="text-sm text-gray-600">Over Due</div>
            </div>
            <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {statusCounts.closed}
              </div>
              <div className="text-sm text-gray-600">Closed</div>
            </div>
          </div>
        </div>
        {/* Filters and Controls */}
        <div className="px-4 sm:px-6 pt-4 pb-2 space-y-4">
          {/* Filter Card */}
          <div className="bg-white shadow-sm shadow-gray-300  rounded-xl p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <select
                  value={filters.location}
                  onChange={(e) => {
                    handleFilterChange("location", e.target.value);
                    setIsLocationSelected(e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {getLocationOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sub Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sub Location
                </label>
                <select
                  value={filters.subLocation}
                  onChange={(e) =>
                    handleFilterChange("subLocation", e.target.value)
                  }
                  disabled={!isLocationSelected}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                    !isLocationSelected
                      ? "bg-gray-100 border-gray-200 cursor-not-allowed text-gray-400"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {getSubLocationOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contributor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contributor
                </label>
                <select
                  value={filters.contributor}
                  onChange={(e) =>
                    handleFilterChange("contributor", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {getContributorOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Inspector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Inspector
                </label>
                <select
                  value={filters.inspector}
                  onChange={(e) =>
                    handleFilterChange("inspector", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {getInspectorOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Person Seen */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Person Seen
                </label>
                <select
                  value={filters.personSeen}
                  onChange={(e) =>
                    handleFilterChange("personSeen", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {getContractorOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) =>
                      handleFilterChange("dateFrom", e.target.value)
                    }
                    className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  <span className="text-gray-500 font-medium">–</span>
                  <input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) =>
                      handleFilterChange("dateTo", e.target.value)
                    }
                    className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project
                </label>
                <select
                  value={filters.project}
                  onChange={(e) => {
                    handleProjectFilterChange(e.target.value);
                    setIsProjectSelected(e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  {getProjectOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-4">
            {/* Items per page */}
            {/* <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show</span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">per page</span>
            </div> */}

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                className={`flex items-center gap-1 text-red-500 px-4 py-2 rounded text-sm transition-colors ${
                  !isProjectSelected
                    ? "bg-gray-100 border-gray-200 hover:bg-grey-600 cursor-not-allowed"
                    : "bg-white border-gray-300 hover:bg-red-600 hover:text-white"
                }`}
                onClick={() => {
                  // Use the project ID from the first row if available
                  // OR find the project by name from the filters
                  if (tableData.length > 0 && filters.project !== "All") {
                    console.log({ tableData });

                    const firstProjectWithMatchingName = tableData.find(
                      (row) => row.project === filters.project
                    );
                    if (firstProjectWithMatchingName) {
                      navigate(
                        `/analyticsdashboard/projectassessment/${firstProjectWithMatchingName.projectId}`
                      );
                    }
                  }
                }}
                disabled={!isProjectSelected}
              >
                <Eye className="w-4 h-4" />
                View
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg border border-red-300 hover:bg-red-700 transition"
              >
                Reset
              </button>
              {/* <button
                onClick={handleManualSearch}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg shadow hover:bg-red-700 transition"
              >
                Search
              </button> */}
            </div>
          </div>
        </div>
        {/* Collapsible Filters Panel */}
        <div className="px-4 sm:px-6 pb-4"></div>
        {/* Desktop Table View */}
        <div className="hidden lg:block px-4 sm:px-6 pb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left  py-3 px-4 font-medium text-gray-900"></th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Project
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Sub-Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Creator
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Assigned to
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Contractor
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((row, index) => (
                    <tr
                      key={row._id}
                      className="border-b border-gray-100 hover:bg-red-50 transition-colors"
                    >
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {(currentPage - 1) * itemsPerPage + (index + 1)}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900 font-medium">
                        {row.project}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-red-400" />
                          <span
                            className="truncate max-w-xs"
                            title={row.location}
                          >
                            {row.location}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {row.subLocation}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-2 h-4 text-red-400" />
                          {new Date(row.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <User className="w-2 h-4 text-red-400" />
                          {row.creator}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">
                        <span
                          className={
                            row.assignedTo === "Not assigned"
                              ? "text-gray-400 italic"
                              : "text-gray-900"
                          }
                        >
                          {row.assignedTo}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-red-400" />
                          {row.contractor}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            row.status === "active"
                              ? "bg-green-100 text-green-800"
                              : row.status === "completed"
                              ? "bg-blue-100 text-blue-800"
                              : row.status === "overdue"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {/* <button
                          className="flex items-center gap-1 text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                          onClick={() => {
                            navigate(
                              `/analyticsdashboard/projectassessment/${row.projectId}`,
                              { state: { row } }
                            );
                          }}
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button> */}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={10}
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      {loading ? "Loading data..." : "No data available"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden px-4 sm:px-6 pb-6">
          <div className="space-y-4">
            {currentData.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                {loading ? "Loading data..." : "No data available"}
              </div>
            ) : (
              currentData.map((row, index) => (
                <div
                  key={`${row.projectId}-${
                    row.assignedToId || "unassigned"
                  }-${index}`}
                  className="bg-gradient-to-r from-red-50 to-white rounded-lg p-4 border border-red-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base mb-2">
                        {row.project}
                      </h3>

                      <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-red-400" />
                          <span>{row.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building className="w-3 h-3 text-red-400" />
                          <span>{row.subLocation}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-3 h-3 text-red-400" />
                          <span>{new Date(row.date).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            row.status === "active"
                              ? "bg-green-100 text-green-800"
                              : row.status === "completed"
                              ? "bg-blue-100 text-blue-800"
                              : row.status === "overdue"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="ml-4">
                      <button
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded text-sm transition-colors"
                        onClick={() => {
                          navigate(
                            `/analyticsdashboard/projectassessment/${row.projectId}`
                          );
                        }}
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Creator</div>
                      <div className="text-gray-900">{row.creator}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">
                        Assigned to
                      </div>
                      <div
                        className={
                          row.assignedTo === "Not assigned"
                            ? "text-gray-400 italic"
                            : "text-gray-900"
                        }
                      >
                        {row.assignedTo}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <div className="text-xs text-gray-500 mb-1">Contractor</div>
                    <div className="text-gray-900 text-sm">
                      {row.contractor}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        {/* Pagination */}
        {/* <div className="px-4 sm:px-6 py-4 border-t border-gray-200"> */}
        {/* <div className="flex flex-col sm:flex-row items-center justify-between gap-4"> */}
        {/* Results info */}
        {/* <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              results
            </div> */}

        {/* Pagination Component */}
        {/* <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            /> */}
        {/* </div> */}
      </div>
      {/* </div> */}
    </div>
  );
};

export default AnalyticsDashboard;
