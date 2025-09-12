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
    clearSelections,
  } = useReport();

  const { user } = useAuth();

  useEffect(() => {
    if (user?.role === "clientadmin" && user?.companyId) {
      if (!selectedCompany) {
        handleCompanyChange(user.companyId._id);
      }
    }
  }, [user, handleCompanyChange, selectedCompany]);

  // Separate cards into regular and Project Analytics
  const getFilteredCards = () => {
    if (user.role === "clientadmin") {
      // For clientadmin: show all cards except settings-related ones and projectanalytics
      return reportCards.filter(
        (card) => !["projectanalytics"].includes(card.id)
      );
    } else {
      // For superadmin: show all cards except projectanalytics
      // The settings cards will be shown in a separate section
      return reportCards.filter(
        (card) => !["projectanalytics"].includes(card.id)
      );
    }
  };

  const regularCards = getFilteredCards();

  const projectAnalyticsCard = reportCards.find(
    (card) => card.id === "projectanalytics"
  );
  return (
    <div className="p-2 w-full mx-auto">
      {/* Dropdown Section */}
      <div className="flex justify-around mb-6">
        {/* Company Dropdown */}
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
        {/* Add a clear button when selections exist */}
        {(selectedCompany || selectedProject) && (
          <div className="flex items-end ml-auto mt-7">
            <button
              onClick={clearSelections}
              className="px-4 py-2 bg-red-400 text-white rounded-md text-sm shadow-sm hover:bg-red-600 transition-colors hover:cursor-pointer"
            >
              Clear Selections
            </button>
          </div>
        )}
      </div>

      {/* Cards Section - Only show when both company and project are selected */}
      {canShowReports && (
        <div className="mt-8">
          {/* Regular Cards Grid */}
          <div className="grid grid-cols-4 gap-4">
            {regularCards.map((card) => (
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
                    {console.log("card.name", card.name)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Analytics Card - Centered below all other cards */}
          {/* {user.role === "clientadmin" && projectAnalyticsCard && ( */}
          {/* //      <div className="mt-10"> */}
          {/* Project Analytics Main Card */}
          {/* <div className="flex w-full justify-center mb-6">
                <div
                  onClick={() => handleCardClick(projectAnalyticsCard.id)}
                  className={`
                    relative p-6 rounded-lg border-2 cursor-pointer 
                    transition-all duration-200 hover:shadow-lg hover:scale-105
                    ${projectAnalyticsCard.color}
                    hover:border-blue-400
                    w-1/3
                  `}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-3">
                      {projectAnalyticsCard.icon}
                    </div>
                    <div className="text-base font-medium text-gray-700">
                      {projectAnalyticsCard.name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )} */}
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
