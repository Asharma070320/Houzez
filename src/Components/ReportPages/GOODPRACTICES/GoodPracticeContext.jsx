import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const GoodPracticeContext = createContext({});

const GoodPracticeContextProvider = ({ children, projectId }) => {
  const [goodPractices, setGoodPractices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchGoodPractices = async (projectId) => {
    if (!projectId) return;

    try {
      // Show search loading only when searching
      if (searchTerm) {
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

      const res = await authApi.get(
        `client/report/goodPractices/${projectId}`,
        {
          params,
        }
      );

      if (res.success) {
        const goodPracticesData = res.data || [];
        setGoodPractices(goodPracticesData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || goodPracticesData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(goodPracticesData.length / itemsPerPage));
          setTotalCount(goodPracticesData.length);
        }
      } else {
        setError(res.message || "Failed to fetch good practices");
      }
    } catch (err) {
      console.error("Error fetching good practices:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch good practices";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  // Get single good practice for viewing details
  const getGoodPractice = async (goodPracticeId) => {
    try {
      setError(null);
      // Find good practice from local state first
      const goodPractice = goodPractices.find(
        (gp) => gp._id === goodPracticeId
      );
      if (goodPractice) {
        return { success: true, data: goodPractice };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "Good practice not found" };
    } catch (err) {
      console.error("Error fetching good practice:", err);
      const errorMessage =
        err.message || "Failed to fetch good practice details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchGoodPractices(projectId);
  };

  const values = {
    // Data
    goodPractices,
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
    fetchGoodPractices,
    getGoodPractice,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm,
    setSearchTerm,
    totalCount,
    searchLoading,
  };

  return (
    <GoodPracticeContext.Provider value={values}>
      {children}
    </GoodPracticeContext.Provider>
  );
};

export const useGoodPracticeContext = () => useContext(GoodPracticeContext);

export default GoodPracticeContextProvider;
