// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../../../api/axiosConfig";

// export const NcrContext = createContext({});

// const NcrContextProvider = ({ children }) => {
//   const [ncrs, setNcrs] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [ncrData, setNcrData] = useState(null);
//   // Pagination state
//   const [totalPages, setTotalPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // Fetch NCRs with enhanced error handling
//   const fetchNcrs = async (projectId) => {
//     if (!projectId) return;

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get(`client/report/socm/${projectId}?ncr=true`);

//       if (res.success) {
//         const ncrsData = res.data || [];
//         setNcrs(ncrsData);
//         console.log({ ncrs }, "ncrh");
//         // console.log({ ncrData });

//         // Calculate total pages based on data length
//         setTotalPages(Math.ceil(ncrsData.length / itemsPerPage));
//       } else {
//         setError(res.message || "Failed to fetch NCRs");
//       }
//     } catch (err) {
//       console.error("Error fetching NCRs:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to fetch NCRs";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get single NCR for viewing details
//   // const getNcr = async (ncrId) => {
//   //   try {
//   //     setError(null);
//   //     setLoading(true);
//   //     const response = await authApi.get(`client/report/socm/detail/${ncrId}`);

//   //     if (response.success) {
//   //       setNcrData(response.data[0]);
//   //       return { success: true, data: response.data };
//   //     } else {
//   //       return {
//   //         success: false,
//   //         error: response.message || "Failed to fetch NCR details",
//   //       };
//   //     }
//   //   } catch (err) {
//   //     console.error("Error fetching NCR:", err);
//   //     const errorMessage =
//   //       err.response?.data?.message ||
//   //       err.message ||
//   //       "Failed to fetch NCR details";
//   //     setError(errorMessage);
//   //     return { success: false, error: errorMessage };
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const getNcr = async (ncrId) => {
//     try {
//       setError(null);
//       setLoading(true);

//       const response = await authApi.get(`client/report/socm/detail/${ncrId}`);

//       // Debug logs
//       console.log("NCR API Response:", response);
//       console.log("Response status:", response.status);

//       // Handle 304 Not Modified
//       if (response.status === 304) {
//         const data = response.data;
//         if (data && (Array.isArray(data) ? data.length > 0 : true)) {
//           const ncrDetail = Array.isArray(data) ? data[0] : data;
//           setNcrData(ncrDetail);
//           return { success: true, data: Array.isArray(data) ? data : [data] };
//         }
//       }

//       // Handle normal successful response
//       if (response.success || response.status === 200) {
//         const data = response.data;
//         if (data && (Array.isArray(data) ? data.length > 0 : true)) {
//           const ncrDetail = Array.isArray(data) ? data[0] : data;
//           setNcrData(ncrDetail);
//           return { success: true, data: Array.isArray(data) ? data : [data] };
//         } else {
//           setError("NCR data is empty");
//           return { success: false, error: "NCR data is empty" };
//         }
//       }

//       // Handle unsuccessful response
//       const errorMessage = response.message || "Failed to fetch NCR details";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     } catch (err) {
//       console.error("Error fetching NCR:", err);

//       // Handle axios error responses
//       if (err.response) {
//         console.log("Error response status:", err.response.status);
//         console.log("Error response data:", err.response.data);

//         // Still check for usable data in error response
//         if (err.response.status === 304 && err.response.data) {
//           const data = err.response.data;
//           const ncrDetail = Array.isArray(data) ? data[0] : data;
//           setNcrData(ncrDetail);
//           return { success: true, data: Array.isArray(data) ? data : [data] };
//         }
//       }

//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch NCR details";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async (projectId) => {
//     await fetchNcrs(projectId);
//   };

//   const values = {
//     // Data
//     ncrs,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     ncrData,
//     // State
//     loading,
//     error,

//     // State setters
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     setNcrData,
//     // Fetch functions
//     fetchNcrs,
//     getNcr,
//     retryFetch,

//     // Utility functions
//     setLoading,
//     setError,
//     clearError,
//   };

//   return <NcrContext.Provider value={values}>{children}</NcrContext.Provider>;
// };

// export const useNcrContext = () => useContext(NcrContext);

// export default NcrContextProvider;

import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const NcrContext = createContext({});

const NcrContextProvider = ({ children }) => {
  const [ncrs, setNcrs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ncrData, setNcrData] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Search functionality - matching SOCM
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch NCRs with enhanced error handling - matching SOCM pattern
  const fetchNcrs = async (projectId) => {
    if (!projectId) return;

    try {
      if (searchTerm || statusFilter !== "all") {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }

      const params = {
        page: currentPage,
        limit: itemsPerPage,
        ncr: true, // This ensures we only get NCR records
      };

      // Add search term if provided
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Add status filter if not "all"
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const res = await authApi.get(`client/report/socm/${projectId}`, {
        params,
      });

      if (res.success) {
        const ncrsData = res.data || [];
        setNcrs(ncrsData);

        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(ncrsData.length / itemsPerPage)
          );
          setTotalCount(res.pagination.total || ncrsData.length);
        } else {
          setTotalPages(Math.ceil(ncrsData.length / itemsPerPage));
          setTotalCount(ncrsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch NCRs");
      }
    } catch (err) {
      console.error("Error fetching NCRs:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch NCRs";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  // Reset to page 1 when search/filter changes - matching SOCM
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage, statusFilter]);

  const getNcr = async (ncrId) => {
    try {
      setError(null);
      setLoading(true);

      const response = await authApi.get(`client/report/socm/detail/${ncrId}`);

      // Handle different response scenarios
      console.log("NCR API Response:", response);
      console.log("Response status:", response.status);

      // Handle 304 Not Modified
      if (response.status === 304) {
        const data = response.data;
        if (data && (Array.isArray(data) ? data.length > 0 : true)) {
          const ncrDetail = Array.isArray(data) ? data[0] : data;
          setNcrData(ncrDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        }
      }

      // Handle normal successful response
      if (response.success || response.status === 200) {
        const data = response.data;
        if (data && (Array.isArray(data) ? data.length > 0 : true)) {
          const ncrDetail = Array.isArray(data) ? data[0] : data;
          setNcrData(ncrDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        } else {
          setError("NCR data is empty");
          return { success: false, error: "NCR data is empty" };
        }
      }

      // Handle unsuccessful response
      const errorMessage = response.message || "Failed to fetch NCR details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } catch (err) {
      console.error("Error fetching NCR:", err);

      // Handle axios error responses
      if (err.response) {
        console.log("Error response status:", err.response.status);
        console.log("Error response data:", err.response.data);

        // Still check for usable data in error response
        if (err.response.status === 304 && err.response.data) {
          const data = err.response.data;
          const ncrDetail = Array.isArray(data) ? data[0] : data;
          setNcrData(ncrDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        }
      }

      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch NCR details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchNcrs(projectId);
  };

  const values = {
    // Data
    ncrs,
    totalPages,
    currentPage,
    itemsPerPage,
    ncrData,
    totalCount,

    // State
    loading,
    error,
    searchLoading,

    // State setters
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    setNcrData,

    // Fetch functions
    fetchNcrs,
    getNcr,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,

    // Search functionality - matching SOCM
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
  };

  return <NcrContext.Provider value={values}>{children}</NcrContext.Provider>;
};

export const useNcrContext = () => useContext(NcrContext);

export default NcrContextProvider;
