import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../../../api/axiosConfig";

export const ConcreteContext = createContext({});

const ConcreteContextProvider = ({ children, projectId }) => {
  const [concretes, setConcretes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  //   const [statusFilter, setStatusFilter] = useState("all");
  //const [gradeFilter, setGradeFilter] = useState("all");
  const [totalCount, setTotalCount] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchConcretes = async (projectId) => {
    if (!projectId) return;

    try {
      // Show search loading only when searching
      //   if (searchTerm || statusFilter !== "all" || gradeFilter !== "all") {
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

      // Add grade filter if not "all"
      //   if (gradeFilter !== "all") {
      //     params.grade = gradeFilter;
      //   }

      // Add status filter if not "all"
      //   if (statusFilter !== "all") {
      //     params.status = statusFilter;
      //   }

      const res = await authApi.get(`client/report/concrete/${projectId}`, {
        params,
      });

      if (res.success) {
        const concretesData = res.data || [];
        setConcretes(concretesData);

        // Use the pagination data from the API response
        if (res.pagination) {
          setTotalPages(
            res.pagination.totalPages ||
              Math.ceil(res.pagination.total / itemsPerPage)
          );
          setTotalCount(res.pagination.total || concretesData.length);
        } else {
          // Fallback calculation if no pagination data
          setTotalPages(Math.ceil(concretesData.length / itemsPerPage));
          setTotalCount(concretesData.length);
        }
      } else {
        setError(res.message || "Failed to fetch concrete reports");
      }
    } catch (err) {
      console.error("Error fetching concrete reports:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch concrete reports";
      setError(errorMessage);
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);
  //}, [searchTerm, itemsPerPage, statusFilter, gradeFilter]);

  // Update concrete status
  const updateConcreteStatus = async (concreteId, status) => {
    try {
      setError(null);
      const response = await authApi.put(
        `client/report/concrete/update/${concreteId}`,
        {
          status,
        }
      );

      if (response.success) {
        // Update the local state
        setConcretes((prevConcretes) =>
          prevConcretes.map((concrete) =>
            concrete._id === concreteId
              ? { ...concrete, status: status }
              : concrete
          )
        );
        return { success: true, data: response.data };
      } else {
        return {
          success: false,
          error: response.message || "Failed to update concrete status",
        };
      }
    } catch (err) {
      console.error("Error updating concrete status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update concrete status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single concrete for viewing details
  const getConcrete = async (concreteId) => {
    try {
      setError(null);
      // Find concrete from local state first
      const concrete = concretes.find((c) => c._id === concreteId);
      if (concrete) {
        return { success: true, data: concrete };
      }

      // If not found locally, could implement API call here
      return { success: false, error: "Concrete report not found" };
    } catch (err) {
      console.error("Error fetching concrete:", err);
      const errorMessage = err.message || "Failed to fetch concrete details";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async (projectId) => {
    await fetchConcretes(projectId);
  };

  const values = {
    // Data
    concretes,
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
    fetchConcretes,
    getConcrete,
    updateConcreteStatus,
    retryFetch,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm,
    setSearchTerm,
    //statusFilter,
    //setStatusFilter,
    //gradeFilter,
    //setGradeFilter,
    totalCount,
    searchLoading,
  };

  return (
    <ConcreteContext.Provider value={values}>
      {children}
    </ConcreteContext.Provider>
  );
};

export const useConcreteContext = () => useContext(ConcreteContext);

export default ConcreteContextProvider;
