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

  // Fetch NCRs with enhanced error handling
  const fetchNcrs = async (projectId) => {
    if (!projectId) return;

    setLoading(true);
    setError(null);
    try {
      const res = await authApi.get(`client/report/socm/${projectId}?ncr=true`);

      if (res.success) {
        const ncrsData = res.data || [];
        setNcrs(ncrsData);
        console.log({ ncrs }, "ncrh");
        // console.log({ ncrData });

        // Calculate total pages based on data length
        setTotalPages(Math.ceil(ncrsData.length / itemsPerPage));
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
    }
  };

  // Get single NCR for viewing details
  const getNcr = async (ncrId) => {
    try {
      setError(null);
      setLoading(true);
      const response = await authApi.get(`client/report/socm/detail/${ncrId}`);

      if (response.success) {
        setNcrData(response.data[0]);
        return { success: true, data: response.data };
      } else {
        return {
          success: false,
          error: response.message || "Failed to fetch NCR details",
        };
      }
    } catch (err) {
      console.error("Error fetching NCR:", err);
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
    // State
    loading,
    error,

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
  };

  return <NcrContext.Provider value={values}>{children}</NcrContext.Provider>;
};

export const useNcrContext = () => useContext(NcrContext);

export default NcrContextProvider;
