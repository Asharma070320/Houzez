// // import { createContext, useContext, useEffect, useState } from "react";
// // import { authApi } from "../api/axiosConfig";

// // export const PropertyContext = createContext({});

// // const PropertyProvider = ({ children }) => {
// //   const [data, setData] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);

// //   // Fetch properties
// //   const fetchProperties = async () => {
// //     setLoading(true);
// //     setError(null);
// //     try {
// //       const res = await authApi.get("client/project/index");
// //       const properties = res.data || [];
// //       console.log("properties", properties);

// //       // Normalize data
// //       const normalizedProperties = properties.map((property) => ({
// //         ...property,
// //         isActive: property.status === "Active" || property.isActive === true,
// //         status: property.status || (property.isActive ? "active" : "inactive"),
// //       }));

// //       console.log("normalized properties", normalizedProperties);
// //       setData(normalizedProperties);
// //     } catch (err) {
// //       setError("Failed to fetch properties");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchProperties();
// //   }, []);

// //   // Add new property
// //   const addProperty = async (propertyData) => {
// //     try {
// //       setError(null);
// //       const res = await authApi.post("client/project/store", propertyData);
// //       if (res.data.success) {
// //         await fetchProperties(); // Refresh the list
// //         return { success: true, data: res.data.data };
// //       }
// //       return { success: false, error: "Failed to add property" };
// //     } catch (err) {
// //       setError("Failed to add property");
// //       return {
// //         success: false,
// //         error: err.response?.data?.message || "Failed to add property",
// //       };
// //     }
// //   };

// //   // Update property
// //   const updateProperty = async (id, propertyData) => {
// //     try {
// //       setError(null);
// //       const res = await authApi.put(
// //         `client/project/update/${id}`,
// //         propertyData
// //       );
// //       if (res.success) {
// //         await fetchProperties(); // Refresh the list
// //         return { success: true };
// //       }
// //       return { success: false, error: "Failed to update property" };
// //     } catch (err) {
// //       setError("Failed to update property");
// //       return {
// //         success: false,
// //         error: err.response?.data?.message || "Failed to update property",
// //       };
// //     }
// //   };

// //   // Delete property
// //   const deleteProperty = async (id) => {
// //     try {
// //       setError(null);
// //       const res = await authApi.delete(`client/project/delete/${id}`);
// //       if (res.data.success) {
// //         await fetchProperties(); // Refresh the list
// //         return { success: true };
// //       }
// //       return { success: false, error: "Failed to delete property" };
// //     } catch (err) {
// //       setError("Failed to delete property");
// //       return {
// //         success: false,
// //         error: err.response?.data?.message || "Failed to delete property",
// //       };
// //     }
// //   };

// //   // Get single property
// //   const getProperty = async (id) => {
// //     try {
// //       setError(null);
// //       const res = await authApi.get(`client/project/edit/${id}`);
// //       console.log("res for get property", res);
// //       if (res.success) {
// //         const property = res.data;
// //         const normalizedProperty = {
// //           ...property,
// //           isActive: property.status === "Active" || property.isActive === true,
// //           status:
// //             property.status || (property.isActive ? "active" : "inactive"),
// //         };
// //         return { success: true, data: normalizedProperty };
// //       }
// //       return { success: false, error: "Property not found" };
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Failed to fetch property");
// //       return {
// //         success: false,
// //         error: err.response?.data?.message || "Failed to fetch property",
// //       };
// //     }
// //   };

// //   // Clear error
// //   const clearError = () => setError(null);

// //   // Retry fetching
// //   const retryFetch = async () => {
// //     await fetchProperties();
// //   };

// //   const values = {
// //     data,
// //     properties: data,
// //     loading,
// //     error,
// //     fetchProperties,
// //     retryFetch,
// //     addProperty,
// //     updateProperty,
// //     deleteProperty,
// //     getProperty,
// //     setLoading,
// //     setError,
// //     clearError,
// //   };

// //   return (
// //     <PropertyContext.Provider value={values}>
// //       {children}
// //     </PropertyContext.Provider>
// //   );
// // };

// // export const usePropertyContext = () => useContext(PropertyContext);

// // export default PropertyProvider;
// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";

// export const PropertyContext = createContext({});

// const PropertyProvider = ({ children }) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch properties
//   const fetchProperties = async () => {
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
//   };

