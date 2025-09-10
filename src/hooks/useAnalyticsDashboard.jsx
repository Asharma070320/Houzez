import { useState, useEffect } from "react";
import { useAnalyticsDashboard } from "../contexts/AnalyticsDashboardContext";
import { toast } from "react-hot-toast";
import { useParams } from "react-router";

const useAnalytics = () => {
  // const { projectId } = useParams();
  const analyticsCtx = useAnalyticsDashboard();

  const {
    projects,
    allProjects,
    filters,
    loading,
    error,
    setLoading,
    setError,
    fetchDashboardData,
    updateFilter,
    resetFilters,
    clearError,
  } = analyticsCtx;

  // UI State
  const [tableData, setTableData] = useState([]);
  const [statusCounts, setStatusCounts] = useState({
    open: 0,
    completed: 0,
    overDue: 0,
    closed: 0,
  });

  // Extract unique values for dropdown options
  const getUniqueCompanies = () => {
    const companies = allProjects
      .map((p) => p.company?.companyName)
      .filter(Boolean);
    return [...new Set(companies)];
  };

  const getUniqueLocations = () => {
    const locations = allProjects
      .map((p) => p.location?.address)
      .filter(Boolean);
    return [...new Set(locations)];
  };

  const getUniqueSubLocations = () => {
    const subLocations = allProjects.flatMap(
      (project) =>
        project.configs?.flatMap(
          (config) =>
            config.projectStructures?.map(
              (structure) => `${config.towerName} - ${structure.floorName}`
            ) || []
        ) || []
    );
    return [...new Set(subLocations)];
  };

  const getUniqueContributors = () => {
    const contributors = allProjects.flatMap(
      (project) =>
        project.contributors?.map(
          (contributor) => `${contributor.firstName} ${contributor.lastName}`
        ) || []
    );
    return [...new Set(contributors)];
  };

  const getUniqueInspectors = () => {
    const inspectors = allProjects.flatMap(
      (project) =>
        project.inspectors?.map(
          (inspector) => `${inspector.firstName} ${inspector.lastName}`
        ) || []
    );
    return [...new Set(inspectors)];
  };

  const getUniqueContractors = () => {
    const contractors = allProjects.flatMap(
      (project) =>
        project.contractors?.map((contractor) => contractor.name) || []
    );
    return [...new Set(contractors)];
  };

  const getUniqueTowerNames = () => {
    const towerNames = allProjects.flatMap(
      (project) => project.configs?.map((config) => config.towerName) || []
    );
    return [...new Set(towerNames)];
  };

  const getUniqueFloorNames = () => {
    const floorNames = allProjects.flatMap(
      (project) =>
        project.configs?.flatMap(
          (config) =>
            config.projectStructures?.map((structure) => structure.floorName) ||
            []
        ) || []
    );
    return [...new Set(floorNames)];
  };

  const getUniqueProjectTypes = () => {
    const projectTypes = allProjects.map((p) => p.projectType).filter(Boolean);
    return [...new Set(projectTypes)];
  };

  const getUniqueStatuses = () => {
    const statuses = allProjects.map((p) => p.status).filter(Boolean);
    return [...new Set(statuses)];
  };

  const getUniqueZipcodes = () => {
    const zipcodes = allProjects.map((p) => p.zipcode).filter(Boolean);
    return [...new Set(zipcodes)];
  };

  // Process projects data for table display
  useEffect(() => {
    if (projects && projects.length > 0) {
      // Transform project data into table rows
      const processedData = projects.flatMap((project) => {
        // For each project, create table rows based on its structure
        // This is a simplified example - you might need to adjust based on your actual data structure
        return (
          project.configs?.flatMap((config) =>
            config.projectStructures?.map((structure) => ({
              project: project.name,
              projectId: project._id,
              config: config.towerName,
              structure: structure.floorName,
              location: project.location?.address,
              subLocation: `${config.towerName} - ${structure.floorName}`,
              date: project.createdAt,
              creator: `${project.user?.firstName} ${project.user?.lastName}`,
              assignedTo:
                project.contributors?.length > 0
                  ? project.contributors
                      .map((c) => `${c.firstName} ${c.lastName}`)
                      .join(", ")
                  : "Not assigned",
              contractor: project.contractors?.[0]?.name || "No contractor",
              status: project.status,
              dueDate: "N/A", // You might need to calculate this
              delayedBy: "N/A", // You might need to calculate this
              link: `/projects/${project._id}`,
            }))
          ) || []
        );
      });

      setTableData(processedData);

      // Calculate status counts (placeholder - you'll need real data for this)
      const counts = {
        open: projects.filter((p) => p.status === "active").length,
        completed: projects.filter((p) => p.status === "completed").length,
        overDue: projects.filter((p) => p.status === "overdue").length,
        closed: projects.filter((p) => p.status === "closed").length,
      };
      setStatusCounts(counts);
    } else {
      setTableData([]);
      setStatusCounts({ open: 0, completed: 0, overDue: 0, closed: 0 });
    }
  }, [projects]);

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    updateFilter(filterName, value);
  };

  // Handle search with current filters
  const handleSearch = async () => {
    try {
      setLoading(true);
      clearError();

      // You might want to implement actual filtering logic here
      // For now, we'll just refetch the data
      await fetchDashboardData();

      toast.success("Filters applied successfully");
    } catch (error) {
      console.error("Error applying filters:", error);
      toast.error("Failed to apply filters");
    } finally {
      setLoading(false);
    }
  };

  // Handle reset filters
  const handleReset = () => {
    resetFilters();
    toast.success("Filters reset successfully");
  };

  // Refresh data
  const refreshData = async () => {
    try {
      await fetchDashboardData();
      toast.success("Data refreshed successfully");
    } catch (error) {
      console.error("Error refreshing data:", error);
      toast.error("Failed to refresh data");
    }
  };

  return {
    projects,
    tableData,
    statusCounts,
    filters,

    // State
    loading,
    error,

    // Actions
    handleFilterChange,
    handleSearch,
    handleReset,
    refreshData,
    clearError,

    // Utility functions
    getCompanyOptions: () => [
      { value: "All", label: "All Companies" },
      ...getUniqueCompanies().map((company) => ({
        value: company,
        label: company,
      })),
    ],

    getLocationOptions: () => [
      { value: "All", label: "All Locations" },
      ...getUniqueLocations().map((location) => ({
        value: location,
        label: location,
      })),
    ],

    getSubLocationOptions: () => [
      { value: "All", label: "All Sub-Locations" },
      ...getUniqueSubLocations().map((subLocation) => ({
        value: subLocation,
        label: subLocation,
      })),
    ],

    getContributorOptions: () => [
      { value: "All", label: "All Contributors" },
      ...getUniqueContributors().map((contributor) => ({
        value: contributor,
        label: contributor,
      })),
    ],

    getInspectorOptions: () => [
      { value: "All", label: "All Inspectors" },
      ...getUniqueInspectors().map((inspector) => ({
        value: inspector,
        label: inspector,
      })),
    ],

    getContractorOptions: () => [
      { value: "All", label: "All Contractors" },
      ...getUniqueContractors().map((contractor) => ({
        value: contractor,
        label: contractor,
      })),
    ],

    getTowerOptions: () => [
      { value: "All", label: "All Towers" },
      ...getUniqueTowerNames().map((tower) => ({
        value: tower,
        label: tower,
      })),
    ],

    getFloorOptions: () => [
      { value: "All", label: "All Floors" },
      ...getUniqueFloorNames().map((floor) => ({
        value: floor,
        label: floor,
      })),
    ],

    getProjectTypeOptions: () => [
      { value: "All", label: "All Project Types" },
      ...getUniqueProjectTypes().map((type) => ({
        value: type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
      })),
    ],

    getStatusOptions: () => [
      { value: "All Statuses", label: "All Statuses" },
      ...getUniqueStatuses().map((status) => ({
        value: status,
        label: status.charAt(0).toUpperCase() + status.slice(1),
      })),
    ],

    getSeverityOptions: () => [
      { value: "All Severities", label: "All Severities" },
      { value: "High", label: "High" },
      { value: "Medium", label: "Medium" },
      { value: "Low", label: "Low" },
    ],

    getZipcodeOptions: () => [
      { value: "All", label: "All Zipcodes" },
      ...getUniqueZipcodes().map((zipcode) => ({
        value: zipcode,
        label: zipcode,
      })),
    ],

    getAutoFailOptions: () => [
      { value: "All", label: "All" },
      { value: "Yes", label: "Yes" },
      { value: "No", label: "No" },
    ],

    getActivityOptions: () => [
      { value: "All", label: "All Activities" },
      { value: "Active", label: "Active" },
      { value: "Inactive", label: "Inactive" },
      { value: "Completed", label: "Completed" },
    ],

    getCustomFieldsOptions: () => [
      { value: "All", label: "All Custom Fields" },
      // Add custom fields as needed based on your data structure
    ],
  };
};

export default useAnalytics;
