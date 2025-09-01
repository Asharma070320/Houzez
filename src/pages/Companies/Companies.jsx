import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  RotateCcw,
  Grid3X3,
  List,
  Download,
  Eye,
  EyeOff,
} from "lucide-react";
import useCompanies from "../../hooks/useCompanies";
import AddCompanyModal from "../../modals/AddCompanyModal";
import Pagination from "../../Components/Pagination";
import { Navigate, useNavigate } from "react-router";

const Companies = () => {
  const {
    companies,
    isModalOpen,
    setIsModalOpen,
    searchTerm,
    setSearchTerm,
    viewMode,
    setViewMode,
    activeTab,
    setActiveTab,
    addCompany,
    deleteCompany,
    editCompany,
    editingCompany,
    setEditingCompany,
    restoreCompany,
    permanentlyDeleteCompany,
    toggleCompanyStatus,
    currentPage,

    itemsPerPage,

    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalPages,
    setPage,
    // New computed values
    filteredCompanies,
    totalCount,
    activeCount,
    inactiveCount,
    total,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    searchLoading,
  } = useCompanies();

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm); //
  const navigate = useNavigate();
  //
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };
  console.log({ filteredCompanies });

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

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingCompany(null);
    setPreviewUrl("");
  };

  const handleAddCompanyClick = () => {
    setEditingCompany(null);
    setIsModalOpen(true);
  };

  // Handle edit action
  const handleEdit = (company) => {
    editCompany(company);
    console.log("Company set", company);
  };

  // Delete modal handlers
  const openDeleteModal = (company) => {
    setCompanyToDelete(company);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCompanyToDelete(null);
  };

  const confirmDelete = () => {
    if (companyToDelete) {
      deleteCompany(companyToDelete._id);
      closeDeleteModal();
    }
  };

  // Handle delete action
  const handleDelete = (companyId) => {
    const company = filteredCompanies.find((c) => c._id === companyId);
    if (company) {
      openDeleteModal(company);
    }
  };

  ///
  {
    searchLoading && <p className="text-sm text-gray-500">Searching...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm mb-4 sm:mb-6">
          <div className="p-4 sm:p-6">
            <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-700">
                Company / Department ({total})
              </h1>

              <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-3 lg:space-x-4">
                <div className="relative order-1 sm:order-none">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={localSearchTerm}
                    onChange={handleSearchChange}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-48 lg:w-64 text-sm sm:text-base"
                  />
                </div>

                <div className="flex items-center justify-between sm:justify-start space-x-2 sm:space-x-3 lg:space-x-4">
                  <div className="flex border border-gray-200 rounded-md overflow-hidden">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 ${
                        viewMode === "grid"
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${
                        viewMode === "list"
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  {/* <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-md flex items-center space-x-1 sm:space-x-2 transition-colors text-sm sm:text-base">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Export</span>
                  </button> */}

                  <button
                    onClick={handleAddCompanyClick}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-md flex items-center space-x-1 sm:space-x-2 transition-colors text-sm sm:text-base"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Tabs - Similar to Prevention */}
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

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
          {filteredCompanies.length === 0 ? (
            <div className="text-center py-8 sm:py-12 text-gray-500">
              <p className="text-sm sm:text-base">No companies found.</p>
            </div>
          ) : (
            <>
              {viewMode === "grid" ? (
                <div className="grid gap-4 sm:gap-6 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {/* Add Company Card - Only show in Active tab */}
                  {activeTab === "Active" && (
                    <div
                      onClick={handleAddCompanyClick}
                      className="border-2 border-dashed border-red-300 rounded-lg p-6 text-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-colors group"
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white group-hover:bg-red-600 transition-colors">
                          <Plus className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium text-gray-600">
                          Add Company
                        </p>
                      </div>
                    </div>
                  )}

                  {filteredCompanies.map((company) => (
                    <div
                      key={company._id}
                      className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow relative"
                    >
                      {/* Action Buttons for Grid View */}
                      <div className="absolute top-2 right-2 flex gap-1">
                        <button
                          onClick={() => handleEdit(company)}
                          className="text-orange-500 hover:text-orange-700 p-1 bg-white rounded shadow-sm"
                          title="Edit"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(company._id)}
                          className="text-red-500 hover:text-red-700 p-1 bg-white rounded shadow-sm"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex flex-col items-center text-center ">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium mb-3">
                          {company.image ? (
                            <img
                              src={company.image}
                              alt={company.companyName}
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : (
                            <span className="text-sm">
                              {company.companyName?.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <h3 className="font-medium text-gray-900 text-sm mb-1">
                          {company.companyName}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">
                          {company.shortName}
                        </p>
                        <div className="flex items-center space-x-1 text-xs">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              company.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {company.status === "active"
                              ? "Active"
                              : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Company
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Short Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Created At
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Projects
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredCompanies.map((company) => (
                        <tr key={company._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                {company.image ? (
                                  <img
                                    src={company.image}
                                    alt={company.companyName}
                                    className="h-10 w-10 rounded-full object-cover"
                                  />
                                ) : (
                                  <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                                    {company.companyName
                                      ?.charAt(0)
                                      .toUpperCase()}
                                    {company.companyName
                                      ?.charAt(0)
                                      .toUpperCase()}
                                  </div>
                                )}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {company.companyName}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {company.shortName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                company.status === "active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {company.status === "active"
                                ? "Active"
                                : "Inactive"}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(company.createdAt).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </td>
                          <td
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 cursor-pointer"
                            onClick={() => navigate("/projects")}
                          >
                            {company.projectCount || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                              {/* Edit Button */}
                              <button
                                onClick={() => handleEdit(company)}
                                className="text-orange-500 hover:text-orange-700 p-1"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => handleDelete(company._id)}
                                className="text-red-500 hover:text-red-700 p-1"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>

                              {/* Toggle Switch Button */}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCompanyStatus(company);
                                }}
                                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                  company.status === "active"
                                    ? "bg-green-500"
                                    : "bg-gray-300"
                                }`}
                                title={
                                  company.status === "active"
                                    ? "Deactivate"
                                    : "Activate"
                                }
                              >
                                <span
                                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                    company.status === "active"
                                      ? "translate-x-5"
                                      : "translate-x-1"
                                  }`}
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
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

      <AddCompanyModal
        file={file}
        setFile={setFile}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={addCompany}
        editingCompany={editingCompany}
        previewUrl={previewUrl}
        setPreviewUrl={setPreviewUrl}
        filteredCompanies={filteredCompanies}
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
                      "{companyToDelete?.companyName}"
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

export default Companies;
