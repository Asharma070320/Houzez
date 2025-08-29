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
} from "lucide-react";
import * as yup from "yup";
import useMaterials from "../../hooks/useMaterials";
import Pagination from "../../Components/Pagination";

// Define validation schema
const validationSchema = yup.object().shape({
  materialsAndType: yup.string().required("Type is required"),
  categoryId: yup.string().required("Category is required"),
  subcategoryId: yup.string().required("Subcategory is required"),
  name: yup.string().required("Material name is required"),
  checklistId: yup.string().required("Checklist is required"),
  description: yup.string().required("Description is required"),
});

const Materials = () => {
  const {
    // State
    activeTab,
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
    subCategoriesdropdown,
    // Computed values
    filteredMaterials,
    total,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    categoriesOptions,
    subCategoriesOptions,
    checklistsOptions,
    availableSubCategories,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
    setSelectedSubCategory,
    setSelectedModalCategory,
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
    searchLoading,
  } = useMaterials();

  // Validation state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [materialToDelete, setMaterialToDelete] = useState(null);
    const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);//

    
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
  const openDeleteModal = (material) => {
    setMaterialToDelete(material);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setMaterialToDelete(null);
  };

  const confirmDelete = () => {
    if (materialToDelete) {
      handleDelete(materialToDelete.id);
      closeDeleteModal();
    }
  };

  // Validate form using Yup
  const validateField = async (field, value) => {
    try {
      // Validate just this field
      await validationSchema.validateAt(field, { [field]: value });
      // Clear error if validation passes
      setErrors((prev) => ({ ...prev, [field]: "" }));
    } catch (error) {
      // Set error message if validation fails
      setErrors((prev) => ({ ...prev, [field]: error.message }));
    }
  };

  // Handle field blur
  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, modalData[fieldName]);
  };

  // Handle field change with validation
  const handleChange = (field, value) => {
    updateModalData(field, value);

    // Validate field if it's been touched before
    if (touched[field]) {
      validateField(field, value);
    }
  };

  // Handle save with validation
  const handleSaveWithValidation = async () => {
    // Mark all fields as touched to show all errors
    const allTouched = Object.keys(validationSchema.fields).reduce(
      (acc, field) => {
        acc[field] = true;
        return acc;
      },
      {}
    );
    setTouched(allTouched);

    try {
      // Validate entire form
      await validationSchema.validate(modalData, { abortEarly: false });

      // If validation passes, call the save function
      handleSave();
    } catch (error) {
      // If validation fails, set all errors
      const newErrors = {};
      error.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
    }
  };

  // Function to handle manual category change
  const handleCategoryChange = (value) => {
    handleChange("categoryId", value);
    setSelectedModalCategory(value);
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
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Materials ({total})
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

        {/* Filters and Tabs */}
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

            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Category Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Category:
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 overflow-y-auto rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">All Categories</option>
                  {categoriesOptions.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* Subcategory Filter */}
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
                    Material Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Subcategory
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Checklist
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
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
                    <td colSpan="7" className="py-8 text-center text-gray-500">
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
                        {material.materialsAndType}
                      </td>

                      <td className="py-4 px-4 text-gray-600">
                        {material.checklistName}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            material.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {material.isActive ? "Active" : "Inactive"}
                        </span>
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
                            onClick={() => openDeleteModal(material)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(material.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                material.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  material.isActive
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
            {filteredMaterials.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No materials found
              </div>
            ) : (
              filteredMaterials.map((material) => (
                <div
                  key={material.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {material.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {material.categoryName} • {material.subcategoryName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {material.checklistName}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            material.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {material.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(material)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(material)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(material.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          material.isActive ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            material.isActive
                              ? "translate-x-5"
                              : "translate-x-1"
                          }`}
                        />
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
                    <div className="flex items-center">
                      <span className="font-medium text-gray-600 w-24">
                        Type:
                      </span>
                      <span className="text-gray-900">
                        {material.materialsAndType}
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
                {/* Type selection */}
                <div className="w-full">
                  <label className=" text-sm font-medium text-gray-700 mb-1">
                    Type *
                  </label>
                  <select
                    value={modalData.materialsAndType}
                    onChange={(e) =>
                      handleChange("materialsAndType", e.target.value)
                    }
                    onBlur={() => handleBlur("materialsAndType")}
                    className={`min-w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      errors.materialsAndType
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Type</option>
                    <option value="Material">Material</option>
                    <option value="Type">Item</option>
                  </select>
                  {errors.materialsAndType && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.materialsAndType}
                    </p>
                  )}
                </div>

                {/* Category Selection */}
                <div className="w-full">
                  <label className=" text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={modalData.categoryId}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    onBlur={() => handleBlur("categoryId")}
                    className={`min-w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      errors.categoryId ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Category</option>
                    {categoriesOptions.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.categoryId}
                    </p>
                  )}
                </div>

                {/* Subcategory Selection */}
                <div className="w-full">
                  <label className=" text-sm font-medium text-gray-700 mb-1">
                    Subcategory *
                  </label>
                  <select
                    value={modalData.subcategoryId}
                    onChange={(e) =>
                      handleChange("subcategoryId", e.target.value)
                    }
                    onBlur={() => handleBlur("subcategoryId")}
                    className={`min-w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      errors.subcategoryId
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    disabled={!modalData.categoryId}
                  >
                    <option value="">Select Subcategory</option>
                    {subCategoriesdropdown.map((subCategory) => (
                      <option key={subCategory.id} value={subCategory.id}>
                        {subCategory.name}
                      </option>
                    ))}
                  </select>
                  {errors.subcategoryId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.subcategoryId}
                    </p>
                  )}
                </div>

                {/* Material Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Material Name *
                  </label>
                  <input
                    type="text"
                    value={modalData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Material Name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Checklist Selection */}
                <div className="w-full">
                  <label className=" text-sm font-medium text-gray-700 mb-1">
                    Checklist *
                  </label>
                  <select
                    value={modalData.checklistId}
                    onChange={(e) =>
                      handleChange("checklistId", e.target.value)
                    }
                    onBlur={() => handleBlur("checklistId")}
                    className={`min-w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      errors.checklistId ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Checklist</option>
                    {checklistsOptions.map((checklist) => (
                      <option key={checklist.id} value={checklist.id}>
                        {checklist.name}
                      </option>
                    ))}
                  </select>
                  {errors.checklistId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.checklistId}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    value={modalData.description}
                    onChange={(e) =>
                      handleChange("description", e.target.value)
                    }
                    onBlur={() => handleBlur("description")}
                    className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
                      errors.description ? "border-red-500" : "border-gray-300"
                    }`}
                    rows="4"
                    placeholder="Description"
                  />
                  {errors.description && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.description}
                    </p>
                  )}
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
                      "{materialToDelete?.name}"
                    </span>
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

export default Materials;
