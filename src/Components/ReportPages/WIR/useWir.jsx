// import { useState, useMemo, useEffect } from "react";
// import { useWirContext } from "./WirContext";
// import toast from "react-hot-toast";

// const useWir = (projectId, navigate, companyId) => {
//   const {
//     wirs,
//     inspectors,
//     loading,
//     error,
//     setLoading,
//     setError,
//     fetchWirs,
//     fetchInspectors,
//     getWir,
//     updateInspector,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//   } = useWirContext();

//   // UI State
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");

//   // Fetch WIRs and inspectors on component mount
//   useEffect(() => {
//     if (projectId) {
//       fetchWirs(projectId);
//       fetchInspectors(companyId);
//     }
//   }, [projectId]);

//   // Transform WIRs data for consistent structure
//   const wirsData = useMemo(() => {
//     return (wirs || []).map((item) => ({
//       id: item._id,
//       wirNo: item.wirNo || "",
//       wirDate: item.wirDate,
//       drawingNo: item.drawingNo || "N/A",
//       drawingRevisionNo: item.drawingRevisionNo || "N/A",
//       locationId: item.locationId || "",
//       subLocationId: item.subLocationId || "",
//       floorLayoutComponent: item.floorLayoutComponent || "",
//       categoryId: item.categoryId || "",
//       subCategoryId: item.subCategoryId || "",
//       activityId: item.activityId || "",
//       projectId: item.projectId || "",
//       description: item.description || "",
//       inspectionImages: item.inspectionImages || [],
//       inspectionImageCount: (item.inspectionImages || []).length,
//       visitingDate: item.visitingDate,
//       signatureImage: item.signatureImage || "",
//       contributorId: item.contributorId || null,
//       inspectorId: item.inspectorId || null,
//       inspectorStatus: item.inspectorStatus || "pending",
//       inspectorData: item.inspectorData || [],
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [wirs]);

//   // Enhanced filtering
//   const filteredWirs = useMemo(() => {
//     return wirsData.filter((wir) => {
//       const matchesSearch =
//         wir.wirNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         wir.drawingNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         wir.description.toLowerCase().includes(searchTerm.toLowerCase());

//       const matchesStatus = selectedStatus
//         ? wir.inspectorStatus === selectedStatus
//         : true;

//       return matchesSearch && matchesStatus;
//     });
//   }, [wirsData, searchTerm, selectedStatus]);

//   // Pagination calculations
//   const totalCount = filteredWirs.length;
//   const calculatedTotalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedWirs = filteredWirs.slice(startIndex, endIndex);

//   // Update total pages when filtered data changes
//   useEffect(() => {
//     setTotalPages(calculatedTotalPages);
//   }, [calculatedTotalPages, setTotalPages]);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchTerm, selectedStatus, itemsPerPage, setCurrentPage]);

//   // Status options
//   const statusOptions = [
//     { value: "", label: "All Statuses" },
//     { value: "pending", label: "Pending" },
//     { value: "approved", label: "Approved" },
//     { value: "rejected", label: "Rejected" },
//   ];

//   // Navigation functions
//   const handleViewWir = (wirId, wir) => {
//     navigate(`/qms/${projectId}/wir/${wirId}`, { state: { wir } });
//   };

//   const handleAssignInspector = async (wirId, inspectorId) => {
//     const result = await updateInspector(wirId, inspectorId);
//     if (result.success) {
//       toast.success("Inspector Assigned");
//       console.log("Inspector assigned successfully");
//       return true;
//     } else {
//       console.error(result.error || "Failed to assign inspector");
//       return false;
//     }
//   };

//   // Utility functions
//   const clearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   const resetFilters = () => {
//     setSearchTerm("");
//     setSelectedStatus("");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   // Format date helper
//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString();
//   };

//   // Get status color
//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "pending":
//         return "bg-yellow-100 text-yellow-800";
//       case "approved":
//         return "bg-green-100 text-green-800";
//       case "rejected":
//         return "bg-red-100 text-red-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   return {
//     // State
//     searchTerm,
//     selectedStatus,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     projectId,

