// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";
// import { LogIn } from "lucide-react";
// import { useParams } from "react-router";

// export const AnalyticsDashboardContext = createContext({});

// const AnalyticsDashboardContextProvider = ({ children }) => {
//   const { projectId } = useParams();

//   console.log({ projectId });

//   const [projects, setProjects] = useState([]);
//   const [filteredProjects, setFilteredProjects] = useState([]);
//   const [subLocation, setSubLocation] = useState();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [filters, setFilters] = useState({
//     status: "All Statuses",
//     // severity: "All Severities",
//     dateFrom: "",
//     dateTo: "",
//     company: "All",
//     qmsSection: "All",
//     contributorInspector: "All",
//     personSeen: "All",
//     location: "All",
//     subLocation: "All",
//     autoFail: "All",
//     activity: "All",
//     customFields: "All",
//   });

//   // Helper function to build API parameters
//   const buildApiParams = (currentFilters) => {
//     const params = {};

//     // Status filter
//     if (currentFilters.status !== "All Statuses") {
//       params.status = currentFilters.status;
//     }

//     // Severity filter
//     // if (currentFilters.severity !== "All Severities") {
//     //   params.severity = currentFilters.severity;
//     // }

//     // Date filters
//     if (currentFilters.dateFrom) {
//       params.from = currentFilters.dateFrom;
//     }

//     if (currentFilters.dateTo) {
//       params.to = currentFilters.dateTo;
//     }

//     // Company filter - you'll need to map company name to companyId
//     if (currentFilters.company !== "All") {
//       const companyId = findCompanyId(currentFilters.company, filteredProjects);
//       if (companyId) {
//         params.companyId = companyId;
//       }
//     }

//     // Location filter - you'll need to map location to locationId
//     if (currentFilters.location !== "All") {
//       const locationId = findLocationId(
//         currentFilters.location,
//         filteredProjects
//       );
//       if (locationId) {
//         params.locationId = locationId;
//       }
//     }

//     // Sub Location filter - you'll need to map to subLocationId
//     if (currentFilters.subLocation !== "All") {
//       // Find the sub-location ID from the projects data
//       const subLocationId = findSubLocationId(
//         currentFilters.subLocation,
//         filteredProjects
//       );
//       if (subLocationId) {
//         params.subLocationId = subLocationId;
//       }
//     }
//     // Contributor/Inspector filter - you'll need to map to contributorId/inspectorId
//     if (currentFilters.contributorInspector !== "All") {
//       const contributorId = findContributorId(
//         currentFilters.contributorInspector,
//         filteredProjects
//       );
//       if (contributorId) {
//         params.userId = contributorId;
//       }
//     }

//     // Person seen (contractor) filter - you'll need to map to contractorId
//     if (currentFilters.personSeen !== "All") {
//       const contractorId = findContractorIdByName(
//         currentFilters.personSeen,
//         filteredProjects
//       );
//       if (contractorId) {
//         params.contractorId = contractorId;
//       }
//     }

//     // You can add more filters as needed based on your backend API
//     // For example:
//     // if (currentFilters.autoFail !== "All") {
//     //   params.autoFail = currentFilters.autoFail === "Yes";
//     // }

//     // if (currentFilters.activity !== "All") {
//     //   params.activity = currentFilters.activity;
//     // }

//     return params;
//   };
//   const findCompanyId = (companyName, projects) => {
//     if (companyName === "All" || !companyName) return null;

//     // Search through all projects and their contractors
//     for (const project of projects) {
//       if (project.company && project.company.length > 0) {
//         const company = project.company.find(
//           (c) => c.companyName === companyName
//         );
//         if (company) {
//           return company._id;
//         }
//       }
//     }
//     return null;
//   };
//   const findContractorIdByName = (contractorName, projects) => {
//     if (contractorName === "All" || !contractorName) return null;

//     // Search through all projects and their contractors
//     for (const project of projects) {
//       if (project.contractors && project.contractors.length > 0) {
//         const contractor = project.contractors.find(
//           (c) => c.name === contractorName
//         );
//         if (contractor) {
//           return contractor._id;
//         }
//       }
//     }
//     return null;
//   };

//   // Helper function to find sublocation ID
//   const findLocationId = (locationName, projects) => {
//     if (!projects || !locationName) return null;

//     for (const project of projects) {
//       if (project.configs) {
//         for (const config of project.configs) {
//           // config is an object, not an array
//           if (config && config.towerName === locationName) {
//             return config._id;
//           }
//         }
//       }
//     }
//     return null;
//   };
//   const findContributorId = (contributorName, projects) => {
//     if (!projects || !contributorName) return null;

