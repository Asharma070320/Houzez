import { useState, useMemo, useEffect } from "react";
import { useSocmContext } from "./SocmContext";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const useSocm = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const {
    socms,
    loading,
    error,
    setLoading,
    setError,
    fetchSocms,
    getSocm,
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
  } = useSocmContext();

  // UI State
  const [activeTab, setActiveTab] = useState("All");
  //const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("");

  // Fetch SOCMs on component mount and when projectId changes
  useEffect(() => {
    if (projectId) {
      fetchSocms(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, statusFilter]);

  // Transform SOCMs data for consistent structure
  const socmsData = useMemo(() => {
    return (socms || []).map((item) => ({
      id: item._id,
      socmNumber: item.socmNumber || "",
      projectName: item.projectId?.name || "Unknown Project",
      observationDate: item.observationDate,
      locationName: item.locationId?.towerName || "Unknown Location",
      subLocationName: item.subLocationId?.floorName || "Unknown Sub-Location",
      categoryName: item.categoryId?.name || "Unknown Category",
      subCategoryName: item.subCategoryId?.name || "Unknown Sub-Category",
      activityName:
        item.activityId?.name ||
        item.activityId?.activityName ||
        "Unknown Activity",
      elementName: item.elementName || "",
      defectName: item.defectId?.name || "Unknown Defect",
      contractorName: item.contractorId?.name || "Unknown Contractor",
      subContractorName:
        item.subContractorId?.firstName || "Unknown Sub-Contractor",
      inspectorName: item.inspectorId?.firstName || "Unknown Inspector",
      targetDate: item.targetDate,
      amountToHold: item.amountToHold || "0",
      isNcr: item.isNcr || false,
      severity: item.severity || "Low",
      socmStatus: item.socmStatus || "Pending",
      issueType: item.issueType || {},
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      defectImages: item.defect || [],
    }));
  }, [socms]);

  // Enhanced filtering
  // const filteredSocms = useMemo(() => {
  //   return socmsData.filter((socm) => {
  //     const matchesTab =
  //       activeTab === "All" ||
  //       (activeTab === "NCR" && socm.isNcr) ||
  //       (activeTab === "Non-NCR" && !socm.isNcr);

  //     const matchesSearch =
  //       socm.socmNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       socm.elementName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       socm.defectName.toLowerCase().includes(searchTerm.toLowerCase());

  //     const matchesStatus = selectedStatus
  //       ? socm.socmStatus === selectedStatus
  //       : true;

  //     const matchesSeverity = selectedSeverity
  //       ? socm.severity === selectedSeverity
  //       : true;

  //     return matchesTab && matchesSearch && matchesStatus && matchesSeverity;
  //   });
  // }, [socmsData, activeTab, searchTerm, selectedStatus, selectedSeverity]);

  const filteredSocms = socmsData;
  // Pagination calculations
  // const totalCount = filteredSocms.length;
  // const calculatedTotalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedSocms = filteredSocms.slice(startIndex, endIndex);

  // Update total pages when filtered data changes
  // useEffect(() => {
  //   setTotalPages(calculatedTotalPages);
  // }, [calculatedTotalPages, setTotalPages]);

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [
  //   activeTab,
  //   searchTerm,
  //   selectedStatus,
  //   selectedSeverity,
  //   itemsPerPage,
  //   setCurrentPage,
  // ]);

  // Calculate counts for tabs
  const allCount = socmsData.length;
  const ncrCount = socmsData.filter((socm) => socm.isNcr).length;
  const nonNcrCount = socmsData.filter((socm) => !socm.isNcr).length;

  // Status options
  const statusOptions = [
    { value: "", label: "All Statuses" },
    { value: "Pending", label: "Pending" },
    { value: "In Progress", label: "In Progress" },
    { value: "Completed", label: "Completed" },
    { value: "Resubmitted", label: "Resubmitted" },
    { value: "Closed", label: "Closed" },
  ];

  // Severity options
  const severityOptions = [
    { value: "", label: "All Severities" },
    { value: "Low", label: "Low" },
    { value: "Medium", label: "Medium" },
    { value: "Major", label: "Major" },
    { value: "Critical", label: "Critical" },
  ];

  // Navigation functions
  const handleViewSocm = (socmId) => {
    console.log({ socmId }, "inhandle");

    navigate(`/qms/${projectId}/socm/${socmId}`);
  };

  const handleEditSocm = (socmId) => {
    // Navigate to edit page if needed
    navigate(`/qms/${projectId}/socm/edit/${socmId}`);
  };

  // Utility functions
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedStatus("");
    setSelectedSeverity("");
    setActiveTab("All");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "major":
        return "bg-orange-100 text-orange-800";
      case "critical":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in progress":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "resubmitted":
        return "bg-purple-100 text-purple-800";
      case "closed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    activeTab,
    searchTerm,
    selectedStatus,
    selectedSeverity,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,

    // Computed values
    filteredSocms,
    totalCount,
    totalPages,
    allCount,
    ncrCount,
    nonNcrCount,
    statusOptions,
    severityOptions,
    allSocms: socmsData,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedStatus,
    setSelectedSeverity,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewSocm,
    handleEditSocm,
    fetchSocms,
    getSocm,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getSeverityColor,
    getStatusColor,
    statusFilter,
    searchLoading,
    setStatusFilter,
  };
};

export default useSocm;
