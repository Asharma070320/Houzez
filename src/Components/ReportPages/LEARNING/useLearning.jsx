import { useState, useMemo, useEffect } from "react";
import { useLearningContext } from "./LearningContext";
import toast from "react-hot-toast";

const useLearning = (projectId) => {
  const {
    learnings,
    loading,
    error,
    setLoading,
    setError,
    fetchLearnings,
    getLearning,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    searchTerm,
    setSearchTerm,
    impactFilter,
    setImpactFilter,
    totalCount,
    searchLoading,
  } = useLearningContext(projectId);

  // UI State
  const [selectedImpact, setSelectedImpact] = useState("");
  const [selectedLearning, setSelectedLearning] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch Learnings on component mount
  useEffect(() => {
    console.log("inside useeffect");
    if (projectId) {
      fetchLearnings(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, impactFilter]);

  // Transform Learning data for consistent structure
  const learningsData = useMemo(() => {
    return (learnings || []).map((item) => ({
      id: item._id,
      projectId: item.projectId,
      projectName: item.projectName || item.projectId?.name || "",
      activityId: item.activityId,
      activity: {
        activityName: item.activityId?.activityName || "",
        category: item.activityId?.category || "",
        subcategory: item.activityId?.subcategory || "",
        status: item.activityId?.status || "",
        color: item.activityId?.color || "#6B7280",
      },
      project: {
        name: item.projectId?.name || "",
        locationCode: item.projectId?.locationCode || "",
        projectType: item.projectId?.projectType || "",
        location: item.projectId?.location || {},
        timeZone: item.projectId?.timeZone || "",
        status: item.projectId?.status || "",
      },
      workStages: item.workStages || [],
      learningSources: item.learningSources || [],
      description: item.description || "",
      impact: item.impact || "Low",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,

      // Computed properties for easier display
      activeWorkStages: (item.workStages || [])
        .filter((stage) => stage.status)
        .map((stage) => stage.title),
      activeSources: (item.learningSources || [])
        .filter((source) => source.status)
        .map((source) => source.title),
      workStageCount: (item.workStages || []).length,
      activeWorkStageCount: (item.workStages || []).filter(
        (stage) => stage.status
      ).length,
      sourceCount: (item.learningSources || []).length,
      activeSourceCount: (item.learningSources || []).filter(
        (source) => source.status
      ).length,
    }));
  }, [learnings]);

  const filteredLearnings = learningsData;

  // Impact options
  const impactOptions = [
    { value: "all", label: "All Impact Levels" },
    { value: "low", label: "Low Impact" },
    { value: "medium", label: "Medium Impact" },
    { value: "high", label: "High Impact" },
  ];

  // Navigation functions
  const handleViewLearning = (learningId, learning) => {
    setSelectedLearning(learning);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedLearning(null);
  };

  // Utility functions
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedImpact("");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Get impact color
  const getImpactColor = (impact) => {
    switch (impact?.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "high":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    searchTerm,
    statusFilter: impactFilter,
    selectedImpact,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,
    selectedLearning,
    showDetails,

    // Computed values
    filteredLearnings: learningsData,
    totalCount,
    totalPages,
    impactOptions,
    allLearnings: learningsData,

    // State setters
    setSearchTerm,
    setStatusFilter: setImpactFilter,
    setSelectedImpact,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewLearning,
    handleBackToList,
    fetchLearnings,
    getLearning,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getImpactColor,
  };
};

export default useLearning;