//     for (const project of projects) {
//       if (project.contributors) {
//         for (const contributors of project.contributors) {
//           // config is an object, not an array
//           const contributor = project.contributors.find(
//             (c) =>
//               `${c.firstName} ${c.lastName}` === contributorName ||
//               c.firstName === contributorName
//           );
//           if (contributor) {
//             console.log("contributors._id", contributors._id);
//             return contributors._id;
//           }
//         }
//       }
//     }
//     return null;
//   };
//   const findSubLocationId = (subLocationName, projects) => {
//     if (!projects || !subLocationName) return null;

//     for (const project of projects) {
//       if (project.configs) {
//         for (const config of project.configs) {
//           if (config.projectStructures) {
//             const foundStructure = config.projectStructures.find(
//               (structure) =>
//                 `${config.towerName} - ${structure.floorName}` ===
//                 subLocationName
//             );
//             if (foundStructure) {
//               return foundStructure._id;
//             }
//           }
//         }
//       }
//     }
//     return null;
//   };

//   // Fetch dashboard data with all filters as API parameters
//   const fetchDashboardData = async (reset) => {
//     console.log({ reset });
//     try {
//       setLoading(true);
//       setError(null);

//       // Build API parameters from current filters
//       const params = buildApiParams(filters);

//       console.log("API Params:", params);

//       let url = `client/project/dashboard?projectId=${projectId}`;

//       if (reset) {
//         const res = await authApi.get(url);
//         if (res.success) {
//           setProjects(res.data?.projects);
//           setFilteredProjects(res.data?.projects);
//           console.log({ filteredProjects });
//         }
//       } else {
//         const res = await authApi.get(url, { params });
//         if (res.success) {
//           setProjects(res.data?.projects);
//           setFilteredProjects(res.data?.projects);
//           console.log({ filteredProjects });
//         }
//       }

//       //   const res = await authApi.get(
//       //     `client/project/dashboard?projectId=${projectId}`,
//       //     { params }
//       //   );
//     } catch (err) {
//       console.error("Error fetching analytics dashboard data:", err);
//       const errorMessage =
//         err.response?.message ||
//         err.message ||
//         "Failed to fetch analytics data";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Since we're now doing server-side filtering, we can simplify client-side filtering
//   // or remove it entirely and rely on the API
//   const applyFilters = (projectsData, currentFilters) => {
//     // If you want to keep some client-side filtering as backup or for additional filters
//     // that aren't handled by the API, you can keep this function

//     // For now, since we're doing server-side filtering, just return the data as-is
//     return projectsData;
//   };

//   // Update filters and trigger API call
//   const updateFilter = (filterName, value) => {
//     setFilters((prev) => {
//       const newFilters = {
//         ...prev,
//         [filterName]: value,
//       };

//       return newFilters;
//     });
//   };

