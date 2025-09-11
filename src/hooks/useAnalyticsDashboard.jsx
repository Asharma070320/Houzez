// import { useState, useEffect } from "react";
// import { useAnalyticsDashboard } from "../contexts/AnalyticsDashboardContext";
// import { toast } from "react-hot-toast";
// import { useParams } from "react-router";

// const useAnalytics = () => {
//   const analyticsCtx = useAnalyticsDashboard();

//   const {
//     projects,
//     allProjects,
//     filters,
//     loading,
//     error,
//     setLoading,
//     setError,
//     fetchDashboardData,
//     updateFilter,
//     clearError,
//     resetFilters,
//     searchWithFilters, // New function from context
//   } = analyticsCtx;

//   // UI State
//   const [tableData, setTableData] = useState([]);
//   const [statusCounts, setStatusCounts] = useState({
//     open: 0,
//     completed: 0,
//     overDue: 0,
//     closed: 0,
//   });
//   const [isLocationSelected, setIsLocationSelected] = useState(false);

//   // Extract unique values for dropdown options
//   const getUniqueCompanies = () => {
//     const companies = projects
//       .map((p) => p.company?.companyName)
//       .filter(Boolean);
//     return [...new Set(companies)];
//   };

//   const getUniqueLocations = () => {
//     const locations = projects.flatMap(
//       (project) => project.configs?.map((config) => config.towerName) || []
//     );
//     return [...new Set(locations)];
//   };

//   const getUniqueSubLocations = () => {
//     const subLocations = projects.flatMap(
//       (project) =>
//         project.configs?.flatMap(
//           (config) =>
//             config.projectStructures?.map(
//               (structure) => `${config.towerName} - ${structure.floorName}`
//             ) || []
//         ) || []
//     );
//     return [...new Set(subLocations)];
//   };

//   const getUniqueContributors = () => {
//     const contributors = projects.flatMap(
//       (project) =>
//         project.contributors?.map(
//           (contributor) => `${contributor.firstName} ${contributor.lastName}`
//         ) || []
//     );
//     return [...new Set(contributors)];
//   };

//   const getUniqueInspectors = () => {
//     const inspectors = projects.flatMap(
//       (project) =>
//         project.inspectors?.map(
//           (inspector) => `${inspector.firstName} ${inspector.lastName}`
//         ) || []
//     );
//     return [...new Set(inspectors)];
//   };

//   const getUniqueContractors = () => {
//     const contractors = projects.flatMap(
//       (project) =>
//         project.contractors?.map((contractor) => contractor.name) || []
//     );
//     return [...new Set(contractors)];
//   };

//   const getUniqueFloorNames = () => {
//     const floorNames = projects.flatMap(
//       (project) =>
//         project.configs?.flatMap(
//           (config) =>
//             config.projectStructures?.map((structure) => structure.floorName) ||
//             []
//         ) || []
//     );
//     return [...new Set(floorNames)];
//   };

//   const getUniqueProjectTypes = () => {
//     const projectTypes = projects.map((p) => p.projectType).filter(Boolean);
//     return [...new Set(projectTypes)];
//   };

//   const getUniqueStatuses = () => {
//     const statuses = projects.map((p) => p.status).filter(Boolean);
//     return [...new Set(statuses)];
//   };

//   const getUniqueZipcodes = () => {
//     const zipcodes = projects.map((p) => p.zipcode).filter(Boolean);
//     return [...new Set(zipcodes)];
//   };

//   // Process projects data for table display
//   // Modified section of useAnalytics hook - replace the existing useEffect that processes projects data

//   // useEffect(() => {
//   //   if (projects && projects.length > 0) {
//   //     // Transform project data into table rows with Cartesian product for assignedTo
//   //     const processedData = projects.flatMap((project) => {
//   //       // Get all contributors for this project
//   //       const contributors =
//   //         project.contributors && project.contributors.length > 0
//   //           ? project.contributors
//   //           : [null]; // Use null for projects with no contributors
//   //       const contractors =
//   //         project.contractors && project.contractors.length > 0
//   //           ? project.contractors
//   //           : [null];
//   //       // Create Cartesian product: each config × each structure × each contributor
//   //       return (
//   //         project.configs?.flatMap(
//   //           (config) =>
//   //             config.projectStructures?.flatMap((structure) =>
//   //               contributors.map((contributor) => ({
//   //                 project: project.name,
//   //                 projectId: project._id,
//   //                 config: config.towerName,
//   //                 structure: structure.floorName,
//   //                 location: project.location?.address,
//   //                 subLocation: `${config.towerName} - ${structure.floorName}`,
//   //                 date: project.createdAt,
//   //                 creator: `${project.user?.firstName} ${project.user?.lastName}`,
//   //                 assignedTo: contributor
//   //                   ? `${contributor.firstName} ${contributor.lastName}`
//   //                   : "Not assigned",
//   //                 assignedToId: contributor?._id || null,
//   //                 contractor: contractor ? contractor.name : "No contractor",
//   //                 status: project.status,
//   //                 dueDate: "N/A", // You might need to calculate this
//   //                 delayedBy: "N/A", // You might need to calculate this
//   //                 link: `/projects/${project._id}`,
//   //               }))
//   //             ) || []
//   //         ) || []
//   //       );
//   //     });

