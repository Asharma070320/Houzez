import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const QualityIssueContext = createContext({});

const QualityIssueContextProvider = ({ children, projectId }) => {
  const [qualityIssues, setQualityIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchQualityIssues = async (projectId) => {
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

      const res = await authApi.get(`client/qualityIssue/index/`, {
        params,
      });

      if (res.success) {
        const qualityIssuesData = res.data || [];
        setQualityIssues(qualityIssuesData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || qualityIssuesData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(qualityIssuesData.length / itemsPerPage));
          setTotalCount(qualityIssuesData.length);
        }
      } else {
        setError(res.message || "Failed to fetch quality issues");
      }
    } catch (err) {
      console.error("Error fetching quality issues:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch quality issues";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  // Update quality issue status
  const updateQualityIssueStatus = async (qualityIssueId, status) => {
    try {
      setError(null);
      const response = await authApi.put(
        `client/qualityIssue/update/${qualityIssueId}`,
        {
          status,
        }
      );

      if (response.success) {
        // Update the local state
        setQualityIssues((prevIssues) =>
          prevIssues.map((issue) =>
            issue._id === qualityIssueId ? { ...issue, status: status } : issue
          )
        );
        return { success: true, data: response.data };
      } else {
        return {
          success: false,
          error: response.message || "Failed to update quality issue status",
        };
      }
    } catch (err) {
      console.error("Error updating quality issue status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update quality issue status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single quality issue for viewing details
  const getQualityIssue = async (qualityIssueId) => {
    try {
      setError(null);
      // Find quality issue from local state first
      const qualityIssue = qualityIssues.find((q) => q._id === qualityIssueId);
      if (qualityIssue) {
        return { success: true, data: qualityIssue };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "Quality issue not found" };
    } catch (err) {
      console.error("Error fetching quality issue:", err);
      const errorMessage =
        err.message || "Failed to fetch quality issue details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchQualityIssues(projectId);
  };

  const values = {
    // Data
    qualityIssues,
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
    fetchQualityIssues,
    getQualityIssue,
    updateQualityIssueStatus,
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
    <QualityIssueContext.Provider value={values}>
      {children}
    </QualityIssueContext.Provider>
  );
};

export const useQualityIssueContext = () => useContext(QualityIssueContext);

export default QualityIssueContextProvider;
