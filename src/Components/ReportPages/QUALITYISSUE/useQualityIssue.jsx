import { useState, useMemo, useEffect } from "react";
import { useQualityIssueContext } from "./QualityIssueContext";
import toast from "react-hot-toast";

const useQualityIssue = (projectId) => {
  const {
    qualityIssues,
    loading,
    error,
    setLoading,
    setError,
    fetchQualityIssues,
    getQualityIssue,
    updateQualityIssueStatus,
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
  } = useQualityIssueContext(projectId);

  // UI State
  const [selectedQualityIssue, setSelectedQualityIssue] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch quality issues on component mount
  useEffect(() => {
    if (projectId) {
      fetchQualityIssues(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm]);

  // Transform quality issue data for consistent structure
  const qualityIssueData = useMemo(() => {
    return (qualityIssues || []).map((item) => ({
      id: item._id,
      projectName: item.projectName || "",
      issues: item.issues || "",
      photos: item.photos || [],
      photoCount: (item.photos || []).length,
      googleLocation: item.googleLocation || {},
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      // Related data
      locationId: item.locationId || {},
      subLocationId: item.subLocationId || {},
      sentBy: item.sentBy || {},
      companyId: item.companyId || {},
    }));
  }, [qualityIssues]);

  const filteredQualityIssues = qualityIssueData;

  // Status options for quality issues
  const statusOptions = [
    { value: "all", label: "All" },
    { value: "open", label: "Open" },
    { value: "in_progress", label: "In Progress" },
    { value: "resolved", label: "Resolved" },
    { value: "closed", label: "Closed" },
  ];

  // Navigation functions
  const handleViewQualityIssue = (qualityIssueId, qualityIssue) => {
    setSelectedQualityIssue(qualityIssue);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedQualityIssue(null);
  };

  const handleUpdateStatus = async (qualityIssueId, status) => {
    const result = await updateQualityIssueStatus(qualityIssueId, status);
    if (result.success) {
      toast.success("Quality Issue Status Updated");
      console.log("Quality issue status updated successfully");
      return true;
    } else {
      console.error(result.error || "Failed to update quality issue status");
      return false;
    }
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

  // Get status color (default implementation)
  const getStatusColor = (qualityIssue) => {
    // Since status isn't in the current DB schema, we'll use creation date as a fallback
    const createdDate = new Date(qualityIssue.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));

    if (daysDiff <= 1) {
      return "bg-green-100 text-green-800"; // New/Recent
    } else if (daysDiff <= 7) {
      return "bg-yellow-100 text-yellow-800"; // Within a week
    } else {
      return "bg-red-100 text-red-800"; // Older issues
    }
  };

  // Get status text (default implementation)
  const getStatusText = (qualityIssue) => {
    const createdDate = new Date(qualityIssue.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));

    if (daysDiff <= 1) {
      return "New";
    } else if (daysDiff <= 7) {
      return "Recent";
    } else {
      return "Old Issue";
    }
  };

  // Get location text
  const getLocationText = (qualityIssue) => {
    if (qualityIssue.googleLocation && qualityIssue.googleLocation.address) {
      return qualityIssue.googleLocation.address;
    }
    return "Location not specified";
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
    selectedQualityIssue,
    showDetails,

    // Computed values
    filteredQualityIssues: qualityIssueData,
    totalCount,
    totalPages,
    statusOptions,
    allQualityIssues: qualityIssueData,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewQualityIssue,
    handleBackToList,
    handleUpdateStatus,
    fetchQualityIssues,
    getQualityIssue,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    formatDateTime,
    getStatusColor,
    getStatusText,
    getLocationText,
  };
};

export default useQualityIssue;
