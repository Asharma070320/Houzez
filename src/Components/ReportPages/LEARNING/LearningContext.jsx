import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const LearningContext = createContext({});

const LearningContextProvider = ({ children, projectId }) => {
  const [learnings, setLearnings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [impactFilter, setImpactFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch Learnings with enhanced error handling
  const fetchLearnings = async (projectId) => {
    if (!projectId) return;
    console.log("inside fetch");

    try {
      // Show search loading only when searching
      if (searchTerm || impactFilter !== "all") {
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

      // Add impact filter if not "all"
      if (impactFilter !== "all") {
        params.impact = impactFilter;
      }

      const res = await authApi.get(`client/report/learnings/${projectId}`, {
        params,
      });

      if (res.success) {
        const learningsData = res.data || [];
        setLearnings(learningsData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || learningsData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(learningsData.length / itemsPerPage));
          setTotalCount(learningsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch Learnings");
      }
    } catch (err) {
      console.error("Error fetching Learnings:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch Learnings";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage, impactFilter]);

  // Get single Learning for viewing details
  const getLearning = async (learningId) => {
    try {
      setError(null);
      // Find Learning from local state first
      const learning = learnings.find((l) => l._id === learningId);
      if (learning) {
        return { success: true, data: learning };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "Learning not found" };
    } catch (err) {
      console.error("Error fetching Learning:", err);
      const errorMessage = err.message || "Failed to fetch Learning details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchLearnings(projectId);
  };

  const values = {
    // Data
    learnings,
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
    fetchLearnings,
    getLearning,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm,
    setSearchTerm,
    impactFilter,
    setImpactFilter,
    totalCount,
    searchLoading,
  };

  return (
    <LearningContext.Provider value={values}>
      {children}
    </LearningContext.Provider>
  );
};

export const useLearningContext = () => useContext(LearningContext);

export default LearningContextProvider;
