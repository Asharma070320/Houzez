import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Eye,
  Calendar,
  BookOpen,
  FileText,
  User,
  Building,
  CheckCircle,
  Clock,
  Target,
  Lightbulb,
  ArrowLeft,
} from "lucide-react";
import useLearning from "./useLearning";
import LearningDetail from "./LearningDetail";
import { useLocation, useParams, useNavigate } from "react-router";
import Pagination from "../../Pagination";

const Learning = () => {
  const location = useLocation();
  const { projectId } = useParams();
  console.log({ projectId });

  const {
    // State
    searchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    selectedLearning,
    showDetails,

    // Computed values
    filteredLearnings,
    totalCount,
    totalPages,
    impactOptions,

    // State setters
    setSearchTerm,
    setSelectedImpact,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewLearning,
    handleBackToList,

    // Utility functions
    formatDate,
    getImpactColor,
  } = useLearning(projectId);

   const navigate = useNavigate();

  console.log({ filteredLearnings });

  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const debounce = useCallback((func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }, []);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Search change handler
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync search terms
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Learnings...</p>
        </div>
      </div>
    );
  }

  {
    searchLoading && <p className="text-sm text-gray-500 mt-1">Searching...</p>;
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (showDetails && selectedLearning) {
    return (
      <LearningDetail
        learningData={selectedLearning}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full sm:w-auto">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/qms')}
                  className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                 <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Learning Reports ({totalCount})
              </h1>
              </div>

            
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by activity, description, project..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
              {/* Impact Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Impact:
                </span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {impactOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* Items per page selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span className="text-sm text-gray-600">per page</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Project
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Work Stages
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Learning Sources
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Impact
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Created Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredLearnings.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No Learnings found
                    </td>
                  </tr>
                ) : (
                  filteredLearnings.map((learning) => (
                    <tr
                      key={learning.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="text-gray-900 font-medium">
                          {learning.activity?.activityName || "N/A"}
                        </div>
                        {/* <div className="text-sm text-gray-500">
                          {learning.activity?.category || ""}
                        </div> */}
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          <div className="font-medium">
                            {learning.project?.name || "N/A"}
                          </div>
                          <div className="text-gray-500 text-xs">
                            {learning.project?.locationCode || ""}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm max-w-xs truncate">
                          {learning.description || "No description"}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {learning.activeWorkStages?.map((stage, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {stage}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {learning.activeSources?.map((source, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                            >
                              {source}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(
                            learning.impact
                          )}`}
                        >
                          {learning.impact}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {formatDate(learning.createdAt)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleViewLearning(learning.id, learning)
                            }
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden p-4 sm:p-6">
          <div className="space-y-4">
            {filteredLearnings.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No Learnings found
              </div>
            ) : (
              filteredLearnings.map((learning) => (
                <div
                  key={learning.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {learning.activity?.activityName || "N/A"}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {learning.project?.name || "N/A"}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(
                            learning.impact
                          )}`}
                        >
                          {learning.impact}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          handleViewLearning(learning.id, learning)
                        }
                        className="text-blue-500 hover:text-blue-700 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Description:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {learning.description || "No description"}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Work Stages:
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1">
                          {learning.activeWorkStages?.map((stage, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {stage}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Sources:
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1">
                          {learning.activeSources?.map((source, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                            >
                              {source}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Created:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {formatDate(learning.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Results info */}
            <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              results
            </div>
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;