//   //     setTableData(processedData);

//   //     // Calculate status counts (this remains the same as it's based on projects, not the expanded rows)
//   //     const counts = {
//   //       open: projects.filter((p) => p.status === "active").length,
//   //       completed: projects.filter((p) => p.status === "completed").length,
//   //       overDue: projects.filter((p) => p.status === "overdue").length,
//   //       closed: projects.filter((p) => p.status === "closed").length,
//   //     };
//   //     setStatusCounts(counts);
//   //   } else {
//   //     setTableData([]);
//   //     setStatusCounts({ open: 0, completed: 0, overDue: 0, closed: 0 });
//   //   }
//   // }, [projects]);
//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       // Transform project data into table rows with Cartesian product for assignedTo
//       const processedData = projects.flatMap((project) => {
//         // Get all contributors for this project
//         const contributors =
//           project.contributors && project.contributors.length > 0
//             ? project.contributors
//             : [null]; // Use null for projects with no contributors

//         // Get all contractors for this project
//         const contractors =
//           project.contractors && project.contractors.length > 0
//             ? project.contractors
//             : [null]; // Use null for projects with no contractors

//         // Create Cartesian product: each config × each structure × each contributor × each contractor
//         return (
//           project.configs?.flatMap(
//             (config) =>
//               config.projectStructures?.flatMap((structure) =>
//                 contributors.flatMap((contributor) =>
//                   contractors.map((contractor) => ({
//                     project: project.name,
//                     projectId: project._id,
//                     config: config.towerName,
//                     structure: structure.floorName,
//                     location: project.location?.address,
//                     subLocation: `${config.towerName} - ${structure.floorName}`,
//                     date: project.createdAt,
//                     creator: `${project.user?.firstName} ${project.user?.lastName}`,
//                     assignedTo: contributor
//                       ? `${contributor.firstName} ${contributor.lastName}`
//                       : "Not assigned",
//                     assignedToId: contributor?._id || null,
//                     contractor: contractor ? contractor.name : "No contractor",
//                     contractorId: contractor?._id || null, // Add contractor ID for filtering
//                     status: project.status,
//                     dueDate: "N/A", // You might need to calculate this
//                     delayedBy: "N/A", // You might need to calculate this
//                     link: `/projects/${project._id}`,
//                   }))
//                 )
//               ) || []
//           ) || []
//         );
//       });

//       setTableData(processedData);

//       // Calculate status counts (this remains the same as it's based on projects, not the expanded rows)
//       const counts = {
//         open: projects.filter((p) => p.status === "active").length,
//         completed: projects.filter((p) => p.status === "completed").length,
//         overDue: projects.filter((p) => p.status === "overdue").length,
//         closed: projects.filter((p) => p.status === "closed").length,
//       };
//       setStatusCounts(counts);
//     } else {
//       setTableData([]);
//       setStatusCounts({ open: 0, completed: 0, overDue: 0, closed: 0 });
//     }
//   }, [projects]);
//   // Handle filter changes (doesn't trigger API call automatically)
//   const handleFilterChange = (filterName, value) => {
//     updateFilter(filterName, value);
//   };

//   // Handle search with current filters (triggers API call)
//   const handleSearch = async () => {
//     console.log("handleSearch called with filters:", filters);

//     try {
//       setLoading(true);
//       clearError();

//       // Use the new searchWithFilters function that sends all filters as API params
//       await searchWithFilters();

//       toast.success("Filters applied successfully");
//     } catch (error) {
//       console.error("Error applying filters:", error);
//       toast.error("Failed to apply filters");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle reset filters
//   const handleReset = async () => {
//     resetFilters();
//     setIsLocationSelected(false);

//     try {
//       await fetchDashboardData(true);
//       toast.success("Filters reset successfully");
//     } catch (error) {
//       console.error("Error resetting filters:", error);
//       toast.error("Failed to reset filters");
//     }
//     // After resetting filters, fetch data without filters
//   };

