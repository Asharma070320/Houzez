import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const TrainingContext = createContext({});

const TrainingContextProvider = ({ children, projectId }) => {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchTrainings = async (projectId) => {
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

      const res = await authApi.get(`client/report/training/${projectId}`, {
        params,
      });

      if (res.success) {
        const trainingsData = res.data || [];
        setTrainings(trainingsData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || trainingsData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(trainingsData.length / itemsPerPage));
          setTotalCount(trainingsData.length);
        }
      } else {
        setError(res.message || "Failed to fetch trainings");
      }
    } catch (err) {
      console.error("Error fetching trainings:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch trainings";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  // Get single training for viewing details
  const getTraining = async (trainingId) => {
    try {
      setError(null);
      // Find training from local state first
      const training = trainings.find((t) => t._id === trainingId);
      if (training) {
        return { success: true, data: training };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "Training not found" };
    } catch (err) {
      console.error("Error fetching training:", err);
      const errorMessage = err.message || "Failed to fetch training details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchTrainings(projectId);
  };

  const values = {
    // Data
    trainings,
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
    fetchTrainings,
    getTraining,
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
    <TrainingContext.Provider value={values}>
      {children}
    </TrainingContext.Provider>
  );
};

export const useTrainingContext = () => useContext(TrainingContext);

export default TrainingContextProvider;
