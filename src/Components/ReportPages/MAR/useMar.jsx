import { useState, useMemo, useEffect } from "react";
import { useMarContext } from "./MarContext";
import toast from "react-hot-toast";

const useMar = (projectId) => {
  const {
    mars,
    loading,
    error,
    setLoading,
    setError,
    fetchMars,
    getMar,
    updateMarStatus,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    totalCount,
    searchLoading,
  } = useMarContext(projectId);
  console.log({ projectId });

  // UI State
  //const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedMar, setSelectedMar] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch MARs on component mount
  useEffect(() => {
    if (projectId) {
      fetchMars(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, statusFilter]);

  // Transform MARs data for consistent structure
  const marsData = useMemo(() => {
    return (mars || []).map((item) => ({
      id: item._id,
      marNo: item.marNo || "",
      marDate: item.marDate,
      formatNo: item.formatNo || "",
      categoryId: item.categoryId || "",
      subCategoryId: item.subCategoryId || "",
      projectId: item.projectId || "",
      description: item.description || "",
      photos: item.photos || [],
      photoCount: (item.photos || []).length,
      closingDate: item.closingDate,
      status: item.status || "Pending",
      daysTaken: item.daysTaken || 0,
      remarks: item.remarks || "",
      materialId: item.materialId || "",
      inspectorId: item.inspectorId || null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      // Related data
      project: item.project || {},
      inspector: item.inspector || {},
      category: item.category || {},
      subcategory: item.subcategory || {},
      material: item.material || {},
    }));
  }, [mars]);

  // Enhanced filtering
  // const filteredMars = useMemo(() => {
  //   return marsData.filter((mar) => {
  //     const matchesSearch =
  //       mar.marNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       mar.formatNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       mar.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       (mar.category?.name || "")
  //         .toLowerCase()
  //         .includes(searchTerm.toLowerCase()) ||
  //       (mar.material?.name || "")
  //         .toLowerCase()
  //         .includes(searchTerm.toLowerCase());

  //     const matchesStatus = selectedStatus
  //       ? mar.status.toLowerCase() === selectedStatus.toLowerCase()
  //       : true;

  //     return matchesSearch && matchesStatus;
  //   });
  // }, [marsData, searchTerm, selectedStatus]);

  const filteredMars = marsData;

  // Pagination calculations
  // const totalCount = filteredMars.length;
  // const calculatedTotalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedMars = filteredMars.slice(startIndex, endIndex);

  // Update total pages when filtered data changes
  // useEffect(() => {
  //   setTotalPages(calculatedTotalPages);
  // }, [calculatedTotalPages, setTotalPages]);

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [searchTerm, selectedStatus, itemsPerPage, setCurrentPage]);

  // Status options
  const statusOptions = [
    { value: "", label: "All Statuses" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
    { value: "under review", label: "Under Review" },
  ];

  // Navigation functions
  const handleViewMar = (marId, mar) => {
    setSelectedMar(mar);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedMar(null);
  };

  const handleUpdateStatus = async (marId, status) => {
    const result = await updateMarStatus(marId, status);
    if (result.success) {
      toast.success("MAR Status Updated");
      console.log("MAR status updated successfully");
      return true;
    } else {
      console.error(result.error || "Failed to update MAR status");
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
    setSelectedStatus("");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "under review":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    searchTerm,
    selectedStatus: statusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,
    selectedMar,
    showDetails,

    // Computed values
    filteredMars: marsData,
    totalCount,
    totalPages,
    statusOptions,
    allMars: marsData,

    // State setters
    setSearchTerm,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewMar,
    handleBackToList,
    handleUpdateStatus,
    fetchMars,
    getMar,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getStatusColor,
  };
};

export default useMar;
