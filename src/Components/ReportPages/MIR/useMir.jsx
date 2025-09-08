// import { useState, useMemo, useEffect } from "react";
// import { useMirContext } from "./MirContext";
// import MirDetail from "./MirDetails";
// import toast from "react-hot-toast";

// const useMir = (projectId, navigate, companyId) => {
//   const {
//     mirs,
//     inspectors,
//     loading,
//     error,
//     setLoading,
//     setError,
//     fetchMirs,
//     fetchInspectors,
//     getMir,
//     updateInspector,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//   } = useMirContext();

//   // UI State
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");
//   const [selectedMaterialBy, setSelectedMaterialBy] = useState("");

//   // Fetch MIRs and inspectors on component mount
//   useEffect(() => {
//     if (projectId) {
//       fetchMirs(projectId);
//       fetchInspectors(companyId);
//     }
//   }, [projectId]);

//   // Transform MIRs data for consistent structure
//   const mirsData = useMemo(() => {
//     return (mirs || []).map((item) => ({
//       id: item._id,
//       mirNo: item.mirNo || "",
//       projectId: item.projectId || "",
//       materialBy: item.materialBy || "contractor",
//       material: item.material || [],
//       materialCount: (item.material || []).length,
//       supplier: item.supplier || "Unknown Supplier",
//       source: item.source || "Unknown Source",
//       invoiceNo: item.invoiceNo || "N/A",
//       invoiceImage: item.invoiceImage || [],
//       mtcCertificate: item.mtcCertificate || "N/A",
//       mtcImage: item.mtcImage || "",
//       tpcCertificate: item.tpcCertificate || "N/A",
//       tpcImage: item.tpcImage || "",
//       inspectorId: item.inspectorId || null,
//       inspectorRemark: item.inspectorRemark || null,
//       inspectorStatus: item.inspectorStatus || "pending",
//       inspectorSign: item.inspectorSign || null,
//       contributorId: item.contributorId || null,
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [mirs]);

//   // Enhanced filtering
//   const filteredMirs = useMemo(() => {
//     return mirsData.filter((mir) => {
//       const matchesSearch =
//         mir.mirNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         mir.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         mir.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase());

//       const matchesStatus = selectedStatus
//         ? mir.inspectorStatus === selectedStatus
//         : true;

//       const matchesMaterialBy = selectedMaterialBy
//         ? mir.materialBy === selectedMaterialBy
//         : true;

//       return matchesSearch && matchesStatus && matchesMaterialBy;
//     });
//   }, [mirsData, searchTerm, selectedStatus, selectedMaterialBy]);

//   // Pagination calculations
//   const totalCount = filteredMirs.length;
//   const calculatedTotalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedMirs = filteredMirs.slice(startIndex, endIndex);

//   // Update total pages when filtered data changes
//   useEffect(() => {
//     setTotalPages(calculatedTotalPages);
//   }, [calculatedTotalPages, setTotalPages]);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [
//     searchTerm,
//     selectedStatus,
//     selectedMaterialBy,
//     itemsPerPage,
//     setCurrentPage,
//   ]);

//   // Status options
//   const statusOptions = [
//     { value: "", label: "All Statuses" },
//     { value: "pending", label: "Pending" },
//     { value: "approved", label: "Approved" },
//     { value: "rejected", label: "Rejected" },
//   ];

//   // Material By options
//   const materialByOptions = [
//     { value: "", label: "All Sources" },
//     { value: "contractor", label: "Contractor" },
//     { value: "client", label: "Client" },
//     { value: "vendor", label: "Vendor" },
//   ];

//   // Navigation functions
//   const handleViewMir = (mirId, mir) => {
//     // navigate(<MirDetail />);

//     navigate(`/qms/${projectId}/mir/${mirId}`, { state: { mir } });
//   };

//   const handleAssignInspector = async (mirId, inspectorId) => {
//     const result = await updateInspector(mirId, inspectorId);
//     if (result.success) {
//       // You can show success message here
//       toast.success("Inspector Assigned");
//       console.log("Inspector assigned successfully");
//       return true;
//     } else {
//       // You can show error message here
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
//     setSelectedMaterialBy("");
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

//   // Get material by color
//   const getMaterialByColor = (materialBy) => {
//     switch (materialBy?.toLowerCase()) {
//       case "contractor":
//         return "bg-blue-100 text-blue-800";
//       case "client":
//         return "bg-purple-100 text-purple-800";
//       case "vendor":
//         return "bg-orange-100 text-orange-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   return {
//     // State
//     searchTerm,
//     selectedStatus,
//     selectedMaterialBy,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     projectId,

