//manual component
import React from "react";
import { Search, Plus, Eye, EyeOff, Edit, Trash2 } from "lucide-react";
import AddPropertyModal from "./components/AddPropertyModal";
import useProperties from "../../hooks/useProperties";

const Projects = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingProperty,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    properties: paginatedProperties,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab,
    setSearchTerm,
    setCurrentPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,
    handleToggleStatus,

    // Utility
    clearError,
  } = useProperties();

  // Handle property creation
  const handlePropertyCreate = async (propertyData) => {
    const result = await handleSave(propertyData);
    if (result.success) {
      alert(result.message);
    } else if (result.error) {
      alert(`Error: ${result.error}`);
    }
  };

  // Handle status toggle
  const togglePropertyStatus = async (id) => {
    const result = await handleToggleStatus(id);
    if (result.success) {
      // Optionally show success message
      console.log(result.message);
    } else if (result.error) {
      alert(`Error: ${result.error}`);
    }
  };

  // Handle property deletion
  const handlePropertyDelete = async (id) => {
    const result = await handleDelete(id);
    if (result.success) {
      alert(result.message);
    } else if (result.error && !result.cancelled) {
      alert(`Error: ${result.error}`);
    }
  };

  if (loading && paginatedProperties.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading properties...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Manage Property</h2>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by Name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 w-64"
              />
            </div>

            {/* Add Button */}
            <button
              onClick={openAddModal}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Property
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4">
          {["Active", "Inactive"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab
                  ? "bg-red-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Property Name
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Company
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Registered on date
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Nos of Users
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                City
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Address
              </th>
              <th className="text-left py-3 px-6 font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedProperties.map((property) => (
              <tr key={property.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6 font-medium text-gray-900">
                  {property.propertyName}
                </td>
                <td className="py-4 px-6 text-gray-600">{property.company}</td>
                <td className="py-4 px-6 text-gray-600">
                  {property.registeredDate}
                </td>
                <td className="py-4 px-6 text-gray-600">
                  {property.numberOfUsers}
                </td>
                <td className="py-4 px-6 text-gray-600">{property.city}</td>
                <td className="py-4 px-6 text-gray-600 max-w-xs truncate">
                  {property.fullAddress || property.address}
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    {/* Toggle Status */}
                    <button
                      onClick={() => togglePropertyStatus(property.id)}
                      className={`p-1 rounded-full ${
                        property.isActive
                          ? "text-green-600 hover:bg-green-100"
                          : "text-gray-400 hover:bg-gray-100"
                      }`}
                      title={property.isActive ? "Deactivate" : "Activate"}
                    >
                      {property.isActive ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => openEditModal(property.id)}
                      className="p-1 rounded-full text-blue-600 hover:bg-blue-100"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this property?"
                          )
                        ) {
                          handlePropertyDelete(property.id);
                        }
                      }}
                      className="p-1 rounded-full text-red-600 hover:bg-red-100"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Status Toggle Switch */}
                    <div
                      className={`w-8 h-4 rounded-full flex items-center cursor-pointer transition-colors ${
                        property.isActive ? "bg-green-500" : "bg-gray-300"
                      }`}
                      onClick={() => togglePropertyStatus(property.id)}
                    >
                      <div
                        className={`w-3 h-3 bg-white rounded-full transform transition-transform ${
                          property.isActive
                            ? "translate-x-4"
                            : "translate-x-0.5"
                        }`}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedProperties.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No properties found
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center py-4 border-t">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded ${
                  currentPage === page
                    ? "bg-red-500 text-white"
                    : "border hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* Add Property Modal */}
      <AddPropertyModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handlePropertyCreate}
        editingProperty={editingProperty}
      />

      {/* Error Display */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm">{error}</span>
            <button
              onClick={clearError}
              className="ml-2 text-red-700 hover:text-red-900"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
