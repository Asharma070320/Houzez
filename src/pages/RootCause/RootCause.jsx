import React from "react";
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
import useRootCause from "../../hooks/useRootCause";
import RootCauseAddEditModal from "../../modals/RootCauseModal/RootCauseAddEditModal";
import RootCauseVideoModal from "../../modals/RootCauseModal/RootCauseVideoModal";
import Pagination from "../../Components/Pagination";

const RootCause = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingRootCause,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    showVideoModal,
    videoPreviewUrl,
    activities,

    // Computed values
    filteredRootCauses,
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
  } = useRootCause();

  console.log({totalCount,totalPages});
  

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
    if (typeof activityData === "object" && activityData?.activityName) {
      return activityData.activityName;
    }

    const activityId =
      typeof activityData === "object" ? activityData?._id : activityData;
    const activity = activities?.find((act) => act._id === activityId);
    return activity?.activityName || "No activity";
  };

  const getChecklistName = (checklist) => {
    if (typeof checklist === "object" && checklist?.name) {
      return checklist.categoryName;
    }

    const checklistId =
      typeof checklist === "object" ? checklist._id : checklist;
    // const foundChecklist = checklists?.find((c) => c._id === checklistId);
    return foundChecklist?.name || "Unknown Checklist";
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading root causes...</p>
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

  console.log(activities, "Roott");

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Root Cause Analysis ({totalCount})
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                Active ({activeCount})
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Inactive ({inactiveCount})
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
                  {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Checklists
                  </th> */}
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRootCauses.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No root causes found
                    </td>
                  </tr>
                ) : (
                  filteredRootCauses.map((rootCause) => (
                    <tr
                      key={rootCause._id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 text-gray-900">
                        {rootCause.title}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {getActivityName(rootCause.activityId)}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {rootCause.videoLink ? (
                          <a
                            href={rootCause.videoLink}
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
                        {rootCause.pdfFile ? (
                          <a
                            href={rootCause.pdfFile}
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
                      {/* <td className="py-4 px-4 text-gray-600">
                        {rootCause.checklistId.length > 0 ? (
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {rootCause.checklistId.map(
                              (checklistItem, index) => (
                                <span
                                  key={`${rootCause._id}-checklist-${index}`}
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
                      </td> */}
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            rootCause.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {rootCause.status === "active"
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(rootCause)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(rootCause._id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleActive(rootCause._id)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              rootCause.status === "active"
                                ? "bg-green-500"
                                : "bg-gray-300"
                            }`}
                            title={
                              rootCause.status === "active"
                                ? "Deactivate"
                                : "Activate"
                            }
                          >
                            <span
                              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                rootCause.status === "active"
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
            {filteredRootCauses.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No root causes found
              </div>
            ) : (
              filteredRootCauses.map((rootCause) => (
                <div
                  key={rootCause._id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {rootCause.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Activity: {getActivityName(rootCause.activityId)}
                      </p>
                      <div className="mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            rootCause.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {rootCause.status === "active"
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(rootCause)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(rootCause._id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActive(rootCause._id)}
                        className={`p-1 ${
                          rootCause.status === "active"
                            ? "text-green-500 hover:text-green-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {rootCause.status === "active" ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Video:</p>
                      {rootCause.videoLink ? (
                        <button
                          onClick={() => openVideoPreview(rootCause.videoLink)}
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
                      {rootCause.pdfFile ? (
                        <a
                          href={rootCause.pdfFile}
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
                      {/* <div className="flex flex-wrap gap-1 mt-1">
                        {rootCause.checklistId.map((checklistItem) => (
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
                      </div> */}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        {/* {totalPages > 1 && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Showing{" "}
                {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
                {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
                {totalCount} entries
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {getPageNumbers().map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 text-sm font-medium rounded-md ${
                      currentPage === page
                        ? "bg-red-500 text-white"
                        : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )} */}
        <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Results info */}
            <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1)} to{" "}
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
      <RootCauseAddEditModal
        isOpen={isModalOpen}
        onClose={closeModal}
        isEditing={!!editingRootCause}
        modalData={modalData}
        activities={activities || []}
        loading={loading}
        updateModalData={updateModalData}
        handleSave={handleSave}
        handlePdfUpload={handlePdfUpload}
        handleVideoUpload={handleVideoUpload}
        openVideoPreview={openVideoPreview}
      />

      <RootCauseVideoModal
        isOpen={showVideoModal}
        onClose={closeVideoModal}
        videoUrl={videoPreviewUrl}
      />
    </div>
  );
};

export default RootCause;
