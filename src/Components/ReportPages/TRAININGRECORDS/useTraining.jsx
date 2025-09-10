// import { useState, useMemo, useEffect } from "react";
// import { useTrainingContext } from "./TrainingContext";
// import toast from "react-hot-toast";

// const useTraining = (projectId) => {
//   const {
//     trainings,
//     loading,
//     error,
//     setLoading,
//     setError,
//     fetchTrainings,
//     getTraining,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     searchTerm,
//     setSearchTerm,
//     totalCount,
//     searchLoading,
//   } = useTrainingContext(projectId);

//   // UI State
//   const [selectedTraining, setSelectedTraining] = useState(null);
//   const [showDetails, setShowDetails] = useState(false);

//   // Fetch trainings on component mount
//   useEffect(() => {
//     if (projectId) {
//       fetchTrainings(projectId);
//     }
//   }, [projectId, currentPage, itemsPerPage, searchTerm]);

//   // Transform training data for consistent structure
//   const trainingData = useMemo(() => {
//     return (trainings || []).map((item) => ({
//       id: item._id,
//       title: item.title || "",
//       description: item.description || "",
//       image: item.image || "",
//       activityId: item.activityId || "",
//       activityName: item.activityName || "",
//       traineeCount: item.traineeCount || 0,
//       trainerName: item.trainerName || "",
//       trainingDate: item.trainingDate || "",
//       duration: item.duration || "",
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [trainings]);

//   const filteredTrainings = trainingData;

//   // Navigation functions
//   const handleViewTraining = (trainingId, training) => {
//     setSelectedTraining(training);
//     setShowDetails(true);
//   };

//   const handleBackToList = () => {
//     setShowDetails(false);
//     setSelectedTraining(null);
//   };

//   // Utility functions
//   const clearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   const resetFilters = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   // Format date helper
//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString();
//   };

//   // Format datetime helper
//   const formatDateTime = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleString();
//   };

//   return {
//     // State
//     searchTerm,
//     searchLoading,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     projectId,
//     selectedTraining,
//     showDetails,

//     // Computed values
//     filteredTrainings: trainingData,
//     totalCount,
//     totalPages,
//     allTrainings: trainingData,

//     // State setters
//     setSearchTerm,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewTraining,
//     handleBackToList,
//     fetchTrainings,
//     getTraining,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     formatDate,
//     formatDateTime,
//   };
// };

// export default useTraining;
import { useState, useMemo, useEffect } from "react";
import { useTrainingContext } from "./TrainingContext";
import toast from "react-hot-toast";

const useTraining = (projectId) => {
  const {
    trainings,
    loading,
    error,
    setLoading,
    setError,
    fetchTrainings,
    getTraining,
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
  } = useTrainingContext(projectId);

  // UI State
  const [selectedTraining, setSelectedTraining] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch trainings on component mount
  useEffect(() => {
    if (projectId) {
      fetchTrainings(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm]);

  // Transform training data for consistent structure
  const trainingData = useMemo(() => {
    return (trainings || []).map((item) => ({
      id: item._id,
      trainingNumber: item.trainingNumber || "",
      title: item.title || "",
      description: item.description || "", // This might not exist in API response
      trainingDate: item.trainingDate || "",
      categoryId: item.categoryId?._id || "",
      categoryName: item.categoryId?.name || "Not specified",
      subCategoryId: item.subCategoryId?._id || "",
      subCategoryName: item.subCategoryId?.name || "Not specified",
      activityId: item.activityId?._id || "",
      activityName: item.activityId?.activityName || "Not specified",
      totalInspector: item.totalInspector || 0,
      totalContributor: item.totalContributor || 0,
      totalParticipants: item.totalParticipants || 0,
      attendanceImage: item.attendanceImage || "",
      trainingImages: item.trainingImages || [],
      contractor: item.contractor || [],
      projectId: item.projectId?._id || "",
      projectName: item.projectId?.name || "",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [trainings]);

  const filteredTrainings = trainingData;

  // Navigation functions
  const handleViewTraining = (trainingId, training) => {
    setSelectedTraining(training);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedTraining(null);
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
    selectedTraining,
    showDetails,

    // Computed values
    filteredTrainings: trainingData,
    totalCount,
    totalPages,
    allTrainings: trainingData,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewTraining,
    handleBackToList,
    fetchTrainings,
    getTraining,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    formatDateTime,
  };
};

export default useTraining;
