import { useEffect } from "react";
import { ReportCtx } from "../contexts/ReportContext";

const useReport = () => {
  const ctx = ReportCtx();

  // Add error handling for context
  if (!ctx) {
    throw new Error("useReport must be used within a ReportContext Provider");
  }

  // Fetch companies when hook is first used
  useEffect(() => {
    if (
      ctx.companies &&
      ctx.companies.length === 0 &&
      !ctx.loading?.companies &&
      ctx.fetchCompanies
    ) {
      ctx.fetchCompanies();
    }
  }, []); // Empty dependency array - only run once on mount

  // Helper function to get selected company details
  const getSelectedCompanyDetails = () => {
    if (!ctx.selectedCompany || !ctx.companies) return null;
    return ctx.companies.find((company) => company._id === ctx.selectedCompany);
  };

  // Helper function to get selected project details
  const getSelectedProjectDetails = () => {
    if (!ctx.selectedProject || !ctx.projects) return null;
    return ctx.projects.find((project) => project._id === ctx.selectedProject);
  };

  // Helper function to reset selections
  const resetSelections = () => {
    if (ctx.handleCompanyChange && ctx.handleProjectChange) {
      ctx.handleCompanyChange("");
      ctx.handleProjectChange("");
    }
  };

  return {
    // Data
    companies: ctx.companies || [],
    projects: ctx.projects || [],
    selectedCompany: ctx.selectedCompany || "",
    selectedProject: ctx.selectedProject || "",

    // Loading states
    isLoadingCompanies: ctx.loading?.companies || false,
    isLoadingProjects: ctx.loading?.projects || false,

    // Error states
    companiesError: ctx.errors?.companies || null,
    projectsError: ctx.errors?.projects || null,

    // Actions
    handleCompanyChange: ctx.handleCompanyChange,
    handleProjectChange: ctx.handleProjectChange,
    fetchCompanies: ctx.fetchCompanies,
    fetchProjects: ctx.fetchProjects,
    resetSelections,

    // Helper functions
    getSelectedCompanyDetails,
    getSelectedProjectDetails,

    // Report data
    reportData: ctx.reportData,
    setReportData: ctx.setReportData,
  };
};

export default useReport;