//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   // Add new property
//   const addProperty = async (propertyData) => {
//     try {
//       setError(null);
//       const res = await authApi.post("client/project/store", propertyData);
//       if (res.data.success) {
//         await fetchProperties(); // Refresh the list
//         return { success: true, data: res.data.data };
//       }
//       return { success: false, error: "Failed to add property" };
//     } catch (err) {
//       setError("Failed to add property");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to add property",
//       };
//     }
//   };

//   // Update property
//   const updateProperty = async (id, propertyData) => {
//     try {
//       setError(null);
//       const res = await authApi.put(
//         `client/project/update/${id}`,
//         propertyData
//       );
//       if (res.success) {
//         await fetchProperties(); // Refresh the list
//         return { success: true };
//       }
//       return { success: false, error: "Failed to update property" };
//     } catch (err) {
//       setError("Failed to update property");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to update property",
//       };
//     }
//   };

//   // Delete property
//   const deleteProperty = async (id) => {
//     try {
//       setError(null);
//       const res = await authApi.delete(`client/project/delete/${id}`);
//       if (res.data.success) {
//         await fetchProperties(); // Refresh the list
//         return { success: true };
//       }
//       return { success: false, error: "Failed to delete property" };
//     } catch (err) {
//       setError("Failed to delete property");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to delete property",
//       };
//     }
//   };

//   // Get single property
//   const getProperty = async (id) => {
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
//   };

//   // Create contractor
//   const createContractor = async (contractorData) => {
//     try {
//       setError(null);
//       const res = await authApi.post(
//         "client/project/store/contractor",
//         contractorData
//       );
//       if (res.data.success) {
//         return { success: true, data: res.data.data };
//       }
//       return { success: false, error: "Failed to create contractor" };
//     } catch (err) {
//       setError("Failed to create contractor");
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to create contractor",
//       };
//     }
//   };

//   // Create contractor user
//   const createContractorUser = async (userData) => {
//     try {
//       setError(null);
//       const res = await authApi.post(
//         "client/project/store/contractor/user",
//         userData
//       );
//       if (res.data.success) {
//         return { success: true, data: res.data.data };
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
//   };

//   // Fetch contractors for a project
//   const fetchContractors = async (projectId) => {
//     try {
//       setError(null);
//       const res = await authApi.get(`client/project/${projectId}/contractors`);
//       if (res.data.success) {
//         return { success: true, data: res.data.data };
//       }
//       return { success: false, error: "Failed to fetch contractors" };
//     } catch (err) {
//       return {
//         success: false,
//         error: err.response?.data?.message || "Failed to fetch contractors",
//       };
//     }
//   };

//   // Clear error
//   const clearError = () => setError(null);

//   // Retry fetching
//   const retryFetch = async () => {
//     await fetchProperties();
//   };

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
//     createContractor,
//     createContractorUser,
//     fetchContractors,
//     setLoading,
//     setError,
//     clearError,
//   };

//   return (
//     <PropertyContext.Provider value={values}>
//       {children}
//     </PropertyContext.Provider>
//   );
// };

// export const usePropertyContext = () => useContext(PropertyContext);

// export default PropertyProvider;

import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const PropertyContext = createContext({});

const PropertyProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch properties
  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.get("client/project/index");
      const properties = res.data || [];
      console.log("properties", properties);

      // Normalize data
      const normalizedProperties = properties.map((property) => ({
        ...property,
        isActive: property.status === "Active" || property.isActive === true,
        status: property.status || (property.isActive ? "active" : "inactive"),
      }));

      console.log("normalized properties", normalizedProperties);
      setData(normalizedProperties);
    } catch (err) {
      setError("Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Add new property
  const addProperty = async (propertyData) => {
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
  };

  // Update property
  const updateProperty = async (id, propertyData) => {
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
  };

  // Delete property
  const deleteProperty = async (id) => {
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
  };

  // Get single property
  const getProperty = async (id) => {
    try {
      setError(null);
      const res = await authApi.get(`client/project/edit/${id}`);
      console.log("res for get property", res);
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
  };

  // Create contractor
  const createContractor = async (contractorData) => {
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
  };

  // Create contractor user
  const createContractorUser = async (userData) => {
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
  };

  // Clear error
  const clearError = () => setError(null);

  // Retry fetching
  const retryFetch = async () => {
    await fetchProperties();
  };

  const values = {
    data,
    properties: data,
    loading,
    error,
    fetchProperties,
    retryFetch,
    addProperty,
    updateProperty,
    deleteProperty,
    getProperty,
    createContractor,
    createContractorUser,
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
