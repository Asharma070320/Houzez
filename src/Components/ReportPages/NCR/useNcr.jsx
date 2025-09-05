// import { useState, useMemo, useEffect } from "react";
// import { useNcrContext } from "./NcrContext";
// import { useParams, useNavigate } from "react-router-dom";
// import { toast } from "react-hot-toast";

// const useNcr = () => {
//   const { projectId } = useParams();
//   const navigate = useNavigate();

//   const {
//     ncrs,
//     loading,
//     error,
//     setLoading,
//     setError,
//     fetchNcrs,
//     getNcr,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//   } = useNcrContext();

//   // UI State
//   const [activeTab, setActiveTab] = useState("All");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");
//   const [selectedSeverity, setSelectedSeverity] = useState("");

//   // Fetch NCRs on component mount and when projectId changes
//   useEffect(() => {
//     if (projectId) {
//       fetchNcrs(projectId);
//     }
//   }, [projectId]);
//   console.log(ncrs?.[0]?.ncrNumber);

//   // Transform NCRs data for consistent structure
//   const ncrsData = useMemo(() => {
//     return (ncrs || []).map((item) => ({
//       id: item._id,
//       socmNumber: item.socmNumber || "",
//       projectName: item.projectId?.name || "Unknown Project",
//       observationDate: item.observationDate,
//       locationName: item.locationId?.towerName || "Unknown Location",
//       subLocationName: item.subLocationId?.floorName || "Unknown Sub-Location",
//       categoryName: item.categoryId?.name || "Unknown Category",
//       subCategoryName: item.subCategoryId?.name || "Unknown Sub-Category",
//       activityName:
//         item.activityId?.name ||
//         item.activityId?.activityName ||
//         "Unknown Activity",
//       elementName: item.elementName || "",
//       defectName: item.defectId?.name || "Unknown Defect",
//       contractorName: item.contractorId?.name || "Unknown Contractor",
//       subContractorName:
//         item.subContractorId?.firstName || "Unknown Sub-Contractor",
//       inspectorName: item.inspectorId?.firstName || "Unknown Inspector",
//       targetDate: item.targetDate,
//       amountToHold: item.amountToHold || "0",
//       isNcr: item.isNcr || false,
//       severity: item.severity || "Low",
//       socmStatus: item.socmStatus || "Pending",
//       issueType: item.issueType || {},
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//       defectImages: item.defect || [],
//       ncrNumber: item?.ncrNumber || "NA",
//     }));
//   }, [ncrs]);

//   // Enhanced filtering
//   const filteredNcrs = useMemo(() => {
//     return ncrsData.filter((ncr) => {
//       const matchesTab =
//         activeTab === "All" ||
//         (activeTab === "NCR" && ncr.isNcr) ||
//         (activeTab === "Non-NCR" && !ncr.isNcr);

//       const matchesSearch =
//         ncr.socmNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ncr.elementName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ncr.defectName.toLowerCase().includes(searchTerm.toLowerCase());

//       const matchesStatus = selectedStatus
//         ? ncr.socmStatus === selectedStatus
//         : true;

//       const matchesSeverity = selectedSeverity
//         ? ncr.severity === selectedSeverity
//         : true;

//       return matchesTab && matchesSearch && matchesStatus && matchesSeverity;
//     });
//   }, [ncrsData, activeTab, searchTerm, selectedStatus, selectedSeverity]);

//   // Pagination calculations
//   const totalCount = filteredNcrs.length;
//   const calculatedTotalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedNcrs = filteredNcrs.slice(startIndex, endIndex);

//   // Update total pages when filtered data changes
//   useEffect(() => {
//     setTotalPages(calculatedTotalPages);
//   }, [calculatedTotalPages, setTotalPages]);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [
//     activeTab,
//     searchTerm,
//     selectedStatus,
//     selectedSeverity,
//     itemsPerPage,
//     setCurrentPage,
//   ]);

//   // Calculate counts for tabs
//   const allCount = ncrsData.length;
//   const ncrCount = ncrsData.filter((ncr) => ncr.isNcr).length;
//   const nonNcrCount = ncrsData.filter((ncr) => !ncr.isNcr).length;

//   // Status options
//   const statusOptions = [
//     { value: "", label: "All Statuses" },
//     { value: "Pending", label: "Pending" },
//     { value: "In Progress", label: "In Progress" },
//     { value: "Completed", label: "Completed" },
//     { value: "Resubmitted", label: "Resubmitted" },
//     { value: "Closed", label: "Closed" },
//   ];

//   // Severity options
//   const severityOptions = [
//     { value: "", label: "All Severities" },
//     { value: "Low", label: "Low" },
//     { value: "Medium", label: "Medium" },
//     { value: "Major", label: "Major" },
//     { value: "Critical", label: "Critical" },
//   ];

