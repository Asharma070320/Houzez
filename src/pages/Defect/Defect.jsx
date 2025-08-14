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
} from "lucide-react";
import useMainCategories from "../../hooks/useDefects";

const Defect = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingCategory,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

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
  } = useMainCategories();
  console.log("Filtered categories", filteredCategories);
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

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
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
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Category ({totalCount})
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
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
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
                    Image
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Defect
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Video Link{" "}
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity{" "}
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Nature
                  </th>
                  {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th> */}
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No categories found
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((category) => (
                    <tr
                      key={category.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {category.name}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {category.totalSubCategory}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {category.totalItems}
                      </td>
                      <td className="py-4 px-4">
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: category.color }}
                        ></div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            category.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      {/* <td className="py-4 px-4 text-gray-600">
                        <div className="max-w-xs truncate">
                          {category.description || "NA"}
                        </div>
                      </td> */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(category)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(category.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleActive(category.id)}
                            className={`${
                              category.isActive
                                ? "text-green-500 hover:text-green-700"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                            title={
                              category.isActive ? "Deactivate" : "Activate"
                            }
                          >
                            {category.isActive ? (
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
                No categories found
              </div>
            ) : (
              filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {category.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: category.color }}
                          ></div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              category.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {category.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(category)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActive(category.id)}
                        className={`p-1 ${
                          category.isActive
                            ? "text-green-500 hover:text-green-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {category.isActive ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Card Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="text-center p-2 bg-white rounded border">
                      <div className="text-lg font-semibold text-gray-900">
                        {category.totalSubCategory}
                      </div>
                      <div className="text-xs text-gray-500">
                        Sub Categories
                      </div>
                    </div>
                    <div className="text-center p-2 bg-white rounded border">
                      <div className="text-lg font-semibold text-gray-900">
                        {category.totalItems}
                      </div>
                      <div className="text-xs text-gray-500">Total Items</div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="text-sm text-gray-600">
                    {category.description || "No description available"}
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
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            {/* Content */}
            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              {/* Upload Image */}
              <div className="flex justify-center mb-6">
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
                    {modalData.image &&
                    modalData.image !== "/api/placeholder/40/40" ? (
                      <img
                        src={modalData.image}
                        alt="Category preview"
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
                    value={modalData.activity || "Activity"}
                    onChange={(e) =>
                      updateModalData("activity", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base appearance-none"
                  >
                    <option value="Activity">Activity</option>
                    <option value="Activity1">Activity1</option>
                    <option value="Activity2">Activity2</option>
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
                  />
                </div>

                {/* Video Link Input */}
                <div>
                  <input
                    type="url"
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
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span>Workmanship</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span>Material</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span>Design Deviation</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span>Method/Process</span>
                    </label>
                  </div>
                </div>

                {/* Nature of Issue */}
                <div className="border border-gray-300 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    NATURE OF ISSUE
                  </label>
                  <div className="flex gap-4 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="nature"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Minor</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="nature"
                        defaultChecked
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Major</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="nature"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Critical</span>
                    </label>
                  </div>
                </div>

                {/* Root Cause Section */}
                <div className="bg-red-50 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    Root Cause
                  </label>

                  {/* Dropdown for Root Cause */}
                  <div className="mb-3">
                    <select className="w-full px-4 py-3 bg-blue-500 text-white rounded-md text-sm">
                      <option>
                        Select from the existing list of Root Cause
                      </option>
                    </select>
                  </div>

                  {/* Root Cause Item */}
                  <div className="flex items-center gap-3 bg-white rounded-md p-3 border border-gray-200">
                    <div className="w-8 h-8 bg-orange-400 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">O</span>
                    </div>
                    <span className="text-sm text-gray-700 flex-1">
                      Root Cause-1
                    </span>
                    <button className="text-blue-500 hover:text-blue-700">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        ></path>
                      </svg>
                    </button>
                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs">
                      WATCH VIDEO
                    </button>
                  </div>
                </div>

                {/* Preventive Action Section */}
                <div className="bg-red-50 rounded-md p-4">
                  <label className="font-medium text-sm text-gray-700 mb-3 block">
                    Preventive Action
                  </label>

                  {/* Dropdown for Preventive Action */}
                  <div className="mb-3">
                    <select className="w-full px-4 py-3 bg-blue-500 text-white rounded-md text-sm">
                      <option>
                        Select from the existing list of Preventive Action
                      </option>
                    </select>
                  </div>

                  {/* Preventive Action Item */}
                  <div className="flex items-center gap-3 bg-white rounded-md p-3 border border-gray-200">
                    <div className="w-8 h-8 bg-orange-400 rounded flex items-center justify-center">
                      <span className="text-white text-xs">●</span>
                    </div>
                    <span className="text-sm text-gray-700 flex-1">
                      Preventive Action
                    </span>
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-blue-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <button className="text-blue-500 hover:text-blue-700">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        ></path>
                      </svg>
                    </button>
                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs">
                      WATCH VIDEO
                    </button>
                  </div>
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
