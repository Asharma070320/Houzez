import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  ImageOff,
} from "lucide-react";
import useMainCategories from "../../hooks/useMainCategories";
import Pagination from "../../Components/Pagination";
import UploadToSpace from "../../utils/uploadToSpace";
import * as Yup from "yup";
const MainCategories = () => {
  const {
    // State
    activeTab,

    isModalOpen,
    editingCategory,
    modalData,
    loading,
    error,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    categoryCurrentPage,
    setCategoryCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // Computed values
    filteredCategories,
    totalCount,
    activeCount,
    inactiveCount,
    total,

    // State setters
    setActiveTab,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    imageUploading,
    uploadedImageUrl,

    // Modal data handlers
    updateModalData,
    handleImageUpload,
    fetchCategories,
    searchLoading,
    localSearchTerm,
    handleSearchChange,
  } = useMainCategories();
  console.log({ searchLoading });
  // State for form validation
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [errors, setErrors] = useState({});

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  // Check if form is valid
  const categorySchema = Yup.object().shape({
    name: Yup.string().trim().required("Name is required"),
    description: Yup.string().trim().required("Description is required"),
    isActive: Yup.boolean(),
  });
  console.log({ modalData });

  useEffect(() => {
    const validate = async () => {
      try {
        await categorySchema.validate(modalData, { abortEarly: false });
        setErrors({});
      } catch (err) {
        const newErrors = {};
        err.inner.forEach((e) => {
          newErrors[e.path] = e.message;
        });
        setErrors(newErrors);
      }
    };

    if (isModalOpen) {
      validate();
    }
  }, [modalData, isModalOpen]);

  const validateForm = async () => {
    try {
      await categorySchema.validate(modalData, { abortEarly: false });
      return { valid: true, errors: {} };
    } catch (err) {
      const errors = {};
      err.inner.forEach((e) => {
        errors[e.path] = e.message;
      });
      return { valid: false, errors };
    }
  };

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || (touchedFields[fieldName] && errors[fieldName]);
  };

  // Field validations

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Override the handleSave to include validation
  const handleSaveWithValidation = async () => {
    const allFieldsTouched = Object.keys(categorySchema.fields).reduce(
      (acc, field) => {
        acc[field] = true;
        return acc;
      },
      {}
    );
    setTouchedFields(allFieldsTouched);

    const { valid, errors } = await validateForm();
    console.log({ valid });
    console.log({ errors });

    if (!valid) {
      setErrors(errors);
      setShowAllErrors(true);
      return;
    }
    console.log("hii");

    setErrors({});
    handleSave();
    handleUploadSuccess();
    setTouchedFields({});
    setShowAllErrors(false);
  };

  // Delete modal handlers
  const openDeleteModal = (category) => {
    setCategoryToDelete(category);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCategoryToDelete(null);
  };

  const confirmDelete = () => {
    if (categoryToDelete) {
      handleDelete(categoryToDelete.id);
      closeDeleteModal();
    }
  };

  // Reset validation when modal closes
  useEffect(() => {
    if (!isModalOpen) {
      setTouchedFields({});
      setShowAllErrors(false);
    }
  }, [isModalOpen]);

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
  {
    searchLoading && <p className="text-sm text-gray-500">Searching...</p>;
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={fetchCategories}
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
                Manage Category ({total})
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
                value={localSearchTerm}
                onChange={handleSearchChange}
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
                    Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Color
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th> */}
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Total Sub-Categories
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Total Activities
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-gray-500">
                      No categories found
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((category) => (
                    <tr
                      key={category.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      {console.log({ category }, "cat for image check")}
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
                      <td className="py-4 px-4 text-gray-900">
                        {category.totalSubCategories || "0"}
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {category.totalActivities || "0"}
                      </td>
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
                            onClick={() => openDeleteModal(category)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(category.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                category.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  category.isActive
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
                  <div className="flex items-start  w-full  mb-3">
                    <div className="flex items-center justify-between w-full gap-3">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      {category.name}
                      <div>
                        {/* <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {category.description}
                        </h3> */}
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
                        onClick={() => openDeleteModal(category)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleActive(category.id)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            category.isActive ? "bg-green-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              category.isActive
                                ? "translate-x-5"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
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
                  {/* <div className="text-sm text-gray-600">
                    {category.description || "No description available"}
                  </div> */}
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
              {Math.min(
                (categoryCurrentPage - 1) * itemsPerPage + 1,
                totalCount
              )}{" "}
              to {Math.min(categoryCurrentPage * itemsPerPage, totalCount)} of{" "}
              {totalCount} results
            </div>
            <Pagination
              pageNo={categoryCurrentPage}
              setPageNo={setCategoryCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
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
            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              {/* Upload Image */}
              <div className="flex flex-col justify-center mb-6">
                <UploadToSpace
                  fileTypeRestriction="image"
                  file={file}
                  setFile={setFile}
                  previewUrl={previewUrl}
                  setPreviewUrl={setPreviewUrl}
                  onUploadSuccess={handleUploadSuccess}
                  onUploadError={handleUploadError}
                  onUploadStart={handleUploadStart}
                  initialImage={modalData.image}
                  className="mx-auto"
                />
                {/* {shouldShowError("image") && !file && (
                  <p className="text-red-500 text-xs mt-1 text-center w-full">
                    Image is required
                  </p>
                )} */}
              </div>

              <div className="space-y-4">
                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    value={modalData.name}
                    onChange={(e) => updateModalData("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 text-sm sm:text-base ${
                      errors.name
                        ? "bg-red-50 border border-red-500"
                        : "bg-gray-100 focus:bg-white"
                    }`}
                    placeholder="Name *"
                  />
                  {shouldShowError("name") && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Description Input */}
                <div>
                  <textarea
                    value={modalData.description}
                    onChange={(e) =>
                      updateModalData("description", e.target.value)
                    }
                    onBlur={() => handleBlur("description")}
                    className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base ${
                      errors.description
                        ? "bg-red-50 border border-red-500"
                        : "bg-gray-100"
                    }`}
                    rows="4"
                    placeholder="Description *"
                  />
                  {shouldShowError("description") && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Color Input */}
                <div>
                  <input
                    type="color"
                    value={modalData.color}
                    onChange={(e) => updateModalData("color", e.target.value)}
                    className="w-full h-12 bg-gray-100 border-0 rounded-md cursor-pointer"
                  />
                </div>

                {/* Status Toggle */}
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

            {/* Footer with Save Button */}
            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSaveWithValidation}
                disabled={loading}
                className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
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
                      "{categoryToDelete?.name}"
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

export default MainCategories;