//   // Refresh data
//   const refreshData = async () => {
//     try {
//       await fetchDashboardData();
//       toast.success("Data refreshed successfully");
//     } catch (error) {
//       console.error("Error refreshing data:", error);
//       toast.error("Failed to refresh data");
//     }
//   };

//   return {
//     projects,
//     tableData,
//     statusCounts,
//     filters,

//     // State
//     loading,
//     error,
//     isLocationSelected,
//     setIsLocationSelected,

//     // Actions
//     handleFilterChange,
//     handleSearch,
//     handleReset,
//     refreshData,
//     clearError,

//     // Utility functions for dropdown options
//     getCompanyOptions: () => [
//       { value: "All", label: "All Companies" },
//       ...getUniqueCompanies().map((company) => ({
//         value: company,
//         label: company,
//       })),
//     ],

//     getLocationOptions: () => [
//       { value: "All", label: "All Locations" },
//       ...getUniqueLocations().map((location) => ({
//         value: location,
//         label: location,
//       })),
//     ],

//     getSubLocationOptions: () => [
//       { value: "All", label: "All Sub-Locations" },
//       ...getUniqueSubLocations().map((subLocation) => ({
//         value: subLocation,
//         label: subLocation,
//       })),
//     ],

//     getContributorOptions: () => [
//       { value: "All", label: "All Contributors" },
//       ...getUniqueContributors().map((contributor) => ({
//         value: contributor,
//         label: contributor,
//       })),
//     ],

//     getInspectorOptions: () => [
//       { value: "All", label: "All Inspectors" },
//       ...getUniqueInspectors().map((inspector) => ({
//         value: inspector,
//         label: inspector,
//       })),
//     ],

//     getContractorOptions: () => [
//       { value: "All", label: "All Contractors" },
//       ...getUniqueContractors().map((contractor) => ({
//         value: contractor,
//         label: contractor,
//       })),
//     ],

//     getFloorOptions: () => [
//       { value: "All", label: "All Floors" },
//       ...getUniqueFloorNames().map((floor) => ({
//         value: floor,
//         label: floor,
//       })),
//     ],

//     getProjectTypeOptions: () => [
//       { value: "All", label: "All Project Types" },
//       ...getUniqueProjectTypes().map((type) => ({
//         value: type,
//         label: type.charAt(0).toUpperCase() + type.slice(1),
//       })),
//     ],

//     getStatusOptions: () => [
//       { value: "All Statuses", label: "All Statuses" },
//       ...getUniqueStatuses().map((status) => ({
//         value: status,
//         label: status.charAt(0).toUpperCase() + status.slice(1),
//       })),
//     ],

//     getSeverityOptions: () => [
//       { value: "All Severities", label: "All Severities" },
//       { value: "High", label: "High" },
//       { value: "Medium", label: "Medium" },
//       { value: "Low", label: "Low" },
//     ],

//     getZipcodeOptions: () => [
//       { value: "All", label: "All Zipcodes" },
//       ...getUniqueZipcodes().map((zipcode) => ({
//         value: zipcode,
//         label: zipcode,
//       })),
//     ],

//     getAutoFailOptions: () => [
//       { value: "All", label: "All" },
//       { value: "Yes", label: "Yes" },
//       { value: "No", label: "No" },
//     ],

//     getActivityOptions: () => [
//       { value: "All", label: "All Activities" },
//       { value: "Active", label: "Active" },
//       { value: "Inactive", label: "Inactive" },
//       { value: "Completed", label: "Completed" },
//     ],

//     getCustomFieldsOptions: () => [
//       { value: "All", label: "All Custom Fields" },
//       // Add custom fields as needed based on your data structure
//     ],
//   };
// };

// export default useAnalytics;
import { useState, useEffect } from "react";
import { useAnalyticsDashboard } from "../contexts/AnalyticsDashboardContext";
import { toast } from "react-hot-toast";

