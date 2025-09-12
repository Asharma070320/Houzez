import { useEffect, useCallback } from "react";
import { ReportCtx } from "../contexts/ReportContext";
import { authApi } from "../api/axiosConfig";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

const STORAGE_KEYS = {
  SELECTED_COMPANY: "selectedCompany",
  SELECTED_PROJECT: "selectedProject",
};

const useReport = () => {
  const ctx = ReportCtx();

  const {
    reportData,
    setReportData,
    companies,
    setCompanies,
    projects,
    setProjects,
    selectedCompany,
    setSelectedCompany,
    selectedProject,
    setSelectedProject,
    loading,
    setLoading,
    errors,
    setErrors,
  } = ctx;
  const navigate = useNavigate();
  const { user } = useAuth();
  console.log("user.role", user.role);

  // Fetch companies
  const fetchCompanies = useCallback(async () => {
    setLoading((prev) => ({ ...prev, companies: true }));
    setErrors((prev) => ({ ...prev, companies: null }));

    try {
      const response = await authApi.get("client/report/companies");
      console.log("companies", { response });
      const data = response?.data;

      if (response.success) {
        setCompanies(data);
      } else {
        setErrors((prev) => ({
          ...prev,
          companies: data.message || "Failed to fetch companies",
        }));
      }
    } catch (error) {
      console.error("Error fetching companies:", error);
      setErrors((prev) => ({
        ...prev,
        companies: "Failed to fetch companies",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, companies: false }));
    }
  }, [setLoading, setErrors, setCompanies]);

  // Fetch projects by company ID
  const fetchProjects = useCallback(
    async (companyId) => {
      if (!companyId) {
        setProjects([]);
        setSelectedProject("");
        return;
      }

      setLoading((prev) => ({ ...prev, projects: true }));
      setErrors((prev) => ({ ...prev, projects: null }));

      try {
        const response = await authApi.get(
          `client/report/project/${companyId}`
        );
        console.log({ response });
        const data = response.data;

        if (response.success) {
          setProjects(data);
        } else {
          setErrors((prev) => ({
            ...prev,
            projects: data.message || "Failed to fetch projects",
          }));
          setProjects([]);
        }
      } catch (error) {
        console.error("Error fetching projects:", error);
        setErrors((prev) => ({
          ...prev,
          projects: "Failed to fetch projects",
        }));
        setProjects([]);
      } finally {
        setLoading((prev) => ({ ...prev, projects: false }));
      }
    },
    [setLoading, setErrors, setProjects, setSelectedProject]
  );

  useEffect(() => {
    const savedCompany = localStorage.getItem(STORAGE_KEYS.SELECTED_COMPANY);
    const savedProject = localStorage.getItem(STORAGE_KEYS.SELECTED_PROJECT);

    if (savedCompany) {
      setSelectedCompany(savedCompany);
      fetchProjects(savedCompany);
    }

    if (savedProject && savedCompany) {
      setSelectedProject(savedProject);
    }
  }, []);

  useEffect(() => {
    if (selectedCompany) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_COMPANY, selectedCompany);
    }
  }, [selectedCompany]);

  useEffect(() => {
    if (selectedProject) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_PROJECT, selectedProject);
    }
  }, [selectedProject]);

  // Handle company selection
  const handleCompanyChange = useCallback(
    (companyId) => {
      setSelectedCompany(companyId);

      if (!user?.role === "clientadmin") {
        setSelectedProject(""); // Reset project selection
        console.log("inside company change");

        localStorage.removeItem(STORAGE_KEYS.SELECTED_PROJECT);
      }
      fetchProjects(companyId);
    },
    [setSelectedCompany, setSelectedProject, fetchProjects]
  );
  const clearSelections = useCallback(() => {
    setSelectedCompany("");
    setSelectedProject("");
    localStorage.removeItem(STORAGE_KEYS.SELECTED_COMPANY);
    localStorage.removeItem(STORAGE_KEYS.SELECTED_PROJECT);
    setProjects([]);
  }, [setSelectedCompany, setSelectedProject, setProjects]);
  // Handle project selection
  const handleProjectChange = useCallback(
    (projectId) => {
      setSelectedProject(projectId);
    },
    [setSelectedProject]
  );

  // Auto-fetch companies on mount
  useEffect(() => {
    if (companies.length === 0 && !loading.companies) {
      fetchCompanies();
    }
  }, [companies.length, loading.companies, fetchCompanies]);

  // Helper function to get selected company details
  const getSelectedCompanyDetails = useCallback(() => {
    if (!selectedCompany || !companies.length) return null;
    return companies.find((company) => company._id === selectedCompany);
  }, [selectedCompany, companies]);

  // Helper function to get selected project details
  const getSelectedProjectDetails = useCallback(() => {
    if (!selectedProject || !projects.length) return null;
    return projects.find((project) => project._id === selectedProject);
  }, [selectedProject, projects]);

  // Helper function to reset selections
  const resetSelections = useCallback(() => {
    setSelectedCompany("");
    setSelectedProject("");
    setProjects([]);
  }, [setSelectedCompany, setSelectedProject, setProjects]);

  // Card data for different report types
  // const reportCards = [
  //   {
  //     id: "socm",
  //     name: "SOCM",
  //     icon: "📊",
  //     count: 78,
  //     color: "bg-purple-100 border-purple-200",
  //   },
  //   {
  //     id: "ncr",
  //     name: "NCR",
  //     icon: "📋",
  //     count: 5,
  //     color: "bg-blue-100 border-blue-200",
  //   },
  //   {
  //     id: "wir",
  //     name: "WIR",
  //     icon: "📅",
  //     count: 9,
  //     color: "bg-red-100 border-red-200",
  //   },
  //   {
  //     id: "mir",
  //     name: "MIR",
  //     icon: "☁️",
  //     count: 11,
  //     color: "bg-cyan-100 border-cyan-200",
  //   },
  //   {
  //     id: "mar",
  //     name: "MAR",
  //     icon: "💡",
  //     count: null,
  //     color: "bg-gray-100 border-gray-200",
  //   },
  //   // {
  //   //   id: "wms",
  //   //   name: "WMS",
  //   //   icon: "📦",
  //   //   count: null,
  //   //   color: "bg-yellow-100 border-yellow-200",
  //   // },
  //   {
  //     id: "learning",
  //     name: "Learnings",
  //     icon: "💡",
  //     count: null,
  //     color: "bg-yellow-100 border-yellow-200",
  //   },
  //   {
  //     id: "concrete",
  //     name: "Concrete",
  //     icon: "💡",
  //     count: null,
  //     color: "bg-yellow-100 border-red-200",
  //   },
  //   {
  //     id: "goodpractice",
  //     name: "GoodPractices",
  //     icon: "💡",
  //     count: null,
  //     color: "bg-yellow-100 border-red-200",
  //   },
  //   {
  //     id: "qualityissue",
  //     name: "QualityIssue",
  //     icon: "💡",
  //     count: null,
  //     color: "bg-yellow-100 border-red-200",
  //   },
  //   {
  //     id: "training",
  //     name: "Training Records",
  //     icon: "☁️",
  //     count: null,
  //     color: "bg-yellow-100 border-red-200",
  //   },
  // ];
  const reportCards = [
    {
      id: "socm",
      name: "SOCM",
      icon: "📊",
      count: null,
      color:
        "bg-purple-100 border-purple-200 text-purple-700 hover:border-purple-600",
    },
    {
      id: "ncr",
      name: "NCR",
      icon: "📋",
      count: null,
      color: "bg-blue-100 border-blue-200 text-blue-700 hover:border-blue-600",
    },
    {
      id: "wir",
      name: "WIR",
      icon: "📅",
      count: null,
      color: "bg-red-100 border-red-200 text-red-700 hover:border-red-600",
    },
    {
      id: "mir",
      name: "MIR",
      icon: "☁️",
      count: null,
      color: "bg-cyan-100 border-cyan-200 text-cyan-700 hover:border-cyan-600",
    },
    {
      id: "mar",
      name: "MAR",
      icon: "💡",
      count: null,
      color: "bg-gray-100 border-gray-200 text-gray-700 hover:border-gray-600",
    },
    {
      id: "learning",
      name: "Learnings",
      icon: "📘",
      count: null,
      color:
        "bg-yellow-100 border-yellow-300 text-yellow-700 hover:border-yellow-600",
    },
    {
      id: "concrete",
      name: "Concrete",
      icon: "🧱",
      count: null,
      color:
        "bg-green-100 border-green-300 text-green-700 hover:border-green-600",
    },
    {
      id: "goodpractice",
      name: "Good Practices",
      icon: "✅",
      count: null,
      color:
        "bg-indigo-100 border-indigo-300 text-indigo-700 hover:border-indigo-600",
    },
    {
      id: "qualityissue",
      name: "Quality Issue",
      icon: "⚠️",
      count: null,
      color: "bg-pink-100 border-pink-300 text-pink-700 hover:border-pink-600",
    },
    {
      id: "training",
      name: "Training Records",
      icon: "🎓",
      count: null,
      color: "bg-teal-100 border-teal-300 text-teal-700 hover:border-teal-600",
    },
  ];

  if (user.role === "clientadmin") {
    reportCards.push({
      id: "projectanalytics",
      name: "Project Analytics",
      icon: "📋",
      count: null,
      color: "bg-red-200 border-red-400 text-red-700 hover:border-red-600",
    });
  }

  // Handle card click
  const handleCardClick = useCallback(
    (cardId) => {
      if (cardId === "socm" && selectedProject) {
        navigate(`/qms/${selectedProject}/socm`);
      }
      if (cardId === "ncr" && selectedProject) {
        navigate(`/qms/${selectedProject}/ncr`);
      }
      if (cardId === "wir" && selectedProject) {
        navigate(`/qms/${selectedProject}/wir`, { state: { selectedCompany } });
      }
      if (cardId === "mir" && selectedProject) {
        navigate(`/qms/${selectedProject}/mir`, { state: { selectedCompany } });
      }
      if (cardId === "mar" && selectedProject) {
        navigate(`/qms/${selectedProject}/mar`);
      }
      if (cardId === "wms" && selectedProject) {
        navigate(`/qms/${selectedProject}/wms`);
      }
      if (cardId === "learning" && selectedProject) {
        navigate(`/qms/${selectedProject}/learnings`);
      }
      if (cardId === "concrete" && selectedProject) {
        navigate(`/qms/${selectedProject}/concrete`);
      }
      if (cardId === "goodpractice" && selectedProject) {
        navigate(`/qms/${selectedProject}/goodpractices`);
      }
      if (cardId === "qualityissue" && selectedProject) {
        navigate(`/qms/${selectedProject}/qualityissue`);
      }
      if (cardId === "training" && selectedProject) {
        navigate(`/qms/${selectedProject}/trainingrecords`);
      }
      if (cardId === "projectanalytics" && selectedProject) {
        navigate(`/qms/analyticsdashboard/${selectedProject}`);
      }
      // You can add more cases for other report cards here
    },
    [navigate, selectedProject]
  );

  return {
    // Data
    companies: companies || [],
    projects: projects || [],
    selectedCompany: selectedCompany || "",
    selectedProject: selectedProject || "",
    reportData,
    reportCards,

    // Loading states
    isLoadingCompanies: loading?.companies || false,
    isLoadingProjects: loading?.projects || false,

    // Error states
    companiesError: errors?.companies || null,
    projectsError: errors?.projects || null,

    // Actions
    fetchCompanies,
    fetchProjects,
    handleCompanyChange,
    handleProjectChange,
    handleCardClick,
    resetSelections,
    setReportData,

    // Helper functions
    getSelectedCompanyDetails,
    getSelectedProjectDetails,

    // Computed values
    canShowReports: selectedCompany && selectedProject,
    hasIncompleteSelection: !selectedCompany || !selectedProject,
    clearSelections,
  };
};

export default useReport;
