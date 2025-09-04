import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import useActivities from "../../hooks/useActivities";
import Pagination from "../../Components/Pagination";
import UploadToSpace from "../../utils/uploadToSpace";
import toast from "react-hot-toast";
import * as Yup from "yup";
const Activities = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingActivity,
    modalData,
    selectedCategory,
    selectedSubCategory,
    subCategoriesdropdown,
    setDefectDropdown,
    defectDropdown,

    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredActivities,
    totalCount,
    totalPages,
    total,
    activeCount,
    inactiveCount,
    categories,
    subCategories,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
    setSelectedModalCategory,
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
    toggleActive,
    uploadedImageKey,
    handleImageUploadSuccess,
    handleUploadStart,
    handleImageUploadError,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    // Modal data handlers
    updateModalData,
    handleImageUpload,
    searchLoading,
  } = useActivities();

  // Validation state
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);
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

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [errors, setErrors] = useState({});

  const activitySchema = Yup.object().shape({
    activityName: Yup.string().trim().required("Activity name is required"),
    category: Yup.string().required("Category is required"),
    subcategory: Yup.string().required("SubCategory is required"),
  });
  useEffect(() => {
    const validate = async () => {
      try {
        await activitySchema.validate(modalData, { abortEarly: false });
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
  // Handle field blur (mark as touched)

  const validateForm = async () => {
    try {
      await activitySchema.validate(modalData, { abortEarly: false });
      return { valid: true, errors: {} };
    } catch (err) {
      const errors = {};
      err.inner.forEach((e) => {
        errors[e.path] = e.message;
      });
      return { valid: false, errors };
    }
  };
  const shouldShowError = (fieldName) => {
    return showAllErrors || (touchedFields[fieldName] && errors[fieldName]);
  };
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Handle save with validation
  const handleSaveWithValidation = async () => {
    const allFieldsTouched = Object.keys(activitySchema.fields).reduce(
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
    handleImageUploadSuccess();
    setTouchedFields({});
    setShowAllErrors(false);
  };
  // Delete modal handlers
  const openDeleteModal = (activity) => {
    setActivityToDelete(activity);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setActivityToDelete(null);
  };

  const confirmDelete = () => {
    if (activityToDelete) {
      handleDelete(activityToDelete.id);
      closeDeleteModal();
    }
  };

  // Check if a field should show error

  // Reset validation when modal closes
  useEffect(() => {
    if (!isModalOpen) {
      setErrors({});
    }
  }, [isModalOpen]);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading activities...</p>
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
  console.log({ filteredActivities });

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Activities ({total})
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
                value={localSearchTerm}
                onChange={handleSearchChange}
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

        {/* Filters and Tabs - Updated to match Materials layout */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Tab Buttons */}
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

            {/* Right side controls - Updated to match Materials layout */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Category Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Category:
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* SubCategory Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  SubCategory:
                </span>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  disabled={!selectedCategory}
                >
                  <option value="">All SubCategories</option>
                  {subCategoriesdropdown.map((subCategory) => (
                    <option key={subCategory.id} value={subCategory.id}>
                      {subCategory.name}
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
                    Image
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    SubCategory
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Nos of Defects
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Color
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
                {filteredActivities.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No activities found
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((activity) => (
                    <tr
                      key={activity.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <img
                          src={activity.image}
                          alt={activity.activityName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {activity.activityName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {activity.categoryName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {activity.subcategoryName || "N/A"}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {activity.defects || "0"}
                      </td>
                      <td className="py-4 px-4">
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: activity.color }}
                        ></div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            activity.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {activity.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(activity)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(activity)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(activity.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                activity.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  activity.isActive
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
            {filteredActivities.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No activities found
              </div>
            ) : (
              filteredActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={activity.image}
                        alt={activity.activityName}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {activity.activityName}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.categoryName}
                          {activity.subcategoryName !== "N/A" &&
                            `${activity.subcategoryName}`}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: activity.color }}
                          ></div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              activity.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {activity.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(activity)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(activity)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(activity.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          activity.isActive ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            activity.isActive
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

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
                <h2 className="text-lg sm:text-xl font-medium text-red-400">
                  {editingActivity ? "Edit Activity" : "Add New Activity"}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
                {/* Upload Image */}
                <div className="flex justify-center mb-6">
                  <UploadToSpace
                    fileTypeRestriction="image"
                    file={file}
                    setFile={setFile}
                    previewUrl={previewUrl}
                    setPreviewUrl={setPreviewUrl}
                    onUploadStart={handleUploadStart}
                    onUploadSuccess={handleImageUploadSuccess}
                    onUploadError={handleImageUploadError}
                    initialImage={modalData.image}
                  />
                </div>
                {/* {shouldShowError("image") && !file && (
                  <p className="text-red-500 text-xs text-center -mt-4 mb-4">
                    Image is required
                  </p>
                )} */}

                <div className="space-y-4">
                  {/* Activity Name Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Activity Name *
                    </label>
                    <input
                      type="text"
                      value={modalData.activityName}
                      onChange={(e) =>
                        updateModalData("activityName", e.target.value)
                      }
                      onBlur={() => handleBlur("activityName")}
                      className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base  ${
                        errors.activityName
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                      placeholder="Activity Name"
                    />
                    {shouldShowError("activityName") && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.activityName}
                      </p>
                    )}
                  </div>

                  {/* Category Select */}
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    {console.log({ modalData })}
                    <select
                      value={modalData.category}
                      onChange={(e) => {
                        updateModalData("category", e.target.value);
                        setSelectedModalCategory(e.target.value);
                      }}
                      onBlur={() => handleBlur("category")}
                      className={`min-w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                        errors.category ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {shouldShowError("category") && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  {/* SubCategory Select */}
                  {/* SubCategory Select */}
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      SubCategory
                    </label>
                    <select
                      value={modalData.subcategory}
                      onChange={(e) =>
                        updateModalData("subcategory", e.target.value)
                      }
                      onBlur={() => handleBlur("subcategory")}
                      className={`min-w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                        errors.subcategory
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    >
                      <option value="">Select SubCategory</option>
                      {subCategoriesdropdown.map((subCategory) => (
                        <option key={subCategory.id} value={subCategory.id}>
                          {subCategory.name}
                        </option>
                      ))}
                    </select>

                    {/* Error Message BELOW select */}
                    {shouldShowError("subcategory") && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.subcategory}
                      </p>
                    )}
                  </div>

                  {/* Color Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Color
                    </label>
                    <input
                      type="color"
                      value={modalData.color}
                      onChange={(e) => updateModalData("color", e.target.value)}
                      className="w-full h-12 border border-gray-300 rounded-md cursor-pointer"
                    />
                  </div>

                  {/* Status Toggle */}
                  <div className="flex items-center justify-between pt-2">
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
                  <p className="text-xs text-gray-500 -mt-4">
                    {modalData.isActive
                      ? "Active (visible to users)"
                      : "Inactive (hidden from users)"}
                  </p>
                </div>
              </div>

              {/* Footer with Save Button */}
              <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
                <button
                  onClick={handleSaveWithValidation}
                  disabled={loading}
                  className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Saving...
                    </span>
                  ) : editingActivity ? (
                    "Update Activity"
                  ) : (
                    "Save Activity"
                  )}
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
                        "{activityToDelete?.activityName}"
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
    </div>
  );
};

export default Activities;
