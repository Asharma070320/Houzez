import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const MarContext = createContext({});

const MarContextProvider = ({ children, projectId }) => {
  const [mars, setMars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch MARs with enhanced error handling
  // const fetchMars = async (projectId) => {
  //   if (!projectId) return;

  //   // setLoading(true);
  //   // setError(null);
  //   try {
  //     if (isSearch) {
  //       setSearchLoading(true);
  //     } else {
  //       setLoading(true);
  //     }

  //     const params = {
  //       page: currentPage,
  //       limit: itemsPerPage,
  //     };

  //     // Add search term if provided
  //     if (searchTerm) {
  //       params.search = searchTerm;
  //     }

  //     // Add status filter if not "all"
  //     if (statusFilter !== "all") {
  //       params.status = statusFilter;
  //     }
  //     const res = await authApi.get(`client/report/mar/${projectId}`, {
  //       params,
  //     });

  //     if (res.success) {
  //       const marsData = res.data || [];
  //       setMars(marsData);
  //       // Calculate total pages based on data length
  //       setTotalPages(Math.ceil(marsData.length / itemsPerPage));
  //       setTotalCount(res?.pagination?.total);
  //     } else {
  //       setError(res.message || "Failed to fetch MARs");
  //     }
  //   } catch (err) {
  //     console.error("Error fetching MARs:", err);
  //     const errorMessage =
  //       err.response?.data?.message || err.message || "Failed to fetch MARs";
  //     setError(errorMessage);
  //   } finally {
  //     if (isSearch) {
  //       setSearchLoading(false);
  //     } else {
  //       setLoading(false);
  //     }
  //   }
  // };
  const fetchMars = async (projectId) => {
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

      const res = await authApi.get(`client/report/mar/${projectId}`, {
        params,
      });

      if (res.success) {
        const marsData = res.data || [];
        setMars(marsData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || marsData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(marsData.length / itemsPerPage));
          setTotalCount(marsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch MARs");
      }
    } catch (err) {
      console.error("Error fetching MARs:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch MARs";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage, statusFilter]);

  // useEffect(() => {
  //   if (searchTerm !== "" || statusFilter !== "all") {
  //     fetchMars(projectId, true); // search loader
  //   } else {
  //     fetchMars(projectId, false); // normal loader
  //   }
  // }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  // Update MAR status
  const updateMarStatus = async (marId, status) => {
    try {
      setError(null);
      const response = await authApi.put(`client/report/mar/update/${marId}`, {
        status,
      });

      if (response.success) {
        // Update the local state
        setMars((prevMars) =>
          prevMars.map((mar) =>
            mar._id === marId ? { ...mar, status: status } : mar
          )
        );
        return { success: true, data: response.data };
      } else {
        return {
          success: false,
          error: response.message || "Failed to update MAR status",
        };
      }
    } catch (err) {
      console.error("Error updating MAR status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update MAR status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single MAR for viewing details
  const getMar = async (marId) => {
    try {
      setError(null);
      // Find MAR from local state first
      const mar = mars.find((m) => m._id === marId);
      if (mar) {
        return { success: true, data: mar };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "MAR not found" };
    } catch (err) {
      console.error("Error fetching MAR:", err);
      const errorMessage = err.message || "Failed to fetch MAR details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchMars(projectId);
  };

  const values = {
    // Data
    mars,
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

    // Fetch functions
    fetchMars,
    getMar,
    updateMarStatus,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    totalCount,
    searchLoading,
  };

  return <MarContext.Provider value={values}>{children}</MarContext.Provider>;
};

export const useMarContext = () => useContext(MarContext);

export default MarContextProvider;
