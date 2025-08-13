import React from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Video,
  Paperclip,
  X,
} from "lucide-react";
import useRootCause from "../../hooks/useRootCause";

const RootCause = () => {
  const {
    activeTab,
    searchTerm,
    isModalOpen,
    editingRootCause,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    filteredRootCauses,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    defects,
    activities,
    videoPreview,
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    openAddModal,
    openEditModal,
    closeModal,
    handleSave,
    handleDelete,
    toggleActive,
    updateModalData,
    handlePdfUpload,
    handleVideoUpload,
    openVideoPreview,
    closeVideoPreview,
  } = useRootCause();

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

  if (loading && filteredRootCauses.length === 0) {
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

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Root Causes ({totalCount})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <span className="text-sm text-gray-600">Admin</span>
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
                placeholder="Search by Title..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-gray-600">Admin</span>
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

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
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
                    Title (Root Cause)
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Defect
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Video
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Attached PDF
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Controls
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
                      key={rootCause.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 text-gray-900 font-medium">
                        {rootCause.title}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {rootCause.defectName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {rootCause.activityName}
                      </td>
                      <td className="py-4 px-4">
                        {rootCause.videoLink ? (
                          <button
                            onClick={() =>
                              openVideoPreview(rootCause.videoLink)
                            }
                            className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                          >
                            <Video className="w-4 h-4" />
                            <span className="text-sm">View</span>
                          </button>
                        ) : (
                          <span className="text-gray-400 text-sm">
                            No video
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        {rootCause.attachedPdf ? (
                          <a
                            href={rootCause.attachedPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-500 hover:text-green-700 flex items-center gap-1"
                          >
                            <Paperclip className="w-4 h-4" />
                            <span className="text-sm">PDF</span>
                          </a>
                        ) : (
                          <span className="text-gray-400 text-sm">No PDF</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
                        {rootCause.action}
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
                            onClick={() => handleDelete(rootCause.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleActive(rootCause.id)}
                            className={`${
                              rootCause.isActive
                                ? "text-green-500 hover:text-green-700"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                            title={
                              rootCause.isActive ? "Deactivate" : "Activate"
                            }
                          >
                            {rootCause.isActive ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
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
                  key={rootCause.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base mb-1">
                        {rootCause.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">
                          Defect: {rootCause.defectName}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">
                          Activity: {rootCause.activityName}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        Action: {rootCause.action}
                      </p>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            rootCause.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {rootCause.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 ml-2">
                      <button
                        onClick={() => openEditModal(rootCause)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(rootCause.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActive(rootCause.id)}
                        className={`p-1 ${
                          rootCause.isActive
                            ? "text-green-500 hover:text-green-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {rootCause.isActive ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded border">
                    <div className="flex items-center gap-4">
                      {rootCause.videoLink ? (
                        <button
                          onClick={() => openVideoPreview(rootCause.videoLink)}
                          className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Video className="w-4 h-4" />
                          <span className="text-sm">Video</span>
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          No video
                        </span>
                      )}

                      {rootCause.attachedPdf ? (
                        <a
                          href={rootCause.attachedPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-500 hover:text-green-700 flex items-center gap-1"
                        >
                          <Paperclip className="w-4 h-4" />
                          <span className="text-sm">PDF</span>
                        </a>
                      ) : (
                        <span className="text-gray-400 text-sm flex items-center gap-1">
                          <Paperclip className="w-4 h-4" />
                          No PDF
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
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
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingRootCause ? "Edit Root Cause" : "Add New Root Cause"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={modalData.title}
                    onChange={(e) => updateModalData("title", e.target.value)}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    placeholder="Title (Root Cause)"
                  />
                </div>

                <div>
                  <select
                    value={modalData.defectId}
                    onChange={(e) =>
                      updateModalData("defectId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  >
                    <option value="">Select from Defect List</option>
                    {defects.map((defect) => (
                      <option key={defect.id} value={defect.id}>
                        {defect.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    value={modalData.activityId}
                    onChange={(e) =>
                      updateModalData("activityId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  >
                    <option value="">Select from Activity List</option>
                    {activities.map((activity) => (
                      <option key={activity.id} value={activity.id}>
                        {activity.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="video-upload" className="cursor-pointer">
                    <div className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      <span>
                        {modalData.videoLink
                          ? "Video attached"
                          : "Upload Video"}
                      </span>
                    </div>
                  </label>
                  <input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                  {modalData.videoLink && (
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => openVideoPreview(modalData.videoLink)}
                        className="text-blue-500 text-sm flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        Preview video
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="pdf-upload" className="cursor-pointer">
                    <div className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base flex items-center gap-2">
                      <Paperclip className="w-4 h-4" />
                      <span>
                        {modalData.attachedPdf ? "PDF attached" : "Attach PDF"}
                      </span>
                    </div>
                  </label>
                  <input
                    id="pdf-upload"
                    type="file"
                    accept=".pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </div>

                <div>
                  <textarea
                    value={modalData.action}
                    onChange={(e) => updateModalData("action", e.target.value)}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base resize-none"
                    placeholder="Action to take for this root cause"
                    rows={3}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateModalData("isActive", !modalData.isActive)
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      modalData.isActive ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        modalData.isActive ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={
                  loading ||
                  !modalData.title.trim() ||
                  !modalData.defectId ||
                  !modalData.activityId ||
                  !modalData.action.trim()
                }
                className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Preview Modal */}
      {videoPreview.open && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl">
            <div className="flex items-center justify-between py-3 px-6 border-b border-gray-200">
              <h3 className="text-lg font-medium">Video Preview</h3>
              <button
                onClick={closeVideoPreview}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4">
              <video
                controls
                autoPlay
                className="w-full max-h-[70vh]"
                src={videoPreview.url}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RootCause;