const useAnalytics = () => {
  const analyticsCtx = useAnalyticsDashboard();

  const {
    projects,
    allProjects,
    filters,
    loading,
    searchLoading,
    error,
    currentPage,
    totalPages,
    itemsPerPage,
    totalCount,
    searchTerm,
    setLoading,
    setError,
    fetchDashboardData,
    updateFilter,
    clearError,
    resetFilters,
    searchWithFilters,
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
  } = analyticsCtx;

  // UI State
  const [tableData, setTableData] = useState([]);
  const [statusCounts, setStatusCounts] = useState({
    open: 0,
    completed: 0,
    overDue: 0,
    closed: 0,
  });
  const [isLocationSelected, setIsLocationSelected] = useState(false);

  // Extract unique values for dropdown options
  const getUniqueCompanies = () => {
    const companies = projects
      .map((p) => p.company?.companyName)
      .filter(Boolean);
    return [...new Set(companies)];
  };

  const getUniqueLocations = () => {
    const locations = projects.flatMap(
      (project) => project.configs?.map((config) => config.towerName) || []
    );
    return [...new Set(locations)];
  };

  const getUniqueSubLocations = () => {
    const subLocations = projects.flatMap(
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
    const contributors = projects.flatMap(
      (project) =>
        project.contributors?.map(
          (contributor) => `${contributor.firstName} ${contributor.lastName}`
        ) || []
    );
    return [...new Set(contributors)];
  };

  const getUniqueInspectors = () => {
    const inspectors = projects.flatMap(
      (project) =>
        project.inspectors?.map(
          (inspector) => `${inspector.firstName} ${inspector.lastName}`
        ) || []
    );
    return [...new Set(inspectors)];
  };

  const getUniqueContractors = () => {
    const contractors = projects.flatMap(
      (project) =>
        project.contractors?.map((contractor) => contractor.name) || []
    );
    return [...new Set(contractors)];
  };

  const getUniqueFloorNames = () => {
    const floorNames = projects.flatMap(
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
    const projectTypes = projects.map((p) => p.projectType).filter(Boolean);
    return [...new Set(projectTypes)];
  };

  const getUniqueStatuses = () => {
    const statuses = projects.map((p) => p.status).filter(Boolean);
    return [...new Set(statuses)];
  };

  const getUniqueZipcodes = () => {
    const zipcodes = projects.map((p) => p.zipcode).filter(Boolean);
    return [...new Set(zipcodes)];
  };

  // Process projects data for table display
  useEffect(() => {
    if (projects && projects.length > 0) {
      // Transform project data into table rows with Cartesian product for assignedTo
      const processedData = projects.flatMap((project) => {
        // Get all contributors for this project
        const contributors =
          project.contributors && project.contributors.length > 0
            ? project.contributors
            : [null]; // Use null for projects with no contributors

        // Get all contractors for this project
        const contractors =
          project.contractors && project.contractors.length > 0
            ? project.contractors
            : [null]; // Use null for projects with no contractors

        // Create Cartesian product: each config × each structure × each contributor × each contractor
        return (
          project.configs?.flatMap(
            (config) =>
              config.projectStructures?.flatMap((structure) =>
                contributors.flatMap((contributor) =>
                  contractors.map((contractor) => ({
                    project: project.name,
                    projectId: project._id,
                    config: config.towerName,
                    structure: structure.floorName,
                    location: project.location?.address,
                    subLocation: `${config.towerName} - ${structure.floorName}`,
                    date: project.createdAt,
                    creator: `${project.user?.firstName} ${project.user?.lastName}`,
                    assignedTo: contributor
                      ? `${contributor.firstName} ${contributor.lastName}`
                      : "Not assigned",
                    assignedToId: contributor?._id || null,
                    contractor: contractor ? contractor.name : "No contractor",
                    contractorId: contractor?._id || null,
                    status: project.status,
                    dueDate: "N/A",
                    delayedBy: "N/A",
                    link: `/projects/${project._id}`,
                  }))
                )
              ) || []
          ) || []
        );
      });

      setTableData(processedData);

      // Calculate status counts (based on projects, not the expanded rows)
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

  // Handle filter changes (doesn't trigger API call automatically)
  const handleFilterChange = (filterName, value) => {
    updateFilter(filterName, value);
  };

  // Handle search with current filters (triggers API call)
  const handleSearch = async () => {
    console.log("handleSearch called with filters:", filters);

    try {
      setLoading(true);
      clearError();

      // Use the searchWithFilters function that sends all filters as API params
      await searchWithFilters();

      toast.success("Filters applied successfully");
    } catch (error) {
      console.error("Error applying filters:", error);
      toast.error("Failed to apply filters");
    } finally {
      setLoading(false);
    }
  };

  // Handle reset filters
  const handleReset = async () => {
    resetFilters();
    setIsLocationSelected(false);

    try {
      await fetchDashboardData(false, true, true); // Reset page to 1
      toast.success("Filters reset successfully");
    } catch (error) {
      console.error("Error resetting filters:", error);
      toast.error("Failed to reset filters");
    }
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
    searchLoading,
    error,
    isLocationSelected,
    setIsLocationSelected,

    // Pagination
    currentPage,
    totalPages,
    itemsPerPage,
    totalCount,

    // Search
    searchTerm,

    // Actions
    handleFilterChange,
    handleSearch,
    handleReset,
    refreshData,
    clearError,

    // Setters
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,

    // Utility functions for dropdown options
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
