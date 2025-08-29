import { useState, useMemo, useEffect } from "react";
import { useGoodPracticeContext } from "./GoodPracticeContext";
import toast from "react-hot-toast";

const useGoodPractice = (projectId) => {
  const {
    goodPractices,
    loading,
    error,
    setLoading,
    setError,
    fetchGoodPractices,
    getGoodPractice,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    searchTerm,
    setSearchTerm,
    totalCount,
    searchLoading,
  } = useGoodPracticeContext(projectId);

  // UI State
  const [selectedGoodPractice, setSelectedGoodPractice] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch good practices on component mount
  useEffect(() => {
    if (projectId) {
      fetchGoodPractices(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm]);

  // Transform good practice data for consistent structure
  const goodPracticeData = useMemo(() => {
    return (goodPractices || []).map((item) => ({
      id: item._id,
      title: item.title || "",
      description: item.description || "",
      image: item.image || "",
      activityId: item.activityId || "",
      activityName: item.activityName || "",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [goodPractices]);

  const filteredGoodPractices = goodPracticeData;

  // Navigation functions
  const handleViewGoodPractice = (goodPracticeId, goodPractice) => {
    setSelectedGoodPractice(goodPractice);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedGoodPractice(null);
  };

  // Utility functions
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Format datetime helper
  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  return {
    // State
    searchTerm,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,
    selectedGoodPractice,
    showDetails,

    // Computed values
    filteredGoodPractices: goodPracticeData,
    totalCount,
    totalPages,
    allGoodPractices: goodPracticeData,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewGoodPractice,
    handleBackToList,
    fetchGoodPractices,
    getGoodPractice,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    formatDateTime,
  };
};

export default useGoodPractice;
