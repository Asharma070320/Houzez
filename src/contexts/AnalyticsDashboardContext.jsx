import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import { LogIn } from "lucide-react";
import { useParams } from "react-router";

export const AnalyticsDashboardContext = createContext({});

const AnalyticsDashboardContextProvider = ({ children }) => {
  const { projectId } = useParams();

  console.log({ projectId });

  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: "All Statuses",
    severity: "All Severities",
    dateFrom: "",
    dateTo: "",
    company: "All",
    qmsSection: "All",
    contributorInspector: "All",
    personSeen: "All",
    location: "All",
    subLocation: "All",
    autoFail: "All",
    activity: "All",
    customFields: "All",
  });

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (filters.status !== "All Statuses") {
        params.status = filters.status;
      }
      if (filters.severity !== "All Severities") {
        params.severity = filters.severity;
      }
      const res = await authApi.get(
        `client/project/dashboard?projectId=${projectId}`,
        { params }
      );
      console.log({ res });

      if (res.success) {
        setProjects(res.data?.projects);
        setFilteredProjects(res.data?.projects || []);
      }
    } catch (err) {
      console.error("Error fetching analytics dashboard data:", err);
      const errorMessage =
        err.response?.message ||
        err.message ||
        "Failed to fetch analytics data";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const applyFilters = (projectsData, currentFilters) => {
    let filtered = [...projectsData];

    // Status filter
    if (currentFilters.status !== "All Statuses") {
      filtered = filtered.filter(
        (project) =>
          project.status?.toLowerCase() === currentFilters.status.toLowerCase()
      );
    }

    // Company filter
    if (currentFilters.company !== "All") {
      filtered = filtered.filter(
        (project) => project.company?.companyName === currentFilters.company
      );
    }

    // Location filter
    if (currentFilters.location !== "All") {
      filtered = filtered.filter((project) =>
        project.location?.address?.includes(currentFilters.location)
      );
    }

    // Date range filter
    if (currentFilters.dateFrom && currentFilters.dateTo) {
      const fromDate = new Date(currentFilters.dateFrom);
      const toDate = new Date(currentFilters.dateTo);

      filtered = filtered.filter((project) => {
        const projectDate = new Date(project.createdAt);
        return projectDate >= fromDate && projectDate <= toDate;
      });
    }

    // Sub-location filter (configs and projectStructures)
    if (currentFilters.subLocation !== "All") {
      filtered = filtered.filter((project) =>
        project.configs?.some((config) =>
          config.projectStructures?.some(
            (structure) =>
              structure.floorName === currentFilters.subLocation ||
              config.towerName === currentFilters.subLocation
          )
        )
      );
    }

    return filtered;
  };

  // Update filters
  const updateFilter = (filterName, value) => {
    setFilters((prev) => {
      const newFilters = {
        ...prev,
        [filterName]: value,
      };

      // Apply filters immediately when they change
      const filtered = applyFilters(projects, newFilters);
      setFilteredProjects(filtered);

      return newFilters;
    });
  };

  // Reset all filters to default
  const resetFilters = () => {
    setFilters({
      status: "All Statuses",
      severity: "All Severities",
      dateFrom: "",
      dateTo: "",
      company: "All",
      qmsSection: "All",
      contributorInspector: "All",
      personSeen: "All",
      location: "All",
      subLocation: "All",
      autoFail: "All",
      activity: "All",
      customFields: "All",
    });
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchDashboardData();
  };

  // Load data on mount
  useEffect(() => {
    fetchDashboardData();
  }, [filters]);
  console.log({ projects });

  const values = {
    // Data
    filters,
    projects: filteredProjects,
    allProjects: projects,

    // State
    loading,
    error,

    // Functions
    fetchDashboardData,
    updateFilter,
    resetFilters,
    retryFetch,
    clearError,
    filteredProjects,

    // State setters
    setProjects,
    setLoading,
    setError,
  };

  return (
    <AnalyticsDashboardContext.Provider value={values}>
      {children}
    </AnalyticsDashboardContext.Provider>
  );
};

export const useAnalyticsDashboard = () =>
  useContext(AnalyticsDashboardContext);

export default AnalyticsDashboardContextProvider;
