import React, { useState, useEffect } from "react";
import useCompanies from "../../hooks/useCompanies";
import AddCompanyModal from "../../modals/AddCompanyModal";
import ActionDropdown from "../../Components/ActionDropdown";
import Pagination from "../../Components/Pagination";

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
    currentPage,
    itemPerPage,
    total,
    setPage,
  } = useCompanies();

  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleDropdownToggle = (companyId, e) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === companyId ? null : companyId);
  };

  const handleDropdownClose = () => {
    setActiveDropdown(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingCompany(null); // Clear editing state when modal closes
  };

  const handleAddCompanyClick = () => {
    setEditingCompany(null); // Clear any existing editing state
    setIsModalOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm mb-4 sm:mb-6">
          <div className="p-4 sm:p-6">
            <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-700">
                Company / Department
              </h1>

              <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-3 lg:space-x-4">
                <div className="relative order-1 sm:order-none">
                  <svg
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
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
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${
                        viewMode === "list"
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 10h16M4 14h16M4 18h16"
                        />
                      </svg>
                    </button>
                  </div>

                  <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-md flex items-center space-x-1 sm:space-x-2 transition-colors text-sm sm:text-base">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="hidden sm:inline">Export</span>
                  </button>

                  {activeTab === "companies" && (
                    <button
                      onClick={handleAddCompanyClick}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-md flex items-center space-x-1 sm:space-x-2 transition-colors text-sm sm:text-base"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  )}

                  {/* <button className="bg-white hover:bg-gray-50 text-gray-600 px-3 sm:px-4 py-2 rounded-md border border-gray-300 flex items-center space-x-1 sm:space-x-2 transition-colors text-sm sm:text-base">
                    <span>🎓</span>
                    <span className="hidden lg:inline">Learn</span>
                  </button> */}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200">
            <div className="px-4 sm:px-6">
              <div className="flex space-x-4 sm:space-x-8 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("companies")}
                  className={`py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === "companies"
                      ? "border-red-500 text-red-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Companies
                </button>
                <button
                  onClick={() => setActiveTab("deleted")}
                  className={`py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === "deleted"
                      ? "border-red-500 text-red-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Deleted/Archived
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
          {companies.length === 0 ? (
            <div className="text-center py-8 sm:py-12 text-gray-500">
              <p className="text-sm sm:text-base">
                {activeTab === "companies"
                  ? "No companies found."
                  : "No deleted or archived companies found."}
              </p>
            </div>
          ) : (
            <>
              {viewMode === "grid" ? (
                <div className="grid gap-4 sm:gap-6 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {activeTab === "companies" && (
                    <div
                      onClick={handleAddCompanyClick}
                      className="border-2 border-dashed border-red-300 rounded-lg p-6 text-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-colors group"
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white group-hover:bg-red-600 transition-colors">
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-gray-600">
                          Add Company
                        </p>
                      </div>
                    </div>
                  )}

                  {companies.map((company) => (
                    <div
                      key={company._id}
                      className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow relative"
                    >
                      <div className="relative">
                        <button
                          onClick={(e) => handleDropdownToggle(company._id, e)}
                          className="absolute top-0 right-0 p-1 text-gray-400 hover:text-gray-600"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                          </svg>
                        </button>

                        {activeDropdown === company._id && (
                          <ActionDropdown
                            company={company}
                            onEdit={editCompany}
                            onDelete={deleteCompany}
                            onRestore={restoreCompany}
                            onPermanentDelete={permanentlyDeleteCompany}
                            onClose={handleDropdownClose}
                            isDeleted={activeTab === "deleted"}
                          />
                        )}
                      </div>

                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium mb-3">
                          {company.logo ? (
                            <img
                              src={company.logo}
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
                            {company.status}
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
                      {companies.map((company) => (
                        <tr key={company._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                {company.logo ? (
                                  <img
                                    src={company.logo}
                                    alt={company.companyName}
                                    className="h-10 w-10 rounded-full object-cover"
                                  />
                                ) : (
                                  <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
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
                              {company.status}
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
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {company.numberOfProjects || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="relative">
                              <button
                                onClick={(e) =>
                                  handleDropdownToggle(company._id, e)
                                }
                                className="p-1 text-gray-400 hover:text-gray-600"
                              >
                                <svg
                                  className="w-5 h-5"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                </svg>
                              </button>

                              {activeDropdown === company._id && (
                                <ActionDropdown
                                  company={company}
                                  onEdit={editCompany}
                                  onDelete={deleteCompany}
                                  onRestore={restoreCompany}
                                  onPermanentDelete={permanentlyDeleteCompany}
                                  onClose={handleDropdownClose}
                                  isDeleted={activeTab === "deleted"}
                                />
                              )}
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
        <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Results info */}
            <div className="text-sm text-gray-600">
              Showing {Math.min((currentPage - 1) * itemPerPage + 1, total)} to{" "}
              {Math.min(currentPage * itemPerPage, total)} of {total} results
            </div>
            <Pagination
              pageNo={currentPage}
              setPageNo={setPage}
              totalPages={total}
            />
          </div>
        </div>
      </div>

      <AddCompanyModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={addCompany}
        editingCompany={editingCompany}
      />
    </div>
  );
};

export default Companies;
