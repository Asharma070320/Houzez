import React, { useEffect } from "react";
import useReport from "../../hooks/useReport";
import { useAuth } from "../../contexts/AuthContext";

const Report = () => {
  const {
    companies,
    projects,
    selectedCompany,
    selectedProject,
    isLoadingCompanies,
    isLoadingProjects,
    companiesError,
    projectsError,
    reportCards,
    handleCompanyChange,
    handleProjectChange,
    handleCardClick,
    canShowReports,
    hasIncompleteSelection,
  } = useReport();

  const { user } = useAuth();

  useEffect(() => {
    if (user?.role === "clientadmin" && user?.companyId) {
      handleCompanyChange(user.companyId._id);
    }
  }, [user, handleCompanyChange]);
  return (
    <div className="p-2 w-full mx-auto">
      {/* Dropdown Section */}
      <div className="flex justify-around mb-6">
        {/* Company Dropdown */}
        {/* <div style={{ width: "40%" }}>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Company
          </label>
          (user?.role === "superadmin" &&
          <select
            id="company"
            value={selectedCompany}
            onChange={(e) => handleCompanyChange(e.target.value)}
            disabled={isLoadingCompanies}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {isLoadingCompanies ? "Loading companies..." : "Select a company"}
            </option>
            {companies.map((company) => (
              <option key={company._id} value={company._id}>
                {company.companyName} ({company.shortName})
              </option>
            ))}
          </select>
          {companiesError && (
            <p className="mt-1 text-sm text-red-600">{companiesError}</p>
          )}
        </div> */}
        {user?.role === "superadmin" && (
          <div style={{ width: "40%" }}>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Company
            </label>
            <select
              id="company"
              value={selectedCompany}
              onChange={(e) => handleCompanyChange(e.target.value)}
              disabled={isLoadingCompanies}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <option value="">
                {isLoadingCompanies
                  ? "Loading companies..."
                  : "Select a company"}
              </option>
              {companies.map((company) => (
                <option key={company._id} value={company._id}>
                  {company.companyName} ({company.shortName})
                </option>
              ))}
            </select>
            {companiesError && (
              <p className="mt-1 text-sm text-red-600">{companiesError}</p>
            )}
          </div>
        )}
        {/* Project Dropdown */}
        <div style={{ width: "40%" }}>
          <label
            htmlFor="project"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Project
          </label>
          <select
            id="project"
            value={selectedProject}
            onChange={(e) => handleProjectChange(e.target.value)}
            disabled={!selectedCompany || isLoadingProjects}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {!selectedCompany
                ? "First select a company"
                : isLoadingProjects
                ? "Loading projects..."
                : projects.length === 0
                ? "No projects available"
                : "Select a project"}
            </option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name} - {project.locationCode}
              </option>
            ))}
          </select>
          {projectsError && (
            <p className="mt-1 text-sm text-red-600">{projectsError}</p>
          )}
        </div>
      </div>

      {/* Cards Section - Only show when both company and project are selected */}
      {canShowReports && (
        <div className="mt-8">
          <div className="grid grid-cols-4 gap-4">
            {reportCards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`
                  relative p-4 rounded-lg border-2 cursor-pointer 
                  transition-all duration-200 hover:shadow-lg hover:scale-105
                  ${card.color}
                  hover:border-blue-400
                `}
              >
                {/* Card Content */}
                <div className="text-center">
                  <div className="text-2xl mb-2">{card.icon}</div>
                  <div className="text-sm font-medium text-gray-700 leading-tight break-words whitespace-normal text-center">
                    {card.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Helper text when selections are incomplete */}
      {hasIncompleteSelection && (
        <div className="mt-8 text-center">
          <div className="bg-red-50 border border-blue-200 rounded-lg p-6">
            <div className="text-red-600 mb-2">
              <svg
                className="w-12 h-12 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-red-800 mb-2">
              Select Company and Project
            </h3>
            <p className="text-red-600">
              Please select both a company and project to view available report
              categories.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Report;
