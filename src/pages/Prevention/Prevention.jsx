import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Video,
  Paperclip,
} from "lucide-react";
import usePrevention from "../../hooks/usePrevention";
import PreventionAddEditModal from "../../modals/PreventionModal/PreventionAddEditModal";
import PreventionVideoModal from "../../modals/PreventionModal/PreventionVideoModal";
import Pagination from "../../Components/Pagination";

const Prevention = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingPrevention,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    showVideoModal,
    videoPreviewUrl,
    activities,
    checklists,

    // Computed values
    filteredPreventions,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    closeVideoModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,
    handlePdfUpload,
    handleVideoUpload,
    openVideoPreview,
    searchLoading,
  } = usePrevention();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [preventionToDelete, setPreventionToDelete] = useState(null);

  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm); //

  // Delete modal handlers
  const openDeleteModal = (prevention) => {
    setPreventionToDelete(prevention);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setPreventionToDelete(null);
  };

  const confirmDelete = () => {
    if (preventionToDelete) {
      handleDelete(preventionToDelete._id);
      closeDeleteModal();
    }
  };

  //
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
  //

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const getActivityName = (activityData) => {
    // If it's already an object with activityName, return it directly
    if (typeof activityData === "object" && activityData?.activityName) {
      return activityData.activityName;
    }

    // If it's an object with _id, extract the _id and search in activities array
    const activityId =
      typeof activityData === "object" ? activityData?._id : activityData;

    // Find the activity by ID in the activities array
    const activity = activities?.find((act) => act._id === activityId);
    return activity?.activityName || "No activity";
  };

  const getChecklistName = (checklist) => {
    // If it's already an object with a name property, return the name

    if (typeof checklist === "object" && checklist?.name) {
      return checklist.categoryName;
    }

    // If it's an object with _id, extract the _id and find the checklist
    const checklistId =
      typeof checklist === "object" ? checklist._id : checklist;

    // Find the checklist by ID
    const foundChecklist = checklists?.find((c) => c._id === checklistId);

    if (foundChecklist) {
      return foundChecklist.name;
    }

    return "Unknown Checklist";
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading preventive actions...</p>
        </div>
      </div>
    );
  }

  ///
  {
    searchLoading && <p className="text-sm text-gray-500">Searching...</p>;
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
                Preventive Action ({totalCount})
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
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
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

        {/* Filters and Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex">
              <button
                onClick={() => setActiveTab("Active")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
                  activeTab === "Active"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Active
                {/* ({activeCount}) */}
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Inactive
                {/* ({inactiveCount}) */}
              </button>
            </div>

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
                    Title
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Video
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    PDF
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Checklists
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPreventions.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No preventive actions found
                    </td>
                  </tr>
                ) : (
                  filteredPreventions.map((prevention) => (
                    <tr
                      key={prevention._id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 text-gray-900">
                        {prevention.title}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {getActivityName(prevention.activityId)}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {prevention.videoLink ? (
                          <a
                            href={prevention.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                          >
                            <Video className="w-4 h-4" />
                            <span>View</span>
                          </a>
                        ) : (
                          "No video"
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {prevention.pdfFile ? (
                          <a
                            href={`${import.meta.env.VITE_ENDPOINT}/${
                              import.meta.env.VITE_BUCKET_NAME
                            }/${prevention.pdfFile}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                          >
                            <Paperclip className="w-4 h-4" />
                            <span>View</span>
                          </a>
                        ) : (
                          "No PDF"
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {prevention.checklistId.length > 0 ? (
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {prevention.checklistId.map(
                              (checklistItem, index) => (
                                <span
                                  key={`${prevention._id}-checklist-${index}`}
                                  className="bg-gray-100 px-2 py-1 rounded-full text-xs"
                                >
                                  {typeof checklistItem === "object"
                                    ? checklistItem.name
                                    : getChecklistName(checklistItem)}
                                </span>
                              )
                            )}
                          </div>
                        ) : (
                          "No checklist"
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            prevention.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {prevention.status === "active"
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(prevention)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(prevention)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleActive(prevention._id)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              prevention.status === "active"
                                ? "bg-green-500"
                                : "bg-gray-300"
                            }`}
                            title={
                              prevention.status === "active"
                                ? "Deactivate"
                                : "Activate"
                            }
                          >
                            <span
                              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                prevention.status === "active"
                                  ? "translate-x-5"
                                  : "translate-x-1"
                              }`}
                            />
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
            {filteredPreventions.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No preventive actions found
              </div>
            ) : (
              filteredPreventions.map((prevention) => (
                <div
                  key={prevention._id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {prevention.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Activity: {getActivityName(prevention.activityId)}
                      </p>
                      <div className="mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            prevention.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {prevention.status === "active"
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(prevention)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(prevention)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(prevention._id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          prevention.status === "active"
                            ? "bg-green-500"
                            : "bg-gray-300"
                        }`}
                        title={
                          prevention.status === "active"
                            ? "Deactivate"
                            : "Activate"
                        }
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            prevention.status === "active"
                              ? "translate-x-5"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Video:</p>
                      {prevention.videoLink ? (
                        <button
                          onClick={() => openVideoPreview(prevention.videoLink)}
                          className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Video className="w-4 h-4" />
                          <span>View</span>
                        </button>
                      ) : (
                        <p>No video</p>
                      )}
                    </div>
                    <div>
                      <p className="text-gray-600">PDF:</p>
                      {prevention.pdfFile ? (
                        <a
                          href={`${import.meta.env.VITE_ENDPOINT}/${
                            import.meta.env.VITE_BUCKET_NAME
                          }/${prevention.pdfFile}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Paperclip className="w-4 h-4" />
                          <span>View</span>
                        </a>
                      ) : (
                        <p>No PDF</p>
                      )}
                    </div>
                    <div>
                      <p className="text-gray-600">Checklists:</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {prevention.checklistId.map((checklistItem) => (
                          <span
                            key={
                              typeof checklistItem === "object"
                                ? checklistItem._id
                                : checklistItem
                            }
                            className="bg-gray-100 px-2 py-1 rounded-full text-xs"
                          >
                            {typeof checklistItem === "object"
                              ? checklistItem.name
                              : getChecklistName(checklistItem)}
                          </span>
                        ))}
                      </div>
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

      {/* Modals */}
      <PreventionAddEditModal
        isOpen={isModalOpen}
        onClose={closeModal}
        isEditing={!!editingPrevention}
        modalData={modalData}
        activities={activities || []}
        checklists={checklists || []}
        loading={loading}
        updateModalData={updateModalData}
        handleSave={handleSave}
        handlePdfUpload={handlePdfUpload}
        handleVideoUpload={handleVideoUpload}
        openVideoPreview={openVideoPreview}
      />

      <PreventionVideoModal
        isOpen={showVideoModal}
        onClose={closeVideoModal}
        videoUrl={videoPreviewUrl}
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
                      "{preventionToDelete?.title}"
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

export default Prevention;
