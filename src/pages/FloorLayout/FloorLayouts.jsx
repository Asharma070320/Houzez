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
  Image as ImageIcon,
} from "lucide-react";
import useFloorLayouts from "../../hooks/useFloorLayout";
import FloorLayoutModal from "./components/FloorLayoutModal";
import ChecklistModal from "./components/CheckListModal";
import Pagination from "../../Components/Pagination";

const FloorLayouts = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    isChecklistModalOpen,
    editingLayout,
    modalData,
    selectedLayout,
    loading,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    handleImageUpload,

    // Computed values
    filteredLayouts,
    totalCount,
    paginatedLayouts,
    total,

    // State setters
    setActiveTab,
    setSearchTerm,

    // Modal operations
    openAddModal,
    openEditModal,
    openChecklistModal,
    closeModal,
    closeChecklistModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    imageUploading,
    uploadedImageUrl,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    //acitve and inactive
    activeCount,
    inactiveCount,
    // Helper functions
    getTypeDisplayName,

    // Modal data handlers
    updateModalData,
    checklists,
    searchLoading,
  } = useFloorLayouts();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [layoutToDelete, setLayoutToDelete] = useState(null);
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
  const openDeleteModal = (layout) => {
    setLayoutToDelete(layout);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setLayoutToDelete(null);
  };

  const confirmDelete = () => {
    if (layoutToDelete) {
      handleDelete(layoutToDelete.id);
      closeDeleteModal();
    }
  };

  console.log({ filteredLayouts });
  console.log({ paginatedLayouts });

  //
  {
    searchLoading && <p className="text-sm text-gray-500">Searching...</p>;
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
                Manage Floor Layouts ({total})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  onClick={openAddModal}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
                  disabled={loading}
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
                placeholder="Search by Layout Name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>

            {/* Desktop User Info and Add Button */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors disabled:opacity-50"
                disabled={loading}
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Loading Indicator */}
        {/* {loading && (
          <div className="p-4 text-center">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-red-500"></div>
            <span className="ml-2 text-sm text-gray-600">Loading...</span>
          </div>
        )} */}

        {/* Tabs */}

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
                    Layout Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Image
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Assigned Checklist
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredLayouts.map((layout) => (
                  <tr
                    key={layout.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4 text-gray-900 font-medium">
                      {layout.name}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {getTypeDisplayName(layout.type)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {layout.image ? (
                        <img
                          src={layout.image}
                          alt={layout.name}
                          className="w-10 h-10 rounded-md object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-gray-400" />
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
                      {layout.description || "No description"}
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => {
                          console.log("check list check layout", layout);
                          openChecklistModal(layout);
                        }}
                        className="bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded-full text-sm font-medium border border-red-300 transition-colors"
                      >
                        {layout.assignedChecklist || 0}
                      </button>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(layout)}
                          className="text-orange-500 hover:text-orange-700"
                          disabled={loading}
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(layout)}
                          className="text-red-500 hover:text-red-700"
                          disabled={loading}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => toggleActive(layout.id)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              layout.isActive ? "bg-green-500" : "bg-gray-300"
                            }`}
                          >
                            <span
                              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                layout.isActive
                                  ? "translate-x-5"
                                  : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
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
            {filteredLayouts.map((layout) => (
              <div
                key={layout.id}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    {/* Image */}
                    <div className="flex-shrink-0">
                      {layout.image ? (
                        <img
                          src={layout.image}
                          alt={layout.name}
                          className="w-12 h-12 rounded-md object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                          <ImageIcon className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Layout Info */}
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {layout.name}
                      </h3>
                      <span className="inline-flex items-center px-2 py-1 mt-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {getTypeDisplayName(layout.type)}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {layout.description || "No description"}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(layout)}
                      className="text-orange-500 hover:text-orange-700 p-1"
                      disabled={loading}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openDeleteModal(layout)}
                      className="text-red-500 hover:text-red-700 p-1"
                      disabled={loading}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => toggleActive(layout.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          layout.isActive ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            layout.isActive ? "translate-x-5" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Assigned Checklist */}
                <div className="text-center p-2 bg-white rounded border mb-3">
                  <button
                    onClick={() => openChecklistModal(layout)}
                    className="w-full"
                  >
                    <div className="text-lg font-semibold text-red-600">
                      {layout.assignedChecklist || 0}
                    </div>
                    <div className="text-xs text-gray-500">
                      Assigned Checklist
                    </div>
                  </button>
                </div>

                {/* Status */}
                <div className="flex justify-center">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      layout.isActive
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {layout.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {!loading && filteredLayouts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-2">No floor layouts found</div>
            <p className="text-sm text-gray-400">
              {searchTerm
                ? "Try adjusting your search terms"
                : "Create your first floor layout to get started"}
            </p>
          </div>
        )}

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

      {/* Floor Layout Modal */}
      {isModalOpen && (
        <FloorLayoutModal
          isOpen={isModalOpen}
          onClose={closeModal}
          editingLayout={editingLayout}
          modalData={modalData}
          updateModalData={updateModalData}
          handleSave={handleSave}
          loading={loading}
          checklists={checklists}
          handleUploadSuccess={handleUploadSuccess}
          handleUploadError={handleUploadError}
          handleUploadStart={handleUploadStart}
          imageUploading={imageUploading}
          uploadedImageUrl={uploadedImageUrl}
          file={file}
          setFile={setFile}
          previewUrl={previewUrl}
          setPreviewUrl={setPreviewUrl}
        />
      )}

      {/* Checklist Modal */}
      {isChecklistModalOpen && (
        <ChecklistModal
          isOpen={isChecklistModalOpen}
          onClose={closeChecklistModal}
          layout={selectedLayout}
        />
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
                    Are you sure you want to delete the floor layout{" "}
                    <span className="font-medium text-gray-900">
                      "{layoutToDelete?.name}"
                    </span>
                    ?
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

export default FloorLayouts;
