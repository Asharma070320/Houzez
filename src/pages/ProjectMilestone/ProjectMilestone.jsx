import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Calendar,
  User,
  MapPin,
} from "lucide-react";
import useMilestone from "../../hooks/useProjectMilestone";
import MilestoneAddEditModal from "../../modals/ProjectMilestoneModal/MilestoneAddEditModal";
import Pagination from "../../Components/Pagination";

const ProjectMilestone = () => {
  const {
    // State
    searchTerm,
    isModalOpen,
    editingMilestone,
    modalData,
    loading,
    searchLoading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredMilestones,
    totalCount,
    totalPages,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,

    // Modal data handlers
    updateModalData,
    handleProjectChange,
    handleLocationChange,

    // Dropdown data
    projects,
    locations,
    subLocations,
    activities,
    contractors,
  } = useMilestone();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [milestoneToDelete, setMilestoneToDelete] = useState(null);

  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Delete modal handlers
  const openDeleteModal = (milestone) => {
    setMilestoneToDelete(milestone);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setMilestoneToDelete(null);
  };

  const confirmDelete = () => {
    if (milestoneToDelete) {
      handleDelete(milestoneToDelete._id);
      closeDeleteModal();
    }
  };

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

  // Get status badge color
  const getStatusBadge = (status) => {
    const statusColors = {
      planned: "bg-blue-100 text-blue-800",
      "in-progress": "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
      delayed: "bg-red-100 text-red-800",
      "on-hold": "bg-gray-100 text-gray-800",
    };
    return statusColors[status] || "bg-gray-100 text-gray-800";
  };

  // Get status label
  const getStatusLabel = (status) => {
    const statusLabels = {
      planned: "Planned",
      "in-progress": "In Progress",
      completed: "Completed",
      delayed: "Delayed",
      "on-hold": "On Hold",
    };
    return statusLabels[status] || status;
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading milestones...</p>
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
            onClick={() => window.location.reload()}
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
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Project Milestones ({totalCount})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  onClick={openAddModal}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by milestone name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {searchLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Items per page selector */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4">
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

        {/* Desktop Table View */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Milestone
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Contractor
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Timeline
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Progress
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMilestones.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No milestones found
                    </td>
                  </tr>
                ) : (
                  filteredMilestones.map((milestone) => (
                    <tr
                      key={milestone._id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="font-medium text-gray-900">
                          {milestone.milestone}
                        </div>
                        <div className="text-sm text-gray-500 max-w-xs truncate">
                          {milestone.remark}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {milestone.activityName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {milestone.contractorName}
                      </td>
                      <td className="py-4 px-4 text-sm">
                        <div className="text-gray-900">
                          Start:{" "}
                          {new Date(milestone.startDate).toLocaleDateString()}
                        </div>
                        <div className="text-gray-600">
                          Target:{" "}
                          {new Date(milestone.targetDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                            milestone.milestoneStatus
                          )}`}
                        >
                          {getStatusLabel(milestone.milestoneStatus)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${milestone.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 min-w-[3rem]">
                            {milestone.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(milestone)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(milestone)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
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
            {filteredMilestones.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No milestones found
              </div>
            ) : (
              filteredMilestones.map((milestone) => (
                <div
                  key={milestone._id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {milestone.milestone}
                      </h3>
                      <div className="mt-1 space-y-1">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <User className="w-3 h-3" />
                          <span>{milestone.activityName}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3" />
                          <span>{milestone.contractorName}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(milestone.startDate).toLocaleDateString()}{" "}
                            -{" "}
                            {new Date(
                              milestone.targetDate
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      <button
                        onClick={() => openEditModal(milestone)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(milestone)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                          milestone.milestoneStatus
                        )}`}
                      >
                        {getStatusLabel(milestone.milestoneStatus)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-1 max-w-[120px]">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${milestone.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 min-w-[2rem]">
                        {milestone.progress}%
                      </span>
                    </div>
                  </div>

                  {milestone.remark && (
                    <div className="mt-2 text-sm text-gray-600">
                      <p className="text-xs text-gray-500 mb-1">Remark:</p>
                      <p>{milestone.remark}</p>
                    </div>
                  )}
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

      {/* Modals */}
      <MilestoneAddEditModal
        isOpen={isModalOpen}
        onClose={closeModal}
        isEditing={!!editingMilestone}
        modalData={modalData}
        loading={loading}
        updateModalData={updateModalData}
        handleSave={handleSave}
        handleProjectChange={handleProjectChange}
        handleLocationChange={handleLocationChange}
        projects={projects}
        locations={locations}
        subLocations={subLocations}
        activities={activities}
        contractors={contractors}
      />

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-2xl">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm Delete
              </h3>
            </div>

            {/* Content */}
            <div className="px-6 py-4">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <Trash2 className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-gray-900">
                      "{milestoneToDelete?.milestone}"
                    </span>
                    ?
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                No, Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectMilestone;
