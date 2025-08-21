import React, { useEffect } from "react";
import { ReportCtx } from "../../contexts/ReportContext";

const Report = () => {
  const ctx = ReportCtx();

  // Check if context exists
  if (!ctx) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <p className="text-red-700">
          Error: Report component must be wrapped with ReportContext Provider.
        </p>
      </div>
    );
  }

  // Destructure with default values
  const {
    companies = [],
    projects = [],
    selectedCompany = "",
    selectedProject = "",
    loading = { companies: false, projects: false },
    errors = { companies: null, projects: null },
    fetchCompanies,
    handleCompanyChange,
    handleProjectChange,
  } = ctx;

  // Fetch companies on mount
  useEffect(() => {
    if (companies.length === 0 && !loading.companies && fetchCompanies) {
      fetchCompanies();
    }
  }, []); // Empty dependency array - only run once on mount

  return (
    <div className="p-2 w-full mx-auto">
      <div className="flex justify-around">
        {/* Company Dropdown */}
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
            onChange={(e) =>
              handleCompanyChange && handleCompanyChange(e.target.value)
            }
            disabled={loading.companies}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {loading.companies ? "Loading companies..." : "Select a company"}
            </option>
            {companies.map((company) => (
              <option key={company._id} value={company._id}>
                {company.companyName} ({company.shortName})
              </option>
            ))}
          </select>
          {errors.companies && (
            <p className="mt-1 text-sm text-red-600">{errors.companies}</p>
          )}
        </div>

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
            onChange={(e) =>
              handleProjectChange && handleProjectChange(e.target.value)
            }
            disabled={!selectedCompany || loading.projects}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {!selectedCompany
                ? "First select a company"
                : loading.projects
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
          {errors.projects && (
            <p className="mt-1 text-sm text-red-600">{errors.projects}</p>
          )}
        </div>
      </div>

      {/* Display selected values */}
      {(selectedCompany || selectedProject) && (
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Selected:</h3>
          {selectedCompany && (
            <p className="text-sm text-gray-600">
              <strong>Company:</strong>{" "}
              {companies.find((c) => c._id === selectedCompany)?.companyName ||
                selectedCompany}
            </p>
          )}
          {selectedProject && (
            <p className="text-sm text-gray-600">
              <strong>Project:</strong>{" "}
              {projects.find((p) => p._id === selectedProject)?.name ||
                selectedProject}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Report;
