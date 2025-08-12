import React from "react";
import { Search, Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import useMainCategories from "../../hooks/useMainCategories";
import FormBuilderPage from "./FormBuilderPage";
import { useNavigate } from "react-router";
import { ROUTES } from "../../constants/routes";

const Forms = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingCategory,
    modalData,

    // Computed values
    filteredCategories,
    totalCount,

    // State setters
    setActiveTab,
    setSearchTerm,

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
  const navigate = useNavigate();

  const goToFormBuilder = () => {
    navigate(ROUTES.PRIVATE.MANAGE_CHECKLIST);
  };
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
                <span className="text-sm text-gray-600">Vipin</span>
                <button
                  onClick={goToFormBuilder}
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
              <span className="text-sm text-gray-600">Vipin</span>
              <button
                onClick={goToFormBuilder}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="px-4 sm:px-6 pt-4">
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
            </button>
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
                    Total Sub Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Total Items
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Color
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
                {filteredCategories.map((category) => (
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
                    <td className="py-4 px-4 text-gray-900">{category.name}</td>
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
                    <td className="py-4 px-4 text-gray-600">
                      {category.description || "NA"}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(category)}
                          className="text-orange-500 hover:text-orange-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="text-red-500 hover:text-red-700"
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
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden p-4 sm:p-6">
          <div className="space-y-4">
            {filteredCategories.map((category) => (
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
                        <span className="text-xs text-gray-500">Color</span>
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
                    <div className="text-xs text-gray-500">Sub Categories</div>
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
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
    </div>
  );
};

export default Forms;
