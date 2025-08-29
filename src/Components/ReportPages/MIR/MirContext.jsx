// import { createContext, useContext, useState } from "react";
// import { authApi } from "../../../api/axiosConfig";

// export const MirContext = createContext({});

// const MirContextProvider = ({ children }) => {
//   const [mirs, setMirs] = useState([]);
//   const [inspectors, setInspectors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Pagination state
//   const [totalPages, setTotalPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // Fetch MIRs with enhanced error handling
//   const fetchMirs = async (projectId) => {
//     if (!projectId) return;

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get(`client/report/mir/${projectId}`);

//       if (res.success) {
//         const mirsData = res.data || [];
//         setMirs(mirsData);
//         // Calculate total pages based on data length
//         setTotalPages(Math.ceil(mirsData.length / itemsPerPage));
//       } else {
//         setError(res.message || "Failed to fetch MIRs");
//       }
//     } catch (err) {
//       console.error("Error fetching MIRs:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to fetch MIRs";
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

//   // Update inspector for a MIR
//   const updateInspector = async (mirId, inspectorId) => {
//     try {
//       setError(null);
//       const response = await authApi.put(`client/report/mir/update/${mirId}`, {
//         inspectorId,
//       });

//       if (response.success) {
//         // Update the local state
//         setMirs((prevMirs) =>
//           prevMirs.map((mir) =>
//             mir._id === mirId ? { ...mir, inspectorId: inspectorId } : mir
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

//   // Get single MIR for viewing details
//   const getMir = async (mirId) => {
//     try {
//       setError(null);
//       // Find MIR from local state first
//       const mir = mirs.find((m) => m._id === mirId);
//       if (mir) {
//         return { success: true, data: mir };
//       }

//       // If not found locally, could implement API call here
//       return { success: false, error: "MIR not found" };
//     } catch (err) {
//       console.error("Error fetching MIR:", err);
//       const errorMessage = err.message || "Failed to fetch MIR details";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async (projectId) => {
//     await fetchMirs(projectId);
//   };

//   const values = {
//     // Data
//     mirs,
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
//     fetchMirs,
//     fetchInspectors,
//     getMir,
//     updateInspector,
//     retryFetch,

//     // Utility functions
//     setLoading,
//     setError,
//     clearError,
//   };

//   return <MirContext.Provider value={values}>{children}</MirContext.Provider>;
// };

// export const useMirContext = () => useContext(MirContext);

// export default MirContextProvider;
import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const MirContext = createContext({});

const MirContextProvider = ({ children }) => {
  const [mirs, setMirs] = useState([]);
  const [inspectors, setInspectors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Search functionality - similar to MAR
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch MIRs with search parameters - updated to match MAR functionality
  const fetchMirs = async (projectId) => {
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

      const res = await authApi.get(`client/report/mir/${projectId}`, {
        params,
      });

      if (res.success) {
        const mirsData = res.data || [];
        setMirs(mirsData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || mirsData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(mirsData.length / itemsPerPage));
          setTotalCount(mirsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch MIRs");
      }
    } catch (err) {
      console.error("Error fetching MIRs:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch MIRs";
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

  // Update inspector for a MIR
  const updateInspector = async (mirId, inspectorId) => {
    try {
      setError(null);
      const response = await authApi.put(`client/report/mir/update/${mirId}`, {
        inspectorId,
      });

      if (response.success) {
        // Update the local state
        setMirs((prevMirs) =>
          prevMirs.map((mir) =>
            mir._id === mirId ? { ...mir, inspectorId: inspectorId } : mir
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

  // Get single MIR for viewing details
  const getMir = async (mirId) => {
    try {
      setError(null);
      // Find MIR from local state first
      const mir = mirs.find((m) => m._id === mirId);
      if (mir) {
        return { success: true, data: mir };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "MIR not found" };
    } catch (err) {
      console.error("Error fetching MIR:", err);
      const errorMessage = err.message || "Failed to fetch MIR details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchMirs(projectId);
  };

  const values = {
    // Data
    mirs,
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
    fetchMirs,
    fetchInspectors,
    getMir,
    updateInspector,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,
  };

  return <MirContext.Provider value={values}>{children}</MirContext.Provider>;
};

export const useMirContext = () => useContext(MirContext);

export default MirContextProvider;