//     // Computed values
//     filteredWirs: paginatedWirs,
//     totalCount,
//     totalPages: calculatedTotalPages,
//     statusOptions,
//     allWirs: wirsData,
//     inspectors,

//     // State setters
//     setSearchTerm,
//     setSelectedStatus,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewWir,
//     handleAssignInspector,
//     fetchWirs,
//     fetchInspectors,
//     getWir,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     formatDate,
//     getStatusColor,
//   };
// };

// export default useWir;
import { useState, useMemo, useEffect } from "react";
import { useWirContext } from "./WirContext";
import toast from "react-hot-toast";

const useWir = (projectId, navigate, companyId) => {
  const {
    wirs,
    inspectors,
    loading,
    error,
    setLoading,
    setError,
    fetchWirs,
    fetchInspectors,
    getWir,
    updateInspector,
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
  } = useWirContext();

  // UI State - remove local search since it's now in context
  const [selectedStatus, setSelectedStatus] = useState("");

  // Fetch WIRs and inspectors on component mount
  useEffect(() => {
    if (projectId) {
      fetchWirs(projectId);
      fetchInspectors(companyId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, statusFilter]);

  // Transform WIRs data for consistent structure
  const wirsData = useMemo(() => {
    return (wirs || []).map((item) => ({
      id: item._id,
      wirNo: item.wirNo || "",
      wirDate: item.wirDate,
      drawingNo: item.drawingNo || "N/A",
      drawingRevisionNo: item.drawingRevisionNo || "N/A",

      // Location data - now using populated objects
      locationId: item.location?._id || "",
      locationName: item.location?.towerName || "",
      subLocationId: item.subLocation?._id || "",
      subLocationName: item.subLocation?.floorName || "",
      floorLayoutComponent: item.floorLayoutComponent || "",

      // Category data - now using populated objects
      categoryId: item.category?._id || "",
      categoryName: item.category?.name || "",
      subCategoryId: item.subCategory?._id || "",
      subCategoryName: item.subCategory?.name || "",
      activityId: item.activity?._id || "",
      activityName: item.activity?.activityName || "",

      // Project data
      projectId: item.project?._id || "",
      projectName: item.project?.name || "",

      description: item.description || "",
      inspectionImages: item.inspectionImages || [],
      inspectionImageCount: (item.inspectionImages || []).length,
      visitingDate: item.visitingDate,
      signatureImage: item.signatureImage || "",

      // Contributor data - now using populated object
      contributorId: item.contributor?._id || null,
      contributorName: item.contributor
        ? `${item.contributor.firstName} ${item.contributor.lastName}`.trim()
        : "",
      contributorEmail: item.contributor?.email || "",

      // Inspector data - now using populated object
      inspectorId: item.inspector?._id || null,
      inspectorName: item.inspector
        ? `${item.inspector.firstName} ${item.inspector.lastName}`.trim()
        : "",
      inspectorEmail: item.inspector?.email || "",
      inspectorStatus: item.inspectorStatus || "pending",
      inspectorData: item.inspectorData || [],

      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [wirs]);

  // Use the WIRs data directly from context (already filtered by API)
  const filteredWirs = wirsData;

  // Status options
  const statusOptions = [
    { value: "all", label: "All Statuses" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

  // Navigation functions
  const handleViewWir = (wirId, wir) => {
    console.log({ wir });

    navigate(`/qms/${projectId}/wir/${wirId}`, { state: { wir } });
  };

  const handleAssignInspector = async (wirId, inspectorId) => {
    const result = await updateInspector(wirId, inspectorId);
    if (result.success) {
      toast.success("Inspector Assigned");
      console.log("Inspector assigned successfully");
      fetchWirs(projectId);
      return true;
    } else {
      console.error(result.error || "Failed to assign inspector");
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
    setStatusFilter("all");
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
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    searchTerm,
    selectedStatus,
    statusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,

    // Computed values
    filteredWirs: wirsData,
    totalCount,
    totalPages,
    statusOptions,
    allWirs: wirsData,
    inspectors,

    // State setters
    setSearchTerm,
    setSelectedStatus,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewWir,
    handleAssignInspector,
    fetchWirs,
    fetchInspectors,
    getWir,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getStatusColor,
  };
};

export default useWir;
