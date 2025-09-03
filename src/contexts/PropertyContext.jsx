// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
//   useCallback,
// } from "react";
// import { authApi } from "../api/axiosConfig";

// export const PropertyContext = createContext({});

// const PropertyProvider = ({ children }) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);

//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [total, setTotal] = useState(0);
//   // Fetch properties - using useCallback to prevent recreation
//   const fetchProperties = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get("client/project/index");
//       const properties = res.data || [];
//       console.log("properties", properties);

//       // Normalize data
//       const normalizedProperties = properties.map((property) => ({
//         ...property,
//         isActive: property.status === "Active" || property.isActive === true,
//         status: property.status || (property.isActive ? "active" : "inactive"),
//       }));

//       console.log("normalized properties", normalizedProperties);
//       setData(normalizedProperties);
//     } catch (err) {
//       setError("Failed to fetch properties");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProperties();
//   }, [fetchProperties]);

//   // Add new property - using useCallback
//   const addProperty = useCallback(
//     async (propertyData) => {
//       try {
//         setError(null);
//         const res = await authApi.post("client/project/store", propertyData);
//         if (res.success) {
//           await fetchProperties(); // Refresh the list
//           return { success: true, data: res.data };
//         }
//         return { success: false, error: "Failed to add property" };
//       } catch (err) {
//         setError("Failed to add property");
//         return {
//           success: false,
//           error: err.response?.data?.message || "Failed to add property",
//         };
//       }
//     },
//     [fetchProperties]
//   );

//   // Update property - using useCallback
//   const updateProperty = useCallback(
//     async (id, propertyData) => {
//       try {
//         setError(null);
//         const res = await authApi.put(
//           `client/project/update/${id}`,
//           propertyData
//         );
//         if (res.success) {
//           await fetchProperties(); // Refresh the list
//           return { success: true };
//         }
//         return { success: false, error: "Failed to update property" };
//       } catch (err) {
//         setError("Failed to update property");
//         return {
//           success: false,
//           error: err.response?.data?.message || "Failed to update property",
//         };
//       }
//     },
//     [fetchProperties]
//   );

//   // Delete property - using useCallback
//   const deleteProperty = useCallback(
//     async (id) => {
//       try {
//         setError(null);
//         const res = await authApi.delete(`client/project/delete/${id}`);
//         if (res.success) {
//           await fetchProperties(); // Refresh the list
//           return { success: true };
//         }
//         return { success: false, error: "Failed to delete property" };
//       } catch (err) {
//         setError("Failed to delete property");
//         return {
//           success: false,
//           error: err.response?.data?.message || "Failed to delete property",
//         };
//       }
//     },
//     [fetchProperties]
//   );

//   // Get single property - using useCallback
//   const getProperty = useCallback(async (id) => {
//     try {
//       setError(null);
//       const res = await authApi.get(`client/project/edit/${id}`);
//       console.log("res for get property", res);
//       if (res.success) {
//         const property = res.data;
//         const normalizedProperty = {
//           ...property,
//           isActive: property.status === "Active" || property.isActive === true,
//           status:
//             property.status || (property.isActive ? "active" : "inactive"),
//         };
//         return { success: true, data: normalizedProperty };
//       }
//       return { success: false, error: "Property not found" };
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to fetch property");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to fetch property",
//       };
//     }
//   }, []);

//   // Get all users - using useCallback
//   const getAllUsers = useCallback(async ({ companyId }) => {
//     try {
//       console.log({ companyId }, "in getAllUsers");
//       setError(null);
//       const res = await authApi.get(
//         `client/user/getAllUsers?companyId=${companyId}`
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to fetch users" };
//     } catch (err) {
//       setError("Failed to fetch users");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to fetch users",
//       };
//     }
//   }, []);

//   // Get all inspectors - using useCallback
//   const getAllInspector = useCallback(async ({ companyId }) => {
//     try {
//       setError(null);
//       const res = await authApi.get(
//         `client/user/getAllInspector?companyId=${companyId}`
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to fetch inspectors" };
//     } catch (err) {
//       setError("Failed to fetch inspectors");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to fetch inspectors",
//       };
//     }
//   }, []);

//   // Get all contractors - using useCallback
//   const getAllContractors = useCallback(async ({ projectId }) => {
//     try {
//       setError(null);
//       const res = await authApi.get(
//         `client/user/getAllContractor?projectId=${projectId}`
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to fetch contractors" };
//     } catch (err) {
//       setError("Failed to fetch contractors");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to fetch contractors",
//       };
//     }
//   }, []);

