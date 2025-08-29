import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  FileText,
  Calendar,
  Activity,
} from "lucide-react";
import useSOPS_ITP_MS from "../../hooks/useSOPS_ITP_MS";
import AddEditSOPPage from "../../modals/SopsModal/AddEditSOPPage";
import Pagination from "../../Components/Pagination";

const SOPS_ITP_MS = () => {
  const {
    // State
    activeTab,
    activities,
    // searchTerm,
    selectedCategory,
    selectedSubCategory,
    selectedActivity,
    selectedDocType,
    selectedStatus,
    currentView, // Add this to track current view
    editingWMS,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    paginatedWMSData,
    total,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    categoriesOptions,
    subCategoriesOptions,
    activitiesOptions,
    checklistsOptions,
    docTypeOptions,
    statusOptions,
    availableSubCategories,

    // State setters
    setActiveTab,
    // setSearchTerm,
    setSelectedCategory,
    setSelectedSubCategory,
    setSelectedActivity,
    setSelectedDocType,
    setSelectedStatus,
    setCurrentPage,
    setItemsPerPage,

    // Navigation operations
    navigateToAdd,
    navigateToEdit,
    navigateToList,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,
    activitiess,

    searchTerm,
    setSearchTerm,
    searchLoading
  } = useSOPS_ITP_MS();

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

  console.log({ paginatedWMSData });

  // Get status badge color
  const getStatusBadge = (status) => {
    const statusConfig = {
      approved: "bg-green-100 text-green-800",
      under_review: "bg-yellow-100 text-yellow-800",
      draft: "bg-gray-100 text-gray-800",
      rejected: "bg-red-100 text-red-800",
    };
    return statusConfig[status] || "bg-gray-100 text-gray-800";
  };

  // Get doc type icon
  const getDocTypeIcon = (docType) => {
    switch (docType) {
      case "SOP":
        return <FileText className="w-4 h-4" />;
      case "ITP":
        return <Activity className="w-4 h-4" />;
      case "MS":
        return <Calendar className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  // Show full-page form when adding or editing
  if (currentView === "add" || currentView === "edit") {
    return (
      <AddEditSOPPage
        onBack={navigateToList}
        onSave={handleSave}
        editingWMS={editingWMS}
        modalData={modalData}
        updateModalData={updateModalData}
        categoriesOptions={categoriesOptions}
        availableSubCategories={availableSubCategories}
        activitiesOptions={activities}
        checklistsOptions={checklistsOptions}
        docTypeOptions={docTypeOptions}
        statusOptions={statusOptions}
        loading={loading}
      />
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading WMS data...</p>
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
                Manage Items ({total})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  onClick={navigateToAdd}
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

            {/* Desktop Add Button */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={navigateToAdd}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters and Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col gap-4">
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

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Doc Type Filter */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Type:
                </span>
                <select
                  value={selectedDocType}
                  onChange={(e) => setSelectedDocType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[120px]"
                >
                  <option value="">All Types</option>
                  {docTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Activity Filter */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Activity:
                </span>
                <select
                  value={selectedActivity}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[140px]"
                >
                  <option value="">All Activities</option>
                  {activities.map((activity) => (
                    <option key={activity.id} value={activity.id}>
                      {activity.activityName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Status:
                </span>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[140px]"
                >
                  <option value="">All Status</option>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Category:
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[140px]"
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
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Subcategory:
                </span>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[150px]"
                  disabled={!selectedCategory}
                >
                  <option value="">All Subcategories</option>
                  {subCategoriesOptions.map((subCategory) => (
                    <option key={subCategory.id} value={subCategory.id}>
                      {subCategory.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Document
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedWMSData.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center">
                      <FileText className="w-12 h-12 text-gray-300 mb-4" />
                      <p className="text-lg font-medium">No WMS found</p>
                      <p className="text-sm">
                        {searchTerm ||
                        selectedCategory ||
                        selectedActivity ||
                        selectedDocType ||
                        selectedStatus
                          ? "Try adjusting your filters"
                          : "Get started by adding a new Work Method Statement"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedWMSData.map((wms) => (
                  <tr key={wms.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 mr-3">
                          {getDocTypeIcon(wms.docType)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {wms.wmsId || "Auto-generated"}
                          </div>
                          <div className="text-sm text-gray-500">
                            {wms.docType} • {wms.revisionNo}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {wms.activityTitle}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {wms.categoryName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {wms.subcategoryName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(
                          wms.status
                        )}`}
                      >
                        {statusOptions.find((s) => s.value === wms.status)
                          ?.label || wms.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {wms.createdAt
                        ? new Date(wms.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => {
                            console.log({ wms }, "wms ");
                            navigateToEdit(wms);
                          }}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {/* {totalCount > 0 && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(totalCount / itemsPerPage)}
              onPageChange={setCurrentPage}
              totalItems={totalCount}
              itemsPerPage={itemsPerPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        )} */}
      </div>
    </div>
  );
};

export default SOPS_ITP_MS;