//   // Navigation functions
//   const handleViewNcr = (ncrId) => {
//     navigate(`/qms/${projectId}/ncr/${ncrId}`);
//   };

//   const handleEditNcr = (ncrId) => {
//     // Navigate to edit page if needed
//     navigate(`/qms/${projectId}/ncr/edit/${ncrId}`);
//   };

//   // Utility functions
//   const clearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   const resetFilters = () => {
//     setSearchTerm("");
//     setSelectedStatus("");
//     setSelectedSeverity("");
//     setActiveTab("All");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   // Format date helper
//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString();
//   };

//   // Get severity color
//   const getSeverityColor = (severity) => {
//     switch (severity?.toLowerCase()) {
//       case "low":
//         return "bg-green-100 text-green-800";
//       case "medium":
//         return "bg-yellow-100 text-yellow-800";
//       case "major":
//         return "bg-orange-100 text-orange-800";
//       case "critical":
//         return "bg-red-100 text-red-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   // Get status color
//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "pending":
//         return "bg-yellow-100 text-yellow-800";
//       case "in progress":
//         return "bg-blue-100 text-blue-800";
//       case "completed":
//         return "bg-green-100 text-green-800";
//       case "resubmitted":
//         return "bg-purple-100 text-purple-800";
//       case "closed":
//         return "bg-gray-100 text-gray-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   return {
//     // State
//     activeTab,
//     searchTerm,
//     selectedStatus,
//     selectedSeverity,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     projectId,

//     // Computed values
//     filteredNcrs: paginatedNcrs,
//     totalCount,
//     totalPages: calculatedTotalPages,
//     allCount,
//     ncrCount,
//     nonNcrCount,
//     statusOptions,
//     severityOptions,
//     allNcrs: ncrsData,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setSelectedStatus,
//     setSelectedSeverity,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewNcr,
//     handleEditNcr,
//     fetchNcrs,
//     getNcr,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     formatDate,
//     getSeverityColor,
//     getStatusColor,
//   };
// };

// export default useNcr;

import { useState, useMemo, useEffect, useCallback } from "react";
import { useNcrContext } from "./NcrContext";
import { useParams, useNavigate } from "react-router-dom";

const useNcr = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const {
    ncrs,
    loading,
    error,
    searchLoading,
    fetchNcrs,
    getNcr,
    totalPages,
    currentPage,
    itemsPerPage,
    totalCount,
    searchTerm,
    statusFilter,
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
    setStatusFilter,
  } = useNcrContext();

  // UI State - simplified since we're using server-side filtering
  const [activeTab, setActiveTab] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("");

  // Debounced search implementation - matching SOCM
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const debounce = useCallback((func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }, []);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Search change handler
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync search terms
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Fetch NCRs on component mount and when dependencies change
  useEffect(() => {
    if (projectId) {
      fetchNcrs(projectId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, statusFilter]);

  // Transform NCRs data for consistent structure
  const ncrsData = useMemo(() => {
    return (ncrs || []).map((item) => ({
      id: item._id,
      socmNumber: item.socmNumber || "",
      ncrNumber: item.ncrNumber || "N/A",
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
  }, [ncrs]);

  // Since we're using server-side pagination, we use the data as-is
  const filteredNcrs = ncrsData;

  // Calculate counts - these would ideally come from the server
  const allCount = totalCount;
  const ncrCount = totalCount; // Since we're filtering for NCRs only
  const nonNcrCount = 0; // Not applicable for NCR page

  // Status options
  const statusOptions = [
    { value: "all", label: "All Statuses" },
    { value: "pending", label: "Pending" },
    { value: "in progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "reassigned", label: "Reassigned" },
    { value: "closed", label: "Closed" },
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
  const handleViewNcr = (ncrId) => {
    navigate(`/qms/${projectId}/ncr/${ncrId}`);
  };

  const handleEditNcr = (ncrId) => {
    navigate(`/qms/${projectId}/ncr/edit/${ncrId}`);
  };

  // Utility functions
  const clearSearch = () => {
    setSearchTerm("");
    setLocalSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setLocalSearchTerm("");
    setStatusFilter("all");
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
      case "reassigned":
        return "bg-purple-100 text-purple-800";
      case "closed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    statusFilter,
    searchLoading,
    setStatusFilter,
    activeTab,
    searchTerm,
    selectedStatus,
    selectedSeverity,
    loading,
    error,
    currentPage,
    itemsPerPage,
    localSearchTerm,

    // Computed values
    filteredNcrs,
    totalCount,
    totalPages,
    allCount,
    ncrCount,
    nonNcrCount,
    statusOptions,
    severityOptions,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedStatus,
    setSelectedSeverity,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewNcr,
    handleEditNcr,
    handleSearchChange,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getSeverityColor,
    getStatusColor,
  };
};

export default useNcr;