//   // Create contractor - using useCallback
//   const createContractor = useCallback(async (contractorData) => {
//     try {
//       setError(null);
//       const res = await authApi.post(
//         "client/project/store/contractor",
//         contractorData
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to create contractor" };
//     } catch (err) {
//       setError("Failed to create contractor");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to create contractor",
//       };
//     }
//   }, []);

//   // Create contractor user - using useCallback
//   const createContractorUser = useCallback(async (userData) => {
//     try {
//       setError(null);
//       const res = await authApi.post(
//         "client/project/store/contractor/user",
//         userData
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to create contractor user" };
//     } catch (err) {
//       setError("Failed to create contractor user");
//       return {
//         success: false,
//         error:
//           err.response?.data?.message || "Failed to create contractor user",
//       };
//     }
//   }, []);

//   // Create inspector - using useCallback
//   const createInspector = useCallback(async (inspectorData) => {
//     try {
//       setError(null);
//       const res = await authApi.post(
//         "client/project/store/inspector",
//         inspectorData
//       );
//       if (res.success) {
//         return { success: true, data: res.data };
//       }
//       return { success: false, error: "Failed to create Inspector" };
//     } catch (err) {
//       setError("Failed to create Inspector");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to create Inspector",
//       };
//     }
//   }, []);

//   // Clear error - using useCallback
//   const clearError = useCallback(() => setError(null), []);

//   // Retry fetching - using useCallback
//   const retryFetch = useCallback(async () => {
//     await fetchProperties();
//   }, [fetchProperties]);

//   const values = {
//     data,
//     properties: data,
//     loading,
//     error,
//     fetchProperties,
//     retryFetch,
//     addProperty,
//     updateProperty,
//     deleteProperty,
//     getProperty,
//     getAllUsers,
//     getAllInspector,
//     createContractor,
//     createContractorUser,
//     createInspector,
//     setLoading,
//     setError,
//     clearError,
//     getAllContractors,
//   };

//   return (
//     <PropertyContext.Provider value={values}>
//       {children}
//     </PropertyContext.Provider>
//   );
// };

// export const usePropertyContext = () => useContext(PropertyContext);

// export default PropertyProvider;

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { authApi } from "../api/axiosConfig";

export const PropertyContext = createContext({});

const PropertyProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [companiesData, setCompaniesData] = useState(null);
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);
  console.log({ data });

  // Fetch properties with search, filter and pagination
  const fetchProperties = useCallback(
    async (isSearch = false) => {
      try {
        if (isSearch) {
          setSearchLoading(true);
        } else {
          setLoading(true);
        }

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

        const res = await authApi.get("client/project/index", { params });
        const properties = res.data || [];
        console.log({ res });

        setTotalPages(res.pagination?.totalPages || 0);
        setTotal(res.pagination?.total || properties.length);

        // Normalize data
        const normalizedProperties = properties.map((property) => ({
          ...property,
          isActive: property.status === "Active" || property.isActive === true,
          status:
            property.status || (property.isActive ? "active" : "inactive"),
        }));

        setData(normalizedProperties);
      } catch (err) {
        console.error("Error fetching properties:", err);
        const errorMessage =
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch properties";
        setError(errorMessage);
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

  const getAllCompanies = useCallback(async () => {
    setLoading(true);
    setError(false);
    console.log("inside");

    try {
      const res = await authApi.get("client/report/companies");
      if (res?.success || res?.data) {
        // 👈 typo fix too (see below)
        console.log({ res });
        setCompaniesData(res.data);
      }
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Reset to first page when status filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  // Fetch when dependencies change
  useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all") {
      fetchProperties(true); // search loader
    } else {
      fetchProperties(false); // normal loader
    }
  }, [fetchProperties]);

  // Toggle status
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`client/project/toggle-status/${id}`);
      await fetchProperties(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling property status:", err);
      return {
        success: false,
        error: err.response?.data?.message || "Failed to toggle status",
      };
    } finally {
      setLoading(false);
    }
  };

  // Add new property
  const addProperty = useCallback(
    async (propertyData) => {
      try {
        setError(null);
        const res = await authApi.post("client/project/store", propertyData);
        if (res.success) {
          await fetchProperties(); // Refresh the list
          return { success: true, data: res.data };
        }
        return { success: false, error: "Failed to add property" };
      } catch (err) {
        setError("Failed to add property");
        return {
          success: false,
          error: err.response?.data?.message || "Failed to add property",
        };
      }
    },
    [fetchProperties]
  );

  // Update property
  const updateProperty = useCallback(
    async (id, propertyData) => {
      try {
        setError(null);
        const res = await authApi.put(
          `client/project/update/${id}`,
          propertyData
        );
        if (res.success) {
          await fetchProperties(); // Refresh the list
          return { success: true };
        }
        return { success: false, error: "Failed to update property" };
      } catch (err) {
        setError("Failed to update property");
        return {
          success: false,
          error: err.response?.data?.message || "Failed to update property",
        };
      }
    },
    [fetchProperties]
  );

  // Delete property
  const deleteProperty = useCallback(
    async (id) => {
      try {
        setError(null);
        const res = await authApi.delete(`client/project/delete/${id}`);
        if (res.success) {
          await fetchProperties(); // Refresh the list
          return { success: true };
        }
        return { success: false, error: "Failed to delete property" };
      } catch (err) {
        setError("Failed to delete property");
        return {
          success: false,
          error: err.response?.data?.message || "Failed to delete property",
        };
      }
    },
    [fetchProperties]
  );

  // Get single property
  const getProperty = useCallback(async (id) => {
    try {
      setError(null);
      const res = await authApi.get(`client/project/edit/${id}`);
      if (res.success) {
        const property = res.data;
        const normalizedProperty = {
          ...property,
          isActive: property.status === "Active" || property.isActive === true,
          status:
            property.status || (property.isActive ? "active" : "inactive"),
        };
        return { success: true, data: normalizedProperty };
      }
      return { success: false, error: "Property not found" };
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch property");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to fetch property",
      };
    }
  }, []);

  // Get all users
  const getAllUsers = useCallback(async ({ companyId }) => {
    try {
      setError(null);
      const res = await authApi.get(
        `client/user/getAllUsers?companyId=${companyId}`
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to fetch users" };
    } catch (err) {
      setError("Failed to fetch users");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to fetch users",
      };
    }
  }, []);

  // Get all inspectors
  const getAllInspector = useCallback(async ({ companyId }) => {
    try {
      setError(null);
      const res = await authApi.get(
        `client/user/getAllInspector?companyId=${companyId}`
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to fetch inspectors" };
    } catch (err) {
      setError("Failed to fetch inspectors");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to fetch inspectors",
      };
    }
  }, []);

  // Get all contractors
  const getAllContractors = useCallback(async ({ projectId }) => {
    try {
      setError(null);
      const res = await authApi.get(
        `client/user/getAllContractor?projectId=${projectId}`
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to fetch contractors" };
    } catch (err) {
      setError("Failed to fetch contractors");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to fetch contractors",
      };
    }
  }, []);

  // Create contractor
  const createContractor = useCallback(async (contractorData) => {
    try {
      setError(null);
      const res = await authApi.post(
        "client/project/store/contractor",
        contractorData
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to create contractor" };
    } catch (err) {
      setError("Failed to create contractor");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to create contractor",
      };
    }
  }, []);

  // Create contractor user
  const createContractorUser = useCallback(async (userData) => {
    try {
      setError(null);
      const res = await authApi.post(
        "client/project/store/contractor/user",
        userData
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to create contractor user" };
    } catch (err) {
      setError("Failed to create contractor user");
      return {
        success: false,
        error:
          err.response?.data?.message || "Failed to create contractor user",
      };
    }
  }, []);

  // Create inspector
  const createInspector = useCallback(async (inspectorData) => {
    try {
      setError(null);
      const res = await authApi.post(
        "client/project/store/inspector",
        inspectorData
      );
      if (res.success) {
        return { success: true, data: res.data };
      }
      return { success: false, error: "Failed to create Inspector" };
    } catch (err) {
      setError("Failed to create Inspector");
      return {
        success: false,
        error: err.response?.data?.message || "Failed to create Inspector",
      };
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => setError(null), []);

  // Retry fetching
  const retryFetch = useCallback(async () => {
    await fetchProperties();
  }, [fetchProperties]);

  const values = {
    // Data structure
    data: {
      properties: data,
    },
    // Also provide direct access for backward compatibility
    data,
    properties: data,
    companiesData,
    getAllCompanies,

    // State
    loading,
    error,

    // Pagination
    currentPage,
    totalPages,
    itemsPerPage,
    total,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,

    // Search and filter
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,

    // Fetch functions
    fetchProperties,
    retryFetch,

    // Property CRUD
    addProperty,
    updateProperty,
    deleteProperty,
    getProperty,
    toggleStatus,

    // User management
    getAllUsers,
    getAllInspector,
    createContractor,
    createContractorUser,
    createInspector,
    getAllContractors,

    // Utility functions
    setLoading,
    setError,
    clearError,
  };

  return (
    <PropertyContext.Provider value={values}>
      {children}
    </PropertyContext.Provider>
  );
};

export const usePropertyContext = () => useContext(PropertyContext);

export default PropertyProvider;
