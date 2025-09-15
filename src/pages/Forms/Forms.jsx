import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  FileText,
  Tag,
  Layers,
  Bolt,
} from "lucide-react";
import { ROUTES } from "../../constants/routes";
import { useNavigate } from "react-router";
import useChecklists from "../../hooks/useChecklist";
import Pagination from "../../Components/Pagination";

const Checklists = () => {
  const {
    // State
    activeTab,
    searchTerm,
    searchLoading,
    isModalOpen,
    editingChecklist,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    loadingCategories,
    // Computed values
    filteredChecklists,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    categories,
    subCategories,

    selectedCategory,
    SetSelectedCategory,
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
    data, // Add this
    checklists,
  } = useChecklists();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [checklistToDelete, setChecklistToDelete] = useState(null);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm); //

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

  // Delete modal handlers
  const openDeleteModal = (checklist) => {
    setChecklistToDelete(checklist);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setChecklistToDelete(null);
  };

  const confirmDelete = () => {
    if (checklistToDelete) {
      handleDelete(checklistToDelete.id);
      closeDeleteModal();
    }
  };

  console.log("Debug data:", {
    loading,
    error,
    rawData: data,
    transformedChecklists: checklists, // or data.checklists
    filteredChecklists,
  });
  const navigate = useNavigate();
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

  // Get QMS Type badge color
  const getQmsTypeBadge = (qmsType) => {
    const colors = {
      socm: "bg-blue-100 text-blue-800",
      ncr: "bg-red-100 text-red-800",
      audit: "bg-green-100 text-green-800",
      default: "bg-gray-100 text-gray-800",
    };
    return colors[qmsType?.toLowerCase()] || colors.default;
  };

  if (loading && !filteredChecklists.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading checklists...</p>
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
      <div className="bg-gray-50 min-h-screen p-4 flex items-center justify-center">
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
  console.log("filteredChecklistsssss", { totalPages });

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <div className="bg-white rounded-lg shadow-sm mx-auto w-full">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Checklists ({totalCount})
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
            <div className="relative w-full sm:w-auto sm:flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by Name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>

            {/* Desktop User Info and Add Button */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md transition-colors flex items-center gap-1 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add New</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Buttons and Items Per Page */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex overflow-x-auto pb-2 sm:pb-0">
              <button
                onClick={() => setActiveTab("Active")}
                className={`px-4 py-2 text-sm font-medium rounded-l-md border ${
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
                className={`px-4 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Inactive
                {/* ({inactiveCount}) */}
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
        <div className="hidden md:block p-4 sm:p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 whitespace-nowrap">
                    Checklist Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 whitespace-nowrap">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 whitespace-nowrap">
                    Subcategory
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 whitespace-nowrap">
                    Created Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredChecklists.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No checklists found
                    </td>
                  </tr>
                ) : (
                  filteredChecklists.map((checklist) => (
                    <tr
                      key={checklist.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900 truncate max-w-xs">
                            {checklist.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Tag className="w-3 h-3 text-gray-400" />
                          <span className="truncate max-w-xs">
                            {checklist.categoryName}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Layers className="w-3 h-3 text-gray-400" />
                          <span className="truncate max-w-xs">
                            {checklist.subcategoryName}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-gray-600 whitespace-nowrap">
                        {new Date(checklist.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              navigate(
                                `${ROUTES.PRIVATE.MANAGE_CHECKLIST}/${checklist.id}`,
                                {
                                  state: { checklistData1: checklist }, // Pass the checklist data
                                }
                              )
                            }
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => openEditModal(checklist, true)}
                            className="text-orange-500 hover:text-orange-700 p-1"
                          >
                            <Bolt className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(checklist)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(checklist.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                checklist.isActive
                                  ? "bg-green-500 focus:ring-green-500"
                                  : "bg-gray-300 focus:ring-gray-500"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  checklist.isActive
                                    ? "translate-x-5"
                                    : "translate-x-1"
                                }`}
                              />
                            </button>
                          </div>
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
        <div className="md:hidden p-4">
          <div className="space-y-3">
            {filteredChecklists.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No checklists found
              </div>
            ) : (
              filteredChecklists.map((checklist) => (
                <div
                  key={checklist.id}
                  className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="p-1.5 bg-white rounded-lg border">
                        <FileText className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-900 text-sm truncate">
                          {checklist.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-1 flex-wrap">
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-xs font-medium uppercase ${getQmsTypeBadge(
                              checklist.qmsType
                            )}`}
                          >
                            {checklist.qmsType}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${
                              checklist.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {checklist.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          navigate(
                            `${ROUTES.PRIVATE.MANAGE_CHECKLIST}/${checklist.id}`
                          )
                        }
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openEditModal(checklist, true)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Bolt className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(checklist)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div className="text-center p-1.5 bg-white rounded border">
                      <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
                        <Tag className="w-3 h-3" />
                        Category
                      </div>
                      <div className="text-xs font-medium text-gray-900 truncate">
                        {checklist.categoryName}
                      </div>
                    </div>
                    <div className="text-center p-1.5 bg-white rounded border">
                      <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
                        <Layers className="w-3 h-3" />
                        Subcategory
                      </div>
                      <div className="text-xs font-medium text-gray-900 truncate">
                        {checklist.subcategoryName}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <span>Items:</span>
                      <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full text-xs font-medium">
                        {checklist.itemsCount}
                      </span>
                    </div>
                    <div className="text-xs">
                      {new Date(checklist.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => toggleActive(checklist.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          checklist.isActive ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            checklist.isActive
                              ? "translate-x-5"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between py-3 px-4 sm:py-4 sm:px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg font-medium text-red-400">
                {modalData.editCategoriesOnly
                  ? "Edit Categories"
                  : editingChecklist
                  ? "Edit Checklist"
                  : "Add New Checklist"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="px-4 sm:px-6 py-4 flex-1 overflow-y-auto">
              <div className="space-y-3">
                {/* Auto-generated ID */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Checklist ID
                  </label>
                  <div className="px-3 py-1.5 bg-gray-100 rounded-md text-sm text-gray-700">
                    {editingChecklist
                      ? editingChecklist.id
                      : "Will be generated"}
                  </div>
                </div>

                {/* Name Input */}
                {!modalData.editCategoriesOnly && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Checklist Name
                    </label>
                    <input
                      type="text"
                      value={modalData.name}
                      onChange={(e) => updateModalData("name", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                      placeholder="Enter checklist name"
                    />
                  </div>
                )}

                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={modalData.category || ""}
                    onChange={(e) => {
                      updateModalData("category", e.target.value || null);
                    }}
                    className="min-w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                    disabled={loadingCategories}
                    required={!modalData.editCategoriesOnly}
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subcategory Selector */}
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subcategory
                  </label>
                  <select
                    value={modalData.subcategory || ""}
                    onChange={(e) =>
                      updateModalData("subcategory", e.target.value || null)
                    }
                    disabled={!modalData.category || loadingCategories}
                    className="min-w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm disabled:bg-gray-100"
                  >
                    <option value="">Select Subcategory</option>
                    {subCategories.map((subcategory) => (
                      <option key={subcategory._id} value={subcategory._id}>
                        {subcategory.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Footer with Next Button */}
            <div className="px-4 sm:px-6 py-3 border-t border-gray-200 flex-shrink-0 flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (modalData.editCategoriesOnly) {
                    handleSave();
                  } else {
                    if (!modalData.name.trim()) {
                      toast.error("Please enter a checklist name");
                      return;
                    }
                    navigate(ROUTES.PRIVATE.MANAGE_CHECKLIST, {
                      state: {
                        checklistData1: modalData,
                      },
                    });
                  }
                }}
                disabled={
                  loading ||
                  (!modalData.editCategoriesOnly && !modalData.name.trim())
                }
                className="px-3 py-1.5 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Saving..."
                  : modalData.editCategoriesOnly
                  ? "Submit"
                  : "Next"}
              </button>
            </div>
          </div>
        </div>
      )}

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
                      "{checklistToDelete?.name}"
                    </span>
                    {/* ? This action cannot be undone. */}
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

export default Checklists;
