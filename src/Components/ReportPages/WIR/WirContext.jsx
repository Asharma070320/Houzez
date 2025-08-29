// import { createContext, useContext, useState } from "react";
// import { authApi } from "../../../api/axiosConfig";

// export const WirContext = createContext({});

// const WirContextProvider = ({ children }) => {
//   const [wirs, setWirs] = useState([]);
//   const [inspectors, setInspectors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Pagination state
//   const [totalPages, setTotalPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [totalCount, setTotalCount] = useState(0);
//   const [searchLoading, setSearchLoading] = useState(false);

//   // Fetch WIRs with enhanced error handling
//   const fetchWirs = async (projectId) => {
//     if (!projectId) return;

//     // setLoading(true);
//     // setError(null);
//     try {
//       if (searchTerm || statusFilter !== "all") {
//         setSearchLoading(true);
//       } else {
//         setLoading(true);
//       }

//       const params = {
//         page: currentPage,
//         limit: itemsPerPage,
//       };

//       // Add search term if provided
//       if (searchTerm) {
//         params.search = searchTerm;
//       }

//       // Add status filter if not "all"
//       if (statusFilter !== "all") {
//         params.status = statusFilter;
//       }
//       const res = await authApi.get(`client/report/wir/${projectId}`, {
//         params,
//       });

//       if (res.success) {
//         const wirsData = res.data || [];
//         setWirs(wirsData);
//         // Calculate total pages based on data length
//         setTotalPages(Math.ceil(wirsData.length / itemsPerPage));
//       } else {
//         setError(res.message || "Failed to fetch WIRs");
//       }
//     } catch (err) {
//       console.error("Error fetching WIRs:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to fetch WIRs";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch all inspectors
//   const fetchInspectors = async (companyId) => {
//     try {
//       const res = await authApi.get(
//         `client/user/getAllInspector?companyId=${companyId}`
//       );
//       if (res.success) {
//         setInspectors(res.data || []);
//       } else {
//         setError(res.message || "Failed to fetch inspectors");
//       }
//     } catch (err) {
//       console.error("Error fetching inspectors:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch inspectors";
//       setError(errorMessage);
//     }
//   };

//   // Update inspector for a WIR
//   const updateInspector = async (wirId, inspectorId) => {
//     try {
//       setError(null);
//       const response = await authApi.put(`client/report/wir/update/${wirId}`, {
//         inspectorId,
//       });

//       if (response.success) {
//         // Update the local state
//         setWirs((prevWirs) =>
//           prevWirs.map((wir) =>
//             wir._id === wirId ? { ...wir, inspectorId: inspectorId } : wir
//           )
//         );
//         return { success: true, data: response.data };
//       } else {
//         return {
//           success: false,
//           error: response.message || "Failed to update inspector",
//         };
//       }
//     } catch (err) {
//       console.error("Error updating inspector:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to update inspector";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Get single WIR for viewing details
//   const getWir = async (wirId) => {
//     try {
//       setError(null);
//       // Find WIR from local state first
//       const wir = wirs.find((w) => w._id === wirId);
//       if (wir) {
//         return { success: true, data: wir };
//       }

//       // If not found locally, could implement API call here
//       return { success: false, error: "WIR not found" };
//     } catch (err) {
//       console.error("Error fetching WIR:", err);
//       const errorMessage = err.message || "Failed to fetch WIR details";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async (projectId) => {
//     await fetchWirs(projectId);
//   };

//   const values = {
//     // Data
//     wirs,
//     inspectors,
//     totalPages,
//     currentPage,
//     itemsPerPage,

//     // State
//     loading,
//     error,

//     // State setters
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,

//     // Fetch functions
//     fetchWirs,
//     fetchInspectors,
//     getWir,
//     updateInspector,
//     retryFetch,

//     // Utility functions
//     setLoading,
//     setError,
//     clearError,
//   };

//   return <WirContext.Provider value={values}>{children}</WirContext.Provider>;
// };

// export const useWirContext = () => useContext(WirContext);

// export default WirContextProvider;

import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const WirContext = createContext({});

const WirContextProvider = ({ children }) => {
  const [wirs, setWirs] = useState([]);
  const [inspectors, setInspectors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Search functionality - same as MIR
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch WIRs with search parameters - updated to match MIR functionality
  const fetchWirs = async (projectId) => {
    if (!projectId) return;

    try {
      // Show search loading only when searching
      if (searchTerm || statusFilter !== "all") {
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

      const res = await authApi.get(`client/report/wir/${projectId}`, {
        params,
      });

      if (res.success) {
        const wirsData = res.data || [];
        setWirs(wirsData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || wirsData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(wirsData.length / itemsPerPage));
          setTotalCount(wirsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch WIRs");
      }
    } catch (err) {
      console.error("Error fetching WIRs:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch WIRs";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  // Reset current page when search/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage, statusFilter]);

  // Fetch all inspectors
  const fetchInspectors = async (companyId) => {
    try {
      const res = await authApi.get(
        `client/user/getAllInspector?companyId=${companyId}`
      );
      if (res.success) {
        setInspectors(res.data || []);
      } else {
        setError(res.message || "Failed to fetch inspectors");
      }
    } catch (err) {
      console.error("Error fetching inspectors:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch inspectors";
      setError(errorMessage);
    }
  };

  // Update inspector for a WIR
  const updateInspector = async (wirId, inspectorId) => {
    try {
      setError(null);
      const response = await authApi.put(`client/report/wir/update/${wirId}`, {
        inspectorId,
      });

      if (response.success) {
        // Update the local state
        setWirs((prevWirs) =>
          prevWirs.map((wir) =>
            wir._id === wirId ? { ...wir, inspectorId: inspectorId } : wir
          )
        );
        return { success: true, data: response.data };
      } else {
        return {
          success: false,
          error: response.message || "Failed to update inspector",
        };
      }
    } catch (err) {
      console.error("Error updating inspector:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update inspector";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single WIR for viewing details
  const getWir = async (wirId) => {
    try {
      setError(null);
      // Find WIR from local state first
      const wir = wirs.find((w) => w._id === wirId);
      if (wir) {
        return { success: true, data: wir };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "WIR not found" };
    } catch (err) {
      console.error("Error fetching WIR:", err);
      const errorMessage = err.message || "Failed to fetch WIR details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchWirs(projectId);
  };

  const values = {
    // Data
    wirs,
    inspectors,
    totalPages,
    currentPage,
    itemsPerPage,

    // State
    loading,
    error,

    // State setters
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,

    // Search functionality
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    totalCount,
    searchLoading,

    // Fetch functions
    fetchWirs,
    fetchInspectors,
    getWir,
    updateInspector,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,
  };

  return <WirContext.Provider value={values}>{children}</WirContext.Provider>;
};

export const useWirContext = () => useContext(WirContext);

export default WirContextProvider;