//   // Reset all filters to default
//   const resetFilters = () => {
//     setFilters({
//       status: "All Statuses",
//       //   severity: "All Severities",
//       dateFrom: "",
//       dateTo: "",
//       company: "All",
//       qmsSection: "All",
//       contributorInspector: "All",
//       personSeen: "All",
//       location: "All",
//       subLocation: "All",
//       autoFail: "All",
//       activity: "All",
//       customFields: "All",
//     });
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async () => {
//     await fetchDashboardData();
//   };

//   // Manual search function to trigger API call with current filters
//   const searchWithFilters = async () => {
//     await fetchDashboardData();
//   };

//   // Load data on mount (initial load without filters)
//   useEffect(() => {
//     fetchDashboardData();
//   }, []); // Remove filters dependency to avoid automatic API calls on every filter change

//   console.log({ projects });

//   const values = {
//     // Data
//     filters,
//     projects: filteredProjects,
//     allProjects: projects,

//     // State
//     loading,
//     error,

//     // Functions
//     fetchDashboardData,
//     updateFilter,
//     resetFilters,
//     retryFetch,
//     clearError,
//     filteredProjects,
//     searchWithFilters, // New function for manual search

//     // State setters
//     setProjects,
//     setLoading,
//     setError,
//   };

//   return (
//     <AnalyticsDashboardContext.Provider value={values}>
//       {children}
//     </AnalyticsDashboardContext.Provider>
//   );
// };

// export const useAnalyticsDashboard = () =>
//   useContext(AnalyticsDashboardContext);

// export default AnalyticsDashboardContextProvider;
import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import { useParams } from "react-router";

export const AnalyticsDashboardContext = createContext({});

const AnalyticsDashboardContextProvider = ({ children }) => {
  const { projectId } = useParams();

  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState({
    status: "All Statuses",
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

  // Helper function to build API parameters
  const buildApiParams = (
    currentFilters,
    page = currentPage,
    limit = itemsPerPage,
    search = searchTerm
  ) => {
    const params = {
      page,
      limit,
    };

    // Add search term if provided
    if (search) {
      params.search = search;
    }

    // Status filter
    if (currentFilters.status !== "All Statuses") {
      params.status = currentFilters.status;
    }

    // Date filters
    if (currentFilters.dateFrom) {
      params.from = currentFilters.dateFrom;
    }

    if (currentFilters.dateTo) {
      params.to = currentFilters.dateTo;
    }

    // Company filter - you'll need to map company name to companyId
    if (currentFilters.company !== "All") {
      const companyId = findCompanyId(currentFilters.company, filteredProjects);
      if (companyId) {
        params.companyId = companyId;
      }
    }

    // Location filter - you'll need to map location to locationId
    if (currentFilters.location !== "All") {
      const locationId = findLocationId(
        currentFilters.location,
        filteredProjects
      );
      if (locationId) {
        params.locationId = locationId;
      }
    }

    // Sub Location filter - you'll need to map to subLocationId
    if (currentFilters.subLocation !== "All") {
      const subLocationId = findSubLocationId(
        currentFilters.subLocation,
        filteredProjects
      );
      if (subLocationId) {
        params.subLocationId = subLocationId;
      }
    }

    // Contributor/Inspector filter - you'll need to map to contributorId/inspectorId
    if (currentFilters.contributorInspector !== "All") {
      const contributorId = findContributorId(
        currentFilters.contributorInspector,
        filteredProjects
      );
      if (contributorId) {
        params.userId = contributorId;
      }
    }

    // Person seen (contractor) filter - you'll need to map to contractorId
    if (currentFilters.personSeen !== "All") {
      const contractorId = findContractorIdByName(
        currentFilters.personSeen,
        filteredProjects
      );
      if (contractorId) {
        params.contractorId = contractorId;
      }
    }

    return params;
  };

  const findCompanyId = (companyName, projects) => {
    if (companyName === "All" || !companyName) return null;

    for (const project of projects) {
      if (project.company && project.company.length > 0) {
        const company = project.company.find(
          (c) => c.companyName === companyName
        );
        if (company) {
          return company._id;
        }
      }
    }
    return null;
  };

  const findContractorIdByName = (contractorName, projects) => {
    if (contractorName === "All" || !contractorName) return null;

    for (const project of projects) {
      if (project.contractors && project.contractors.length > 0) {
        const contractor = project.contractors.find(
          (c) => c.name === contractorName
        );
        if (contractor) {
          return contractor._id;
        }
      }
    }
    return null;
  };

  const findLocationId = (locationName, projects) => {
    if (!projects || !locationName) return null;

    for (const project of projects) {
      if (project.configs) {
        for (const config of project.configs) {
          if (config && config.towerName === locationName) {
            return config._id;
          }
        }
      }
    }
    return null;
  };

  const findContributorId = (contributorName, projects) => {
    if (!projects || !contributorName) return null;

    for (const project of projects) {
      if (project.contributors) {
        for (const contributors of project.contributors) {
          const contributor = project.contributors.find(
            (c) =>
              `${c.firstName} ${c.lastName}` === contributorName ||
              c.firstName === contributorName
          );
          if (contributor) {
            return contributors._id;
          }
        }
      }
    }
    return null;
  };

  const findSubLocationId = (subLocationName, projects) => {
    if (!projects || !subLocationName) return null;

    for (const project of projects) {
      if (project.configs) {
        for (const config of project.configs) {
          if (config.projectStructures) {
            const foundStructure = config.projectStructures.find(
              (structure) =>
                `${config.towerName} - ${structure.floorName}` ===
                subLocationName
            );
            if (foundStructure) {
              return foundStructure._id;
            }
          }
        }
      }
    }
    return null;
  };

  // Fetch dashboard data with search and pagination
  // const fetchDashboardData = async (isSearch = false, resetPage = false,reset) => {
  //   try {
  //     if (isSearch) {
  //       setSearchLoading(true);
  //     } else {
  //       setLoading(true);
  //     }
  //     setError(null);

  //     // Reset to page 1 if this is a new search or reset
  //     const pageToUse = resetPage ? 1 : currentPage;

  //     // Build API parameters from current filters
  //     const params = buildApiParams(
  //       filters,
  //       pageToUse,
  //       itemsPerPage,
  //       searchTerm
  //     );

  //     console.log("API Params:", params);

  //     const url = `client/project/dashboard?projectId=${projectId}`;
  //     const res = await authApi.get(url, { params });

  //     if (res.success) {
  //       setProjects(res.data?.projects || []);
  //       setFilteredProjects(res.data?.projects || []);

  //       // Set pagination data from response
  //       if (res.pagination) {
  //         setTotalPages(res.pagination.totalPages || 0);
  //         setTotalCount(res.pagination.total || 0);
  //       } else {
  //         // Fallback if pagination not provided by API
  //         setTotalPages(
  //           Math.ceil((res.data?.projects?.length || 0) / itemsPerPage)
  //         );
  //         setTotalCount(res.data?.projects?.length || 0);
  //       }

  //       // Update current page if reset
  //       if (resetPage) {
  //         setCurrentPage(1);
  //       }
  //     }
  //   } catch (err) {
  //     console.error("Error fetching analytics dashboard data:", err);
  //     const errorMessage =
  //       err.response?.message ||
  //       err.message ||
  //       "Failed to fetch analytics data";
  //     setError(errorMessage);
  //   } finally {
  //     if (isSearch) {
  //       setSearchLoading(false);
  //     } else {
  //       setLoading(false);
  //     }
  //   }
  // };
  const fetchDashboardData = async (
    isSearch = false,
    resetPage = false,
    reset = false
  ) => {
    try {
      if (isSearch) {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Reset to page 1 if this is a new search or reset
      const pageToUse = resetPage ? 1 : currentPage;

      // Build API parameters from current filters
      const params = buildApiParams(
        filters,
        pageToUse,
        itemsPerPage,
        searchTerm
      );

      console.log("API Params:", params);

      const url = `client/project/dashboard?projectId=${projectId}`;

      let res;
      if (reset) {
        // Call API without params
        res = await authApi.get(url);

        if (res.success) {
          setProjects(res.data?.projects || []);
          setFilteredProjects(res.data?.projects || []);

          console.log({ filteredProjects: res.data?.projects });

          // Set pagination data from response
          if (res.pagination) {
            setTotalPages(res.pagination.totalPages || 0);
            setTotalCount(res.pagination.total || 0);
          } else {
            // Fallback if pagination not provided by API
            setTotalPages(
              Math.ceil((res.data?.projects?.length || 0) / itemsPerPage)
            );
            setTotalCount(res.data?.projects?.length || 0);
          }

          // Update current page if reset
          if (resetPage) {
            setCurrentPage(1);
          }
        }
      } else {
        // Call API with params
        res = await authApi.get(url, { params });

        if (res.success) {
          setProjects(res.data?.projects || []);
          setFilteredProjects(res.data?.projects || []);

          console.log({ filteredProjects: res.data?.projects });

          // Set pagination data from response
          if (res.pagination) {
            setTotalPages(res.pagination.totalPages || 0);
            setTotalCount(res.pagination.total || 0);
          } else {
            // Fallback if pagination not provided by API
            setTotalPages(
              Math.ceil((res.data?.projects?.length || 0) / itemsPerPage)
            );
            setTotalCount(res.data?.projects?.length || 0);
          }

          // Update current page if reset
          if (resetPage) {
            setCurrentPage(1);
          }
        }
      }
    } catch (err) {
      console.error("Error fetching analytics dashboard data:", err);
      const errorMessage =
        err.response?.message ||
        err.message ||
        "Failed to fetch analytics data";
      setError(errorMessage);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  // Update filters and trigger API call
  const updateFilter = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  };

  // Reset all filters to default
  const resetFilters = () => {
    setFilters({
      status: "All Statuses",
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
    setSearchTerm("");
    setCurrentPage(1);
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchDashboardData();
  };

  // Manual search function to trigger API call with current filters
  const searchWithFilters = async () => {
    await fetchDashboardData(false, true); // Reset to page 1 when searching
  };

  // Reset current page when search term or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Load data when page, itemsPerPage, searchTerm changes
  useEffect(() => {
    if (
      searchTerm !== "" ||
      Object.values(filters).some(
        (f) => f !== "All" && f !== "All Statuses" && f !== ""
      )
    ) {
      fetchDashboardData(true); // search loader
    } else {
      fetchDashboardData(false); // normal loader
    }
  }, [currentPage, itemsPerPage, searchTerm]);

  // Initial load
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const values = {
    // Data
    filters,
    projects: filteredProjects,
    allProjects: projects,

    // State
    loading,
    searchLoading,
    error,

    // Pagination
    currentPage,
    totalPages,
    itemsPerPage,
    totalCount,

    // Search
    searchTerm,

    // Functions
    fetchDashboardData,
    updateFilter,
    resetFilters,
    retryFetch,
    clearError,
    searchWithFilters,

    // State setters
    setProjects,
    setLoading,
    setError,
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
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
