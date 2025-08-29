import { useState, useMemo, useEffect } from "react";
import { useConcreteContext } from "./ConcreteContext";
import toast from "react-hot-toast";

const useConcrete = (projectId) => {
  const {
    concretes,
    loading,
    error,
    setLoading,
    setError,
    fetchConcretes,
    getConcrete,
    updateConcreteStatus,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    searchTerm,
    setSearchTerm,
    //statusFilter,
    //setStatusFilter,
    //gradeFilter,
    //setGradeFilter,
    totalCount,
    searchLoading,
  } = useConcreteContext(projectId);

  // UI State
  //const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedConcrete, setSelectedConcrete] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch concretes on component mount
  useEffect(() => {
    if (projectId) {
      fetchConcretes(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm]);
  //   }, [
  //     projectId,
  //     currentPage,
  //     itemsPerPage,
  //     searchTerm,
  //     statusFilter,
  //     gradeFilter,
  //   ]);

  // Transform concrete data for consistent structure
  const concreteData = useMemo(() => {
    return (concretes || []).map((item) => ({
      id: item._id,
      concreteDate: item.concreteDate,
      grade: item.grade || "",
      serialNo: item.serialNo || "",
      photos: item.photos || [],
      photoCount: (item.photos || []).length,
      cubesNo: item.cubesNo || 0,
      concreteQty: item.concreteQty || 0,
      cubes: item.cubes || [],
      completedCubes: (item.cubes || []).filter((cube) => cube.completed)
        .length,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      // Related data
      project: item.project || {},
      inspector: item.inspector || {},
    }));
  }, [concretes]);

  const filteredConcretes = concreteData;

  // Status options for concrete (you may want to adjust these based on your requirements)
  //   const statusOptions = [
  //     { value: "all", label: "All" },
  //     { value: "pending", label: "Pending" },
  //     { value: "completed", label: "Completed" },
  //     { value: "in_progress", label: "In Progress" },
  //   ];

  // Grade options
  //   const gradeOptions = [
  //     { value: "all", label: "All Grades" },
  //     { value: "M-15", label: "M-15" },
  //     { value: "M-20", label: "M-20" },
  //     { value: "M-25", label: "M-25" },
  //     { value: "M-30", label: "M-30" },
  //     { value: "M-35", label: "M-35" },
  //     { value: "M-40", label: "M-40" },
  //   ];

  // Navigation functions
  const handleViewConcrete = (concreteId, concrete) => {
    setSelectedConcrete(concrete);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedConcrete(null);
  };

  const handleUpdateStatus = async (concreteId, status) => {
    const result = await updateConcreteStatus(concreteId, status);
    if (result.success) {
      toast.success("Concrete Status Updated");
      console.log("Concrete status updated successfully");
      return true;
    } else {
      console.error(result.error || "Failed to update concrete status");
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
    // setStatusFilter("all");
    // setGradeFilter("all");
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

  // Get status color based on completion
  const getStatusColor = (concrete) => {
    const completedCubes =
      concrete.cubes?.filter((cube) => cube.completed).length || 0;
    const totalCubes = concrete.cubesNo || 0;

    if (completedCubes === 0) {
      return "bg-red-100 text-red-800";
    } else if (completedCubes === totalCubes) {
      return "bg-green-100 text-green-800";
    } else {
      return "bg-yellow-100 text-yellow-800";
    }
  };

  // Get status text
  const getStatusText = (concrete) => {
    const completedCubes =
      concrete.cubes?.filter((cube) => cube.completed).length || 0;
    const totalCubes = concrete.cubesNo || 0;

    if (completedCubes === 0) {
      return "Not Started";
    } else if (completedCubes === totalCubes) {
      return "Completed";
    } else {
      return `${completedCubes}/${totalCubes} Complete`;
    }
  };

  return {
    // State
    searchTerm,
    //selectedStatus: statusFilter,
    //gradeFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,
    selectedConcrete,
    showDetails,

    // Computed values
    filteredConcretes: concreteData,
    totalCount,
    totalPages,
    //statusOptions,
    //gradeOptions,
    allConcretes: concreteData,

    // State setters
    setSearchTerm,
    //setStatusFilter,
    //setGradeFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewConcrete,
    handleBackToList,
    handleUpdateStatus,
    fetchConcretes,
    getConcrete,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    formatDateTime,
    getStatusColor,
    getStatusText,
  };
};

export default useConcrete;
