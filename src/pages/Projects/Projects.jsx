import React, { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Building,
  MapPin,
  Users,
  Calendar,
  LayoutDashboard,
} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import useProperties from "../../hooks/useProperties";
import AddPropertyModal from "./components/AddPropertyModal";
import { toast } from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";

import Pagination from "../../Components/Pagination";
import UserListModal from "./components/UserListModal";

const Properties = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    // State
    activeTab,
    searchTerm,
    isAddModalOpen,
    selectedCompany,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredProperties,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    companies,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCompany,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    closeAddModal,

    // CRUD operations
    handleDelete,
    toggleActive,

    // Context functions
    addProperty,
    searchLoading,
  } = useProperties();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState(null);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  console.log("filtered", filteredProperties);

  // Delete modal handlers
  const openDeleteModal = (property) => {
    setPropertyToDelete(property);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setPropertyToDelete(null);
  };

  const confirmDelete = () => {
    if (propertyToDelete) {
      handleDelete(propertyToDelete.id);
      closeDeleteModal();
    }
  };

  // User modal handlers (new)
  const openUserModal = (property) => {
    setSelectedProperty(property);
    setIsUserModalOpen(true);
  };

  const closeUserModal = () => {
    setIsUserModalOpen(false);
    setSelectedProperty(null);
  };

  // Handle property save
  const handleSaveProperty = async (propertyData) => {
    console.log("property data", propertyData);
    try {
      const result = await addProperty(propertyData);

      if (result.success) {
        toast.success("Property added successfully");
        closeAddModal();
      } else {
        toast.error(result.error || "Failed to add property");
      }
    } catch (error) {
      toast.error("Failed to add property");
      console.error("Error adding property:", error);
    }
  };

  // Handle edit project - navigate to project detail page
  const handleEditProject = (projectId) => {
    navigate(`/projects/${projectId}/property-details`);
  };
  console.log({ filteredProperties }, "filtered projects");

  const handleDashboard = (projectId, property) => {
    navigate(`/dashboard/${projectId}`, { state: { property } });
  };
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

  if (loading && filteredProperties.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading properties...</p>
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
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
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
            {/* Title and User Info */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Manage Properties ({totalCount})
                </h1>
                {user?.role && (
                  <p className="text-sm text-gray-600 mt-1">
                    Role:{" "}
                    <span className="font-medium capitalize text-red-600">
                      {user.role}
                    </span>
                    {user.role === "superuser" && user.companyName && (
                      <span className="text-gray-600">
                        {" "}
                        - {user.companyName}
                      </span>
                    )}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 sm:hidden">
                <span className="text-sm text-red-600 font-medium">Admin</span>
                <button
                  onClick={openAddModal}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors shadow-sm"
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
                placeholder="Search by Property Name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full text-sm transition-colors"
                value={searchTerm}
                onChange={setSearchTerm}
              />
            </div>

            {/* Desktop User Info and Add Button */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-red-600 font-medium">Admin</span>
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors shadow-sm"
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
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border-2 transition-all ${
                  activeTab === "Active"
                    ? "bg-red-500 text-white border-red-500 shadow-md"
                    : "bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                }`}
              >
                Active
                {/* ({activeCount}) */}
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t-2 border-r-2 border-b-2 transition-all ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500 shadow-md"
                    : "bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                }`}
              >
                Inactive
                {/* ({inactiveCount}) */}
              </button>
            </div>

            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Company Filter - Only show for superadmin */}
              {user?.role === "superadmin" && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 whitespace-nowrap">
                    Filter:
                  </span>
                  <select
                    value={selectedCompany}
                    onChange={(e) => setSelectedCompany(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm transition-colors"
                  >
                    <option value="">All Companies</option>
                    {companies.map((company) => (
                      <option key={company.id} value={company.id}>
                        {company.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Items per page selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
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
                    Property Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Company
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Registered On
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    No. of Users
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Address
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
                {filteredProperties.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No properties found
                    </td>
                  </tr>
                ) : (
                  filteredProperties.map((property) => (
                    <tr
                      // onClick={() => handleDashboard(property.id)}
                      key={property.id}
                      className="border-b border-gray-100 hover:bg-red-50 transition-colors"
                    >
                      <td
                        onClick={() => handleDashboard(property.id, property)}
                        className="py-4 px-4 text-gray-900 font-medium cursor-pointer"
                      >
                        {property.name}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-red-400" />
                          {property.company}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-red-400" />
                          {property.registeredOn}
                        </div>
                      </td>
                      {/* <td className="py-4 px-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-red-400" />
                          {property.numberOfUsers}
                        </div>
                      </td> */}
                      <td className="py-4 px-4 text-gray-600">
                        <div
                          className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition-colors"
                          onClick={() => openUserModal(property)}
                        >
                          <Users className="w-4 h-4 text-red-400" />
                          <span className="font-medium underline decoration-dotted">
                            {property.numberOfUsers}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        <div
                          className="max-w-xs truncate"
                          title={property.address}
                        >
                          {property.address}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            property.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {property.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditProject(property.id)}
                            className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleDashboard(property.id, property)
                            }
                            className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                            title="Dashboard"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            {/* <Edit className="w-4 h-4" /> */}
                          </button>
                          <button
                            onClick={() => openDeleteModal(property)}
                            className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          {/* toggle button */}
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(property.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                property.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  property.isActive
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
            {filteredProperties.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No properties found
              </div>
            ) : (
              filteredProperties.map((property) => (
                <div
                  key={property.id}
                  className="bg-gradient-to-r from-red-50 to-white rounded-lg p-4 border border-red-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3
                        className="font-medium text-gray-900 text-sm sm:text-base mb-2"
                        onClick={() => handleDashboard(property.id)}
                      >
                        {property.name}
                      </h3>

                      <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <Building className="w-3 h-3 text-red-400" />
                          <span>{property.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-red-400" />
                          <span>{property.city}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3 text-red-400" />
                          <span>{property.registeredOn}</span>
                        </div>
                      </div>

                      <div className="mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            property.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {property.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEditProject(property.id)}
                        className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(property)}
                        className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDashboard(property.id)}
                        className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                        title="Dashboard"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        {/* <Edit className="w-4 h-4" /> */}
                      </button>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleActive(property.id)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            property.isActive ? "bg-green-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              property.isActive
                                ? "translate-x-5"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Users Count */}
                  {/* <div className="text-center p-2 bg-white rounded border mb-3">
                    <div className="text-lg font-semibold text-red-600">
                      {property.numberOfUsers}
                    </div>
                    <div className="text-xs text-gray-500">Users</div>
                  </div> */}
                  <div
                    className="text-center p-2 bg-white rounded border mb-3 cursor-pointer hover:bg-red-50 transition-colors"
                    onClick={() => openUserModal(property)}
                  >
                    <div className="text-lg font-semibold text-red-600 underline decoration-dotted">
                      {property.numberOfUsers}
                    </div>
                    <div className="text-xs text-gray-500">
                      Users (Click to view)
                    </div>
                  </div>

                  {/* Address */}
                  <div className="text-sm text-gray-600">
                    <strong>Address:</strong> {property.address}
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
              <Pagination
                pageNo={currentPage}
                setPageNo={setCurrentPage}
                totalPages={totalPages}
              />
            </div>
          </div>
        )}
      </div>

      {/* Add Property Modal */}
      <AddPropertyModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        onSave={handleSaveProperty}
        companies={companies}
        userInfo={user}
        loading={loading}
      />
      {/* User List Modal (new) */}
      <UserListModal
        isOpen={isUserModalOpen}
        onClose={closeUserModal}
        property={selectedProperty}
      />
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
                      "{propertyToDelete?.name}"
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

export default Properties;
