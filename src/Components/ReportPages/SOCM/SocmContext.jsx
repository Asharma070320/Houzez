import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const SocmContext = createContext({});

const SocmContextProvider = ({ children }) => {
  const [socms, setSocms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [socmData, setSocmData] = useState(null);
  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch SOCMs with enhanced error handling
  const fetchSocms = async (projectId) => {
    if (!projectId) return;

    // setLoading(true);
    // setError(null);
    try {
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
      const res = await authApi.get(`client/report/socm/${projectId}`, {
        params,
      });

      if (res.success) {
        const socmsData = res.data || [];
        setSocms(socmsData);

        if (res.pagination) {
          setTotalPages(
            res.pagination.totatPages ||
              Math.ceil(socmsData.length / itemsPerPage)
          );
          setTotalCount(res.pagination.total || socmsData.length);
        } else {
          setTotalPages(Math.ceil(socmsData.length / itemsPerPage));
          setTotalCount(socmsData.length);
        }
        // Calculate total pages based on data length
      } else {
        setError(res.message || "Failed to fetch SOCMs");
      }
    } catch (err) {
      console.error("Error fetching SOCMs:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch SOCMs";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage, statusFilter]);
  // Get single SOCM for viewing details
  // const getSocm = async (socmId) => {
  //   try {
  //     setError(null);
  //     setLoading(true);
  //     const response = await authApi.get(`client/report/socm/detail/${socmId}`);

  //     if (response.success) {
  //       setSocmData(response.data[0]);
  //       return { success: true, data: response.data };
  //     } else {
  //       return {
  //         success: false,
  //         error: response.message || "Failed to fetch SOCM details",
  //       };
  //     }
  //   } catch (err) {
  //     console.error("Error fetching SOCM:", err);
  //     const errorMessage =
  //       err.response?.data?.message ||
  //       err.message ||
  //       "Failed to fetch SOCM details";
  //     setError(errorMessage);
  //     return { success: false, error: errorMessage };
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const getSocm = async (socmId) => {
    try {
      setError(null);
      setLoading(true);

      const response = await authApi.get(`client/report/socm/detail/${socmId}`);

      // Handle different response scenarios
      console.log("API Response:", response); // Debug log
      console.log("Response status:", response.status); // Debug log

      // Handle 304 Not Modified - data should still be available
      if (response.status === 304) {
        // For 304, the data might be in a different structure
        const data = response.data;
        if (data && (Array.isArray(data) ? data.length > 0 : true)) {
          const socmDetail = Array.isArray(data) ? data[0] : data;
          setSocmData(socmDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        }
      }

      // Handle normal successful response
      if (response.success || response.status === 200) {
        const data = response.data;
        if (data && (Array.isArray(data) ? data.length > 0 : true)) {
          const socmDetail = Array.isArray(data) ? data[0] : data;
          setSocmData(socmDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        } else {
          setError("SOCM data is empty");
          return { success: false, error: "SOCM data is empty" };
        }
      }

      // Handle unsuccessful response
      const errorMessage = response.message || "Failed to fetch SOCM details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } catch (err) {
      console.error("Error fetching SOCM:", err);

      // Handle axios error responses
      if (err.response) {
        console.log("Error response status:", err.response.status);
        console.log("Error response data:", err.response.data);

        // Even if there's an error status, check if data exists
        if (err.response.status === 304 && err.response.data) {
          const data = err.response.data;
          const socmDetail = Array.isArray(data) ? data[0] : data;
          setSocmData(socmDetail);
          return { success: true, data: Array.isArray(data) ? data : [data] };
        }
      }

      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch SOCM details";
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
    await fetchSocms(projectId);
  };

  const values = {
    // Data
    socms,
    totalPages,
    currentPage,
    itemsPerPage,
    socmData,
    // State
    loading,
    error,

    // State setters
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    setSocmData,
    // Fetch functions
    fetchSocms,
    getSocm,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,
    // Search functionality
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    totalCount,
    searchLoading,
  };

  return <SocmContext.Provider value={values}>{children}</SocmContext.Provider>;
};

export const useSocmContext = () => useContext(SocmContext);

export default SocmContextProvider;
