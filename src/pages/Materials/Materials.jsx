import React from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
// import useMaterials from "../../hooks/useMaterials";
import useMaterials from "../../hooks/useMaterials";

const Materials = () => {
  const {
    // State
    searchTerm,
    selectedCategory,
    selectedSubCategory,
    isModalOpen,
    editingMaterial,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredMaterials,
    totalCount,
    totalPages,
    categoriesOptions,
    subCategoriesOptions,
    checklistsOptions,
    availableSubCategories,

    // State setters
    setSearchTerm,
    setSelectedCategory,
    setSelectedSubCategory,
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
  } = useMaterials();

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
          <p className="mt-4 text-gray-600">Loading materials...</p>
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
                Manage Materials ({totalCount})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <span className="text-sm text-gray-600"> </span>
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
              <span className="text-sm text-gray-600"> </span>
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Category:
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">All Categories</option>
                  {categoriesOptions.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subcategory Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Subcategory:
                </span>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  disabled={!selectedCategory}
                >
                  <option value="">All Subcategories</option>
                  {subCategoriesOptions
                    .filter((subCat) =>
                      selectedCategory
                        ? subCat.categoryId === selectedCategory
                        : true
                    )
                    .map((subCategory) => (
                      <option key={subCategory.id} value={subCategory.id}>
                        {subCategory.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-4">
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
                    Material Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Subcategory
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Checklist
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMaterials.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-gray-500">
                      No materials found
                    </td>
                  </tr>
                ) : (
                  filteredMaterials.map((material) => (
                    <tr
                      key={material.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 text-gray-900 font-medium">
                        {material.name}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {material.categoryName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {material.subcategoryName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {material.checklistName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        <div className="max-w-xs truncate">
                          {material.description || "No description"}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(material)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(material.id)}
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
            {filteredMaterials.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No materials found
              </div>
            ) : (
              filteredMaterials.map((material) => (
                <div
                  key={material.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {material.name}
                    </h3>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => openEditModal(material)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(material.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-600 w-24">
                        Category:
                      </span>
                      <span className="text-gray-900">
                        {material.categoryName}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium text-gray-600 w-24">
                        Subcategory:
                      </span>
                      <span className="text-gray-900">
                        {material.subcategoryName}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium text-gray-600 w-24">
                        Checklist:
                      </span>
                      <span className="text-gray-900">
                        {material.checklistName}
                      </span>
                    </div>
                    {material.description && (
                      <div className="flex items-start">
                        <span className="font-medium text-gray-600 w-24">
                          Description:
                        </span>
                        <span className="text-gray-900 flex-1">
                          {material.description}
                        </span>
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
              {/* Results info */}
              <div className="text-sm text-gray-600">
                Showing{" "}
                {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
                {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
                {totalCount} results
              </div>

              {/* Pagination controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  First
                </button>
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Page numbers */}
                <div className="flex items-center gap-1">
                  {getPageNumbers().map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-1 text-sm rounded-md ${
                        currentPage === pageNum
                          ? "bg-red-500 text-white"
                          : "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Last
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal - Updated to match SubCategories style */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingMaterial ? "Edit Material" : "Add New Material"}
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
              <div className="space-y-4">
                {/* Category Selection */}
                <div>
                  <select
                    value={modalData.categoryId}
                    onChange={(e) =>
                      updateModalData("categoryId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  >
                    <option value="">Select Category</option>
                    {categoriesOptions.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subcategory Selection */}
                <div>
                  <select
                    value={modalData.subcategoryId}
                    onChange={(e) =>
                      updateModalData("subcategoryId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    disabled={!modalData.categoryId}
                  >
                    <option value="">Select Subcategory</option>
                    {availableSubCategories.map((subCategory) => (
                      <option key={subCategory.id} value={subCategory.id}>
                        {subCategory.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Material Name */}
                <div>
                  <input
                    type="text"
                    value={modalData.name}
                    onChange={(e) => updateModalData("name", e.target.value)}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    placeholder="Material Name"
                  />
                </div>

                {/* Checklist Selection */}
                <div>
                  <select
                    value={modalData.checklistId}
                    onChange={(e) =>
                      updateModalData("checklistId", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  >
                    <option value="">Select Checklist</option>
                    {checklistsOptions.map((checklist) => (
                      <option key={checklist.id} value={checklist.id}>
                        {checklist.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <textarea
                    value={modalData.description}
                    onChange={(e) =>
                      updateModalData("description", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base"
                    rows="4"
                    placeholder="Description"
                  />
                </div>
              </div>
            </div>

            {/* Footer with Save Button */}
            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={
                  loading ||
                  !modalData.name.trim() ||
                  !modalData.categoryId ||
                  !modalData.subcategoryId ||
                  !modalData.checklistId
                }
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

export default Materials;
