// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";

// export const ProjectConfigContext = createContext({});

// const ProjectConfigProvider = ({ children }) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [currentProjectId, setCurrentProjectId] = useState(null);

//   console.log({ data }, "componentdata");

//   // Fetch project configs/components
//   const fetchProjectConfigs = async (projectId) => {
//     if (!projectId) return;

//     setCurrentProjectId(projectId);

//     // If we already have data for this project, don't refetch unless forced
//     // if (currentProjectId === projectId && data.length > 0) {
//     //   return;
//     // }

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get(`client/projectConfig/index/${projectId}`);
//       const configs = res?.data || [];
//       console.log({ configs });
//       console.log(res, "res is");
//       console.log("project configs", configs);

//       // Normalize data
//       const normalizedConfigs = configs.map((config) => ({
//         ...config,
//         id: config._id || config.id,
//         isActive: config.status === "active" || config.isActive === true,
//         status: config.status || (config.isActive ? "active" : "inactive"),
//         floors: config.floors || 0,
//         elements: config.elements || 0,
//         layouts: config.layouts || 0,
//       }));

//       console.log("normalized configs", normalizedConfigs);
//       setData(normalizedConfigs);
//     } catch (err) {
//       setError("Failed to fetch project configurations");
//       console.error("Error fetching project configs:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Force refresh data (use this when you need to refresh from server)
//   const refreshProjectConfigs = async (projectId) => {
//     const projectIdToUse = projectId || currentProjectId;
//     if (!projectIdToUse) return;

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get(
//         `client/projectConfig/index/${projectIdToUse}`
//       );
//       const configs = res?.data || [];

//       const normalizedConfigs = configs.map((config) => ({
//         ...config,
//         id: config._id || config.id,
//         isActive: config.status === "active" || config.isActive === true,
//         status: config.status || (config.isActive ? "active" : "inactive"),
//         floors: config.floors || 0,
//         elements: config.elements || 0,
//         layouts: config.layouts || 0,
//       }));

//       setData(normalizedConfigs);
//     } catch (err) {
//       setError("Failed to fetch project configurations");
//       console.error("Error fetching project configs:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Add new project config/component
//   const addProjectConfig = async (configData) => {
//     try {
//       setError(null);
//       setLoading(true);
//       const res = await authApi.post("client/projectConfig/store", configData);
//       if (res?.success) {
//         // Refresh the list after adding
//         if (configData.projectId) {
//           await refreshProjectConfigs(configData.projectId);
//         }
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to add project configuration" };
//     } catch (err) {
//       setError("Failed to add project configuration");
//       console.error("Error adding project config:", err);
//       return {
//         success: false,
//         error:
//           err.response?.data?.message || "Failed to add project configuration",
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update project config/component
//   const updateProjectConfig = async (id, configData) => {
//     try {
//       setError(null);
//       setLoading(true);
//       const res = await authApi.put(
//         `client/projectConfig/update/${id}`,
//         configData
//       );
//       if (res?.success) {
//         // Update local state
//         setData((prevData) =>
//           prevData.map((config) =>
//             config.id === id
//               ? {
//                   ...config,
//                   ...configData,
//                   isActive:
//                     configData.status === "active" || configData.isActive,
//                   status:
//                     configData.status ||
//                     (configData.isActive ? "active" : "inactive"),
//                   updatedAt: new Date().toISOString(),
//                 }
//               : config
//           )
//         );
//         return { success: true, data: res.data };
//       }
//       return {
//         success: false,
//         error: "Failed to update project configuration",
//       };
//     } catch (err) {
//       setError("Failed to update project configuration");
//       console.error("Error updating project config:", err);
//       return {
//         success: false,
//         error:
//           err.response?.data?.message ||
//           "Failed to update project configuration",
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete project config/component
//   const deleteProjectConfig = async (id) => {
//     try {
//       setError(null);
//       setLoading(true);
//       const res = await authApi.delete(`client/projectConfig/delete/${id}`);
//       if (res?.success) {
//         // Remove from local state
//         setData((prevData) => prevData.filter((config) => config.id !== id));
//         return { success: true };
//       }
//       return {
//         success: false,
//         error: "Failed to delete project configuration",
//       };
//     } catch (err) {
//       setError("Failed to delete project configuration");
//       console.error("Error deleting project config:", err);
//       return {
//         success: false,
//         error:
//           err.response?.data?.message ||
//           "Failed to delete project configuration",
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get single project config/component
//   const getProjectConfig = async (id) => {
//     try {
//       setError(null);
//       setLoading(true);
//       const res = await authApi.get(`client/projectConfig/edit/${id}`);
//       console.log("res for get project config", res);
//       if (res?.success) {
//         const config = res.data;
//         const normalizedConfig = {
//           ...config,
//           id: config._id || config.id,
//           isActive: config.status === "active" || config.isActive === true,
//           status: config.status || (config.isActive ? "active" : "inactive"),
//         };
//         return { success: true, data: normalizedConfig };
//       }
//       return { success: false, error: "Project configuration not found" };
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to fetch project configuration"
//       );
//       return {
//         success: false,
//         error:
//           err.response?.data?.message ||
//           "Failed to fetch project configuration",
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Add floors to component
//   const addFloorsToComponent = async (id, floorsData) => {
//     try {
//       setError(null);
//       setLoading(true);
//       const res = await authApi.post(
//         `client/projectConfig/${id}/floors`,
//         floorsData
//       );
//       if (res?.success) {
//         // Update local state
//         setData((prevData) =>
//           prevData.map((config) =>
//             config.id === id
//               ? { ...config, floors: floorsData.floors || config.floors }
//               : config
//           )
//         );
//         return { success: true, data: res.data.data };
//       }
//       return { success: false, error: "Failed to add floors to component" };
//     } catch (err) {
//       setError("Failed to add floors to component");
//       console.error("Error adding floors:", err);
//       return {
//         success: false,
//         error:
//           err.response?.data?.message || "Failed to add floors to component",
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Clear error
//   const clearError = () => setError(null);

//   // Retry fetching
//   const retryFetch = async (projectId) => {
//     const projectIdToUse = projectId || currentProjectId;
//     await refreshProjectConfigs(projectIdToUse);
//   };

//   // Clear data (use when user logs out or switches projects)
//   const clearData = () => {
//     setData([]);
//     setCurrentProjectId(null);
//   };

//   const values = {
//     data,
//     configs: data,
//     components: data, // Alias for components
//     loading,
//     error,
//     currentProjectId,
//     fetchProjectConfigs,
//     refreshProjectConfigs,
//     retryFetch,
//     addProjectConfig,
//     updateProjectConfig,
//     deleteProjectConfig,
//     getProjectConfig,
//     addFloorsToComponent,
//     clearData,
//     setLoading,
//     setError,
//     clearError,
//   };

//   return (
//     <ProjectConfigContext.Provider value={values}>
//       {children}
//     </ProjectConfigContext.Provider>
//   );
// };

// export const useProjectConfigContext = () => useContext(ProjectConfigContext);

// export default ProjectConfigProvider;

import { createContext, useContext, useState, useCallback } from "react";
import { authApi } from "../api/axiosConfig";

export const ProjectConfigContext = createContext({});

const ProjectConfigProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentProjectId, setCurrentProjectId] = useState(null);

  console.log({ data }, "componentdata");

  // Fetch project configs with search, filter and pagination
  const fetchProjectConfigs = useCallback(
    async (projectId, isSearch = false) => {
      if (!projectId) return;

      setCurrentProjectId(projectId);

      try {
        if (isSearch) {
          setSearchLoading(true);
        } else {
          setLoading(true);
        }
        setError(null);

        const params = {
          page: currentPage,
          limit: itemsPerPage,
        };

        // Add search term if provided
        if (searchTerm) {
          params.search = searchTerm;
        }

        // Add status filter if not "all"
        if (statusFilter !== "all") {
          params.status = statusFilter;
        }

        const res = await authApi.get(
          `client/projectConfig/index/${projectId}`,
          { params }
        );
        const configs = res?.data || [];
        console.log({ configs });
        console.log(res, "res is");
        console.log("project configs", configs);

        setTotalPages(res.meta?.totalPages || 0);
        setTotal(res.meta?.total || configs.length);

        // Normalize data
        const normalizedConfigs = configs.map((config) => ({
          ...config,
          id: config._id || config.id,
          isActive: config.status === "active" || config.isActive === true,
          status: config.status || (config.isActive ? "active" : "inactive"),
          floors: config.floors || 0,
          elements: config.elements || 0,
          layouts: config.layouts || 0,
        }));

        console.log("normalized configs", normalizedConfigs);
        setData(normalizedConfigs);
      } catch (err) {
        setError("Failed to fetch project configurations");
        console.error("Error fetching project configs:", err);
      } finally {
        if (isSearch) {
          setSearchLoading(false);
        } else {
          setLoading(false);
        }
      }
    },
    [currentPage, itemsPerPage, searchTerm, statusFilter]
  );

  // Force refresh data (use this when you need to refresh from server)
  const refreshProjectConfigs = async (projectId) => {
    const projectIdToUse = projectId || currentProjectId;
    if (!projectIdToUse) return;

    setLoading(true);
    setError(null);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const res = await authApi.get(
        `client/projectConfig/index/${projectIdToUse}`,
        { params }
      );
      const configs = res?.data || [];

      setTotalPages(res.pagination?.totalPages || 0);
      setTotal(res.pagination?.total || configs.length);

      const normalizedConfigs = configs.map((config) => ({
        ...config,
        id: config._id || config.id,
        isActive: config.status === "active" || config.isActive === true,
        status: config.status || (config.isActive ? "active" : "inactive"),
        floors: config.floors || 0,
        elements: config.elements || 0,
        layouts: config.layouts || 0,
      }));

      setData(normalizedConfigs);
    } catch (err) {
      setError("Failed to fetch project configurations");
      console.error("Error fetching project configs:", err);
    } finally {
      setLoading(false);
    }
  };

  // Add new project config/component
  const addProjectConfig = async (configData) => {
    try {
      setError(null);
      setLoading(true);
      const res = await authApi.post("client/projectConfig/store", configData);
      if (res?.success) {
        // Refresh the list after adding
        if (configData.projectId) {
          await fetchProjectConfigs(configData.projectId);
        }
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to add project configuration" };
    } catch (err) {
      setError("Failed to add project configuration");
      console.error("Error adding project config:", err);
      return {
        success: false,
        error:
          err.response?.data?.message || "Failed to add project configuration",
      };
    } finally {
      setLoading(false);
    }
  };

  // Update project config/component
  const updateProjectConfig = async (id, configData) => {
    try {
      setError(null);
      setLoading(true);
      const res = await authApi.put(
        `client/projectConfig/update/${id}`,
        configData
      );
      if (res?.success) {
        // Refresh the list after updating
        await fetchProjectConfigs(currentProjectId);
        return { success: true, data: res.data };
      }
      return {
        success: false,
        error: "Failed to update project configuration",
      };
    } catch (err) {
      setError("Failed to update project configuration");
      console.error("Error updating project config:", err);
      return {
        success: false,
        error:
          err.response?.data?.message ||
          "Failed to update project configuration",
      };
    } finally {
      setLoading(false);
    }
  };

  // Delete project config/component
  const deleteProjectConfig = async (id) => {
    try {
      setError(null);
      setLoading(true);
      const res = await authApi.delete(`client/projectConfig/delete/${id}`);
      if (res?.success) {
        // Refresh the list after deleting
        await fetchProjectConfigs(currentProjectId);
        return { success: true };
      }
      return {
        success: false,
        error: "Failed to delete project configuration",
      };
    } catch (err) {
      setError("Failed to delete project configuration");
      console.error("Error deleting project config:", err);
      return {
        success: false,
        error:
          err.response?.data?.message ||
          "Failed to delete project configuration",
      };
    } finally {
      setLoading(false);
    }
  };

  // Toggle status
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(
        `client/projectConfig/toggle-status/${id}`
      );
      await fetchProjectConfigs(currentProjectId); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling component status:", err);
      return {
        success: false,
        error: err.response?.data?.message || "Failed to toggle status",
      };
    } finally {
      setLoading(false);
    }
  };

  // Get single project config/component
  const getProjectConfig = async (id) => {
    try {
      setError(null);
      setLoading(true);
      const res = await authApi.get(`client/projectConfig/edit/${id}`);
      console.log("res for get project config", res);
      if (res?.success) {
        const config = res.data;
        const normalizedConfig = {
          ...config,
          id: config._id || config.id,
          isActive: config.status === "active" || config.isActive === true,
          status: config.status || (config.isActive ? "active" : "inactive"),
        };
        return { success: true, data: normalizedConfig };
      }
      return { success: false, error: "Project configuration not found" };
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch project configuration"
      );
      return {
        success: false,
        error:
          err.response?.data?.message ||
          "Failed to fetch project configuration",
      };
    } finally {
      setLoading(false);
    }
  };

  // Add floors to component
  const addFloorsToComponent = async (id, floorsData) => {
    try {
      setError(null);
      setLoading(true);
      const res = await authApi.post(
        `client/projectConfig/${id}/floors`,
        floorsData
      );
      if (res?.success) {
        // Refresh the list after adding floors
        await fetchProjectConfigs(currentProjectId);
        return { success: true, data: res.data.data };
      }
      return { success: false, error: "Failed to add floors to component" };
    } catch (err) {
      setError("Failed to add floors to component");
      console.error("Error adding floors:", err);
      return {
        success: false,
        error:
          err.response?.data?.message || "Failed to add floors to component",
      };
    } finally {
      setLoading(false);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  // Retry fetching
  const retryFetch = async (projectId) => {
    const projectIdToUse = projectId || currentProjectId;
    await fetchProjectConfigs(projectIdToUse);
  };

  // Clear data (use when user logs out or switches projects)
  const clearData = () => {
    setData([]);
    setCurrentProjectId(null);
    setCurrentPage(1);
    setSearchTerm("");
    setStatusFilter("active");
  };

  const values = {
    // Data structure
    data,
    configs: data,
    components: data,

    // State
    loading,
    error,
    currentProjectId,

    // Pagination
    currentPage,
    totalPages,
    itemsPerPage,
    total,
    setCurrentPage,
    setItemsPerPage,

    // Search and filter
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,

    // Functions
    fetchProjectConfigs,
    refreshProjectConfigs,
    retryFetch,
    addProjectConfig,
    updateProjectConfig,
    deleteProjectConfig,
    getProjectConfig,
    addFloorsToComponent,
    toggleStatus,
    clearData,
    setLoading,
    setError,
    clearError,
  };

  return (
    <ProjectConfigContext.Provider value={values}>
      {children}
    </ProjectConfigContext.Provider>
  );
};

export const useProjectConfigContext = () => useContext(ProjectConfigContext);

export default ProjectConfigProvider;