//     // Computed values
//     filteredMirs: paginatedMirs,
//     totalCount,
//     totalPages: calculatedTotalPages,
//     statusOptions,
//     materialByOptions,
//     allMirs: mirsData,
//     inspectors,

//     // State setters
//     setSearchTerm,
//     setSelectedStatus,
//     setSelectedMaterialBy,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewMir,
//     handleAssignInspector,
//     fetchMirs,
//     fetchInspectors,
//     getMir,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     formatDate,
//     getStatusColor,
//     getMaterialByColor,
//   };
// };

// export default useMir;

import { useState, useMemo, useEffect } from "react";
import { useMirContext } from "./MirContext";
import MirDetail from "./MirDetails";
import toast from "react-hot-toast";

const useMir = (projectId, navigate, companyId) => {
  const {
    mirs,
    inspectors,
    loading,
    error,
    setLoading,
    setError,
    fetchMirs,
    fetchInspectors,
    getMir,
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
  } = useMirContext();

  // UI State - remove local search since it's now in context
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedMaterialBy, setSelectedMaterialBy] = useState("");

  // Fetch MIRs and inspectors on component mount
  useEffect(() => {
    if (projectId) {
      fetchMirs(projectId);
      fetchInspectors(companyId);
    }
  }, [projectId, currentPage, itemsPerPage, searchTerm, statusFilter]);

  // Transform MIRs data for consistent structure
  const mirsData = useMemo(() => {
    return (mirs || []).map((item) => ({
      id: item._id,
      mirNo: item.mirNo || "",
      projectId: item.projectId || "",
      materialBy: item.materialBy || "contractor",
      material: item.material || [],
      materialCount: (item.material || []).length,
      supplier: item.supplier || "Unknown Supplier",
      source: item.source || "Unknown Source",
      invoiceNo: item.invoiceNo || "N/A",
      invoiceImage: item.invoiceImage || [],
      mtcCertificate: item.mtcCertificate || "N/A",
      mtcImage: item.mtcImage || "",
      tpcCertificate: item.tpcCertificate || "N/A",
      tpcImage: item.tpcImage || "",
      inspectorId: item.inspector?._id || null,
      inspectorName: item.inspector?.firstName || null,
      inspectorEmail: item.inspector?.email || null,
      inspectorRemark: item.inspectorRemark || null,
      inspectorStatus: item.inspectorStatus || "pending",
      inspectorSign: item.inspectorSign || null,
      contributorName: item.contributor?.firstName || null,
      contributorEmail: item.contributor?.email || null,
      contributorSign: item.contributorSign || null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [mirs]);

  // Use the MIRs data directly from context (already filtered by API)
  const filteredMirs = mirsData;

  // Status options
  const statusOptions = [
    { value: "all", label: "All Statuses" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

  // Material By options
  const materialByOptions = [
    { value: "", label: "All Sources" },
    { value: "contractor", label: "Contractor" },
    { value: "client", label: "Client" },
    { value: "vendor", label: "Vendor" },
  ];

  // Navigation functions
  const handleViewMir = (mirId, mir) => {
    navigate(`/qms/${projectId}/mir/${mirId}`, { state: { mir } });
  };

  const handleAssignInspector = async (mirId, inspectorId) => {
    const result = await updateInspector(mirId, inspectorId);
    if (result.success) {
      toast.success("Inspector Assigned");
      console.log("Inspector assigned successfully");
      fetchMirs(projectId);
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
    setSelectedMaterialBy("");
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

  // Get material by color
  const getMaterialByColor = (materialBy) => {
    switch (materialBy?.toLowerCase()) {
      case "contractor":
        return "bg-blue-100 text-blue-800";
      case "client":
        return "bg-purple-100 text-purple-800";
      case "vendor":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return {
    // State
    searchTerm,
    selectedStatus,
    selectedMaterialBy,
    statusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    projectId,

    // Computed values
    filteredMirs: mirsData,
    totalCount,
    totalPages,
    statusOptions,
    materialByOptions,
    allMirs: mirsData,
    inspectors,

    // State setters
    setSearchTerm,
    setSelectedStatus,
    setSelectedMaterialBy,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewMir,
    handleAssignInspector,
    fetchMirs,
    fetchInspectors,
    getMir,

    // Utility functions
    clearSearch,
    resetFilters,
    formatDate,
    getStatusColor,
    getMaterialByColor,
  };
};

export default useMir;
