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
} from "lucide-react";
import useDefect from "../../hooks/useDefects";
import useActivities from "../../hooks/useActivities";

const Defect = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingDefect,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    activity,
    preventiveAction,
    rootCause,
    // Computed values
    filteredCategories,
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

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,
    handleImageUpload,
    handleIssueTypeChange,

    // Context functions
    retryFetch,
  } = useDefect();
  const { allActivities } = useActivities();
  console.log("rootCause", rootCause);

  console.log({ activity });

  // Pagination helpers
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

  if (loading && filteredCategories.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading defects...</p>
        </div>
      </div>
    );
  }

  if (error && filteredCategories.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={retryFetch}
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
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Defects ({totalCount})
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

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by Name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent w-full text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Desktop User Info and Add Button */}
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

        {/* Tab Buttons and Items Per Page */}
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

            {/* Items per page selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Select Activity</option>
                {activity?.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.activityName}
                  </option>
                ))}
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
                    Image
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Defect
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Video Link
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Issue Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Severity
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
                {filteredCategories.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No defects found
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((defect) => (
                    <tr
                      key={defect.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <img
                          src={defect.image}
                          alt={defect.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-gray-900">{defect.name}</td>
                      <td className="py-4 px-4 text-gray-600">
                        {defect.videoLink ? (
                          <a
                            href={defect.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-700 truncate flex  max-w-[150px] items-center gap-1"
                          >
                            <Video className="w-4 h-4" />
                            <span>View</span>
                          </a>
                        ) : (
                          "No Video"
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {defect.activityId || "N/A"}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                          {defect.issueType || "N/A"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            defect.severity === "Critical"
                              ? "bg-red-100 text-red-800"
                              : defect.severity === "Major"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {defect.severity}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            defect.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {defect.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(defect)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(defect.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleActive(defect)}
                            className={`${
                              defect.isActive
                                ? "text-green-500 hover:text-green-700"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                            title={defect.isActive ? "Deactivate" : "Activate"}
                          >
                            {defect.isActive ? (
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
            {filteredCategories.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No defects found
              </div>
            ) : (
              filteredCategories.map((defect) => (
                <div
                  key={defect.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={defect.image}
                        alt={defect.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {defect.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              defect.severity === "Critical"
                                ? "bg-red-100 text-red-800"
                                : defect.severity === "Major"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {defect.severity}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              defect.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {defect.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(defect)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(defect.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActive(defect)}
                        className={`p-1 ${
                          defect.isActive
                            ? "text-green-500 hover:text-green-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {defect.isActive ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Issue Type:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {defect.issueType || "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Activity:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {defect.activityId || "N/A"}
                      </span>
                    </div>
                    {defect.videoLink && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Video:</span>
                        <a
                          href={defect.videoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-red-500 hover:text-red-700"
                        >
                          Watch Video
                        </a>
                      </div>
                    )}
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
              {/* Pagination Info */}
              <div className="text-sm text-gray-600">
                Showing{" "}
                {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
                {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
                {totalCount} entries
              </div>

              {/* Pagination Controls */}
              <div className="flex items-center gap-2">
                {/* Previous Button */}
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Page Numbers */}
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

                {/* Next Button */}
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingDefect ? "Edit Defect" : "Add New Defect"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              {/* Upload Image */}
              <div className="flex justify-center mb-6">
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
                    {modalData.imagePreview || modalData.image ? (
                      <img
                        src={modalData.imagePreview || modalData.image}
                        alt="Defect preview"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 bg-gray-300 rounded flex items-center justify-center">
                          <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-600 font-medium">
                          Upload Image
                        </span>
                      </div>
                    )}
                  </div>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <div className="space-y-4">
                {/* Activity Dropdown */}
                <div>
                  <select
                    value={modalData.activityId || ""}
                    onChange={(e) =>
                      updateModalData("activityId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base appearance-none"
                  >
                    <option value="" disabled>
                      Select activity
                    </option>
                    {activity?.map((item) => (
                      <option key={item._id} value={item._id}>
                        {item.activityName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Defect Name Input */}
                <div>
                  <input
                    type="text"
                    value={modalData.name}
                    onChange={(e) => updateModalData("name", e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                    placeholder="Defect Name"
                    required
                  />
                </div>

                {/* Video Link Input */}
                <div>
                  <input
                    type="url"
                    value={modalData.videoLink}
                    onChange={(e) =>
                      updateModalData("videoLink", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                    placeholder="Video Link (To be pasted here)- to educate about defect"
                    pattern="https?://.*"
                  />
                </div>

                {/* Type (Issue Type) */}
                <div className="border border-gray-300 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    TYPE <span className="text-gray-500">(ISSUE TYPE)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {[
                      "Workmanship",
                      "Material",
                      "Design Deviation",
                      "Method/Process",
                    ].map((type) => (
                      <label key={type} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={
                            Array.isArray(modalData.issueType)
                              ? modalData.issueType.includes(type)
                              : modalData.issueType === type
                          }
                          onChange={(e) =>
                            handleIssueTypeChange(type, e.target.checked)
                          }
                          className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                        />
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Nature of Issue */}
                <div className="border border-gray-300 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    NATURE OF ISSUE
                  </label>
                  <div className="flex gap-4 text-sm">
                    {["Minor", "Major", "Critical"].map((severity) => (
                      <label key={severity} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="severity"
                          value={severity}
                          checked={modalData.severity === severity}
                          onChange={(e) =>
                            updateModalData("severity", e.target.value)
                          }
                          className="h-4 w-4 text-red-600 focus:ring-red-500"
                        />
                        <span>{severity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Root Cause Section */}
                <div className="bg-red-50 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    Root Cause
                  </label>

                  {/* Dropdown for Root Cause */}
                  <div className="mb-3">
                    <select
                      value={modalData.rootCauseId || ""}
                      onChange={(e) =>
                        updateModalData("rootCauseId", e.target.value)
                      }
                      className="w-full px-4 py-3 border rounded-md text-sm"
                    >
                      <option value="" disabled>
                        Select from the existing list of Root Cause
                      </option>
                      {rootCause?.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Root Cause Item */}
                  {modalData.rootCauseId && (
                    <div className="flex items-center gap-3 bg-white rounded-md p-3 border border-gray-200">
                      <div className="w-8 h-8 bg-orange-400 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">R</span>
                      </div>
                      <span className="text-sm text-gray-700 flex-1">
                        Root Cause-1
                      </span>
                      <button className="text-red-500 hover:text-red-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <a
                        href={rootCause.videoLink}
                        target="_blank"
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                      >
                        WATCH VIDEO
                      </a>
                    </div>
                  )}
                </div>

                {/* Preventive Action Section */}
                <div className="bg-red-50 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    Preventive Action
                  </label>

                  {/* Dropdown for Preventive Action */}
                  <div className="mb-3">
                    <select
                      value={modalData.preventiveActionId || ""}
                      onChange={(e) =>
                        updateModalData("preventiveActionId", e.target.value)
                      }
                      className="w-full px-4 py-3 border rounded-md text-sm"
                    >
                      <option value="">
                        Select from the existing list of Preventive Action
                      </option>
                      {preventiveAction?.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preventive Action Item */}
                  {modalData.preventiveActionId && (
                    <div className="flex items-center gap-3 bg-white rounded-md p-3 border border-gray-200">
                      <div className="w-8 h-8 bg-orange-400 rounded flex items-center justify-center">
                        <span className="text-white text-xs">●</span>
                      </div>
                      <span className="text-sm text-gray-700 flex-1">
                        Preventive Action
                      </span>
                      <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-red-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                      <button className="text-red-500 hover:text-red-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <a
                        href={preventiveAction.videoLink}
                        target="_blank"
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs"
                      >
                        WATCH VIDEO
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer with Save Button */}
            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={loading || !modalData.name.trim()}
                className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Defect;
