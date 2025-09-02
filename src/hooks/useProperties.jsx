// import { useState, useMemo, useEffect } from "react";
// import { usePropertyContext } from "../contexts/PropertyContext";
// import { useAuth } from "../contexts/AuthContext"; // Import useAuth
// import { toast } from "react-hot-toast";
// import { GetCtx } from "../contexts/CompaniesContext";

// const useProperties = () => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addProperty,
//     updateProperty,
//     deleteProperty,
//     fetchProperties,
//   } = usePropertyContext();

//   // Get user data from auth context
//   const { user } = useAuth();
//   console.log("user role in properties", user?.role);
//   // Get companies from category context
//   const { companiesData } = GetCtx();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCompany, setSelectedCompany] = useState("");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [editingProperty, setEditingProperty] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // Fetch properties on component mount
//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   // Extract companies for dropdown
//   const companies = useMemo(() => {
//     return (companiesData || []).map((item) => ({
//       id: item._id || item.id,
//       name: item.companyName,
//     }));
//   }, [companiesData]);

//   // Mapped Properties with correct company name resolution and role-based filtering
//   console.log("property data", data[0]);
//   console.log("user data", user);

//   const properties = useMemo(() => {
//     let filteredData = data || [];

//     // Filter based on user role
//     if (user?.role === "clientadmin" && user?.companyId) {
//       // For clientadmin, only show properties of their company
//       filteredData = filteredData.filter((item) => {
//         const itemCompanyId =
//           item.companyId?._id || item.companyId?.id || item.companyId;
//         const userCompanyId =
//           user.companyId._id || user.companyId.id || user.companyId;
//         return itemCompanyId === userCompanyId;
//       });

//       console.log("Filtered properties for clientadmin:", filteredData);
//     }
//     // For other roles (admin, superadmin, etc.), show all properties

//     return filteredData.map((item) => {
//       return {
//         id: item._id || item.id,
//         name: item.name,
//         company: item.companyId?.companyName || "Unknown", // Direct access from API response
//         companyId: item.companyId?._id || item.companyId?.id || item.companyId,
//         registeredOn: item.createdAt
//           ? new Date(item.createdAt).toLocaleDateString()
//           : "N/A",
//         numberOfUsers:
//           item.contributorId.length + item.inspectorId.length ||
//           item.userCount ||
//           0,
//         city: item.location?.city || "N/A",
//         address: item.location?.address || "N/A",
//         locationCode: item.locationCode || "",
//         postcode: item.zipcode || "",
//         latitude: item.location?.latitude || "",
//         longitude: item.location?.longitude || "",
//         timezone: item.timeZone || "GMT +00:00",
//         projectType: item.projectType || "",
//         isActive:
//           item.status === "active" ||
//           item.isActive === true ||
//           (item.status !== "inactive" && item.isActive !== false),
//         status: item.status || (item.isActive ? "active" : "inactive"),
//         createdAt: item.createdAt,
//         updatedAt: item.updatedAt,
//       };
//     });
//   }, [data, user]);

//   console.log("properties", properties);

//   // Enhanced filtering with status and search
//   const filteredProperties = useMemo(() => {
//     return properties.filter((property) => {
//       const matchesTab =
//         activeTab === "Active" ? property.isActive : !property.isActive;
//       const matchesSearch = property.name
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       const matchesCompany = selectedCompany
//         ? property.companyId === selectedCompany
//         : true;

//       return matchesTab && matchesSearch && matchesCompany;
//     });
//   }, [properties, activeTab, searchTerm, selectedCompany]);

//   // Pagination calculations
//   const totalCount = filteredProperties.length;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeTab, searchTerm, selectedCompany, itemsPerPage]);

//   // Calculate active/inactive counts
//   const activeCount = properties.filter((property) => property.isActive).length;
//   const inactiveCount = properties.length - activeCount;

//   // Modal operations
//   const openAddModal = () => {
//     setEditingProperty(null);
//     setIsAddModalOpen(true);
//   };

//   const closeAddModal = () => {
//     setIsAddModalOpen(false);
//     setEditingProperty(null);
//   };

//   // CRUD operations
//   const handleDelete = async (id) => {
//     const property = properties.find((prop) => prop.id === id);
//     if (!property) {
//       toast.error("Property not found");
//       return;
//     }

//     // Check if clientadmin is trying to delete a property from another company
//     if (user?.role === "clientadmin" && user?.companyId) {
//       const userCompanyId =
//         user.companyId._id || user.companyId.id || user.companyId;
//       if (property.companyId !== userCompanyId) {
//         toast.error("You can only delete properties from your company");
//         return;
//       }
//     }

//     // if (window.confirm(`Are you sure you want to delete "${property.name}"?`)) {
//       try {
//         setLoading(true);
//         const result = await deleteProperty(id);
//         if (result.success) {
//           toast.success("Property deleted successfully");
//           // Adjust pagination if needed
//           const newTotalCount = properties.length - 1;
//           const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
//           if (currentPage > newTotalPages && newTotalPages > 0) {
//             setCurrentPage(newTotalPages);
//           }
//         } else {
//           toast.error(result.error || "Failed to delete property");
//         }
//       } catch (err) {
//         console.error("Error deleting property:", err);
//         toast.error("Failed to delete property");
//       } finally {
//         setLoading(false);
//       }
//     // }
//   };

//   const toggleActive = async (id) => {
//     const property = properties.find((prop) => prop.id === id);
//     if (!property) {
//       toast.error("Property not found");
//       return;
//     }

//     // Check if clientadmin is trying to update a property from another company
//     if (user?.role === "clientadmin" && user?.companyId) {
//       const userCompanyId =
//         user.companyId._id || user.companyId.id || user.companyId;
//       if (property.companyId !== userCompanyId) {
//         toast.error("You can only update properties from your company");
//         return;
//       }
//     }

//     try {
//       setLoading(true);
//       const newStatus = !property.isActive;
//       const updatedData = {
//         name: property.name,
//         locationCode: property.locationCode,
//         timeZone: property.timezone,
//         location: {
//           address: property.address,
//           latitude: property.latitude,
//           longitude: property.longitude,
//         },
//         zipcode: property.postcode,
//         projectType: property.projectType,
//         status: newStatus ? "active" : "inactive",
//       };

//       const result = await updateProperty(id, updatedData);
//       console.log(result);
//       if (result.success) {
//         toast.success(
//           `Property ${newStatus ? "activated" : "deactivated"} successfully`
//         );
//       } else {
//         toast.error(result.error || "Failed to update property status");
//       }
//     } catch (err) {
//       console.error("Error toggling property status:", err);
//       toast.error("Failed to update property status");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Pagination helpers
//   const goToPage = (page) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//     }
//   };

//   const goToFirstPage = () => setCurrentPage(1);
//   const goToLastPage = () => setCurrentPage(totalPages);
//   const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
//   const goToNextPage = () =>
//     setCurrentPage(Math.min(totalPages, currentPage + 1));

//   // Search and filter helpers
//   const clearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   const resetFilters = () => {
//     setSearchTerm("");
//     setSelectedCompany("");
//     setActiveTab("Active");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   // Helper function to check if user can perform actions on property
//   const canModifyProperty = (property) => {
//     if (!user) return false;

//     // Admin and superadmin can modify all properties
//     if (user.role === "admin" || user.role === "superadmin") {
//       return true;
//     }

//     // Clientadmin can only modify properties from their company
//     if (user.role === "clientadmin" && user.companyId) {
//       const userCompanyId =
//         user.companyId._id || user.companyId.id || user.companyId;
//       return property.companyId === userCompanyId;
//     }

//     return false;
//   };

//   return {
//     // State
//     activeTab,
//     searchTerm,
//     selectedCompany,
//     isAddModalOpen,
//     editingProperty,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredProperties: paginatedProperties,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,
//     companies,
//     allProperties: properties,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setSelectedCompany,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     closeAddModal,

//     // CRUD operations
//     handleDelete,
//     toggleActive,

//     // Pagination helpers
//     goToPage,
//     goToFirstPage,
//     goToLastPage,
//     goToPreviousPage,
//     goToNextPage,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     canModifyProperty, // New helper function

//     // Context functions
//     addProperty,
//     fetchProperties,

//     // User info
//     currentUser: user,
//     isClientAdmin: user?.role === "clientadmin",
//   };
// };

// export default useProperties;

import { useState, useMemo, useEffect, useCallback } from "react";
import { usePropertyContext } from "../contexts/PropertyContext";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-hot-toast";
import { GetCtx } from "../contexts/CompaniesContext";

const useProperties = () => {
  const {
    // State
    data,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,
    total,
    searchTerm,
    statusFilter,
    searchLoading,

    // State setters
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
    setStatusFilter,

    // Functions
    fetchProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    toggleStatus,
    setLoading,
    setError,
  } = usePropertyContext();

  // Get user data from auth context
  const { user } = useAuth();

  // Get companies from category context
  const { companiesData } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  // Local search term for debouncing
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Debounce function
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1); // Reset to first page when searching
    }, 500),
    []
  );

  // Update local search term and trigger debounced search
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync local search term with context search term when it changes externally
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Update status filter when active tab changes
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Extract companies for dropdown
  const companies = useMemo(() => {
    return (companiesData || []).map((item) => ({
      id: item._id || item.id,
      name: item.companyName,
    }));
  }, [companiesData]);

  // Mapped Properties with role-based filtering
  const properties = useMemo(() => {
    let filteredData = data || [];

    // Filter based on user role
    // if (user?.role === "clientadmin" && user?.companyId) {
    //   // For clientadmin, only show properties of their company
    //   filteredData = filteredData.filter((item) => {
    //     const itemCompanyId =
    //       item.companyId?._id || item.companyId?.id || item.companyId;
    //     const userCompanyId =
    //       user.companyId._id || user.companyId.id || user.companyId;
    //     return itemCompanyId === userCompanyId;
    //   });
    // }

    return filteredData.map((item) => ({
      id: item._id || item.id,
      name: item.name,
      company: item.company?.companyName || "Unknown",
      companyId: item.company?._id || item.company?.id || item.companyId,
      registeredOn: item.createdAt
        ? new Date(item.createdAt).toLocaleDateString()
        : "N/A",

      // Fixed numberOfUsers calculation to include all user types
      numberOfUsers:
        (item.contributors?.length || 0) +
        (item.inspectors?.length || 0) +
        (item.contractors?.length || 0),

      city: item.location?.city || "N/A",
      address: item.location?.address || "N/A",
      locationCode: item.locationCode || "",
      postcode: item.zipcode || "",
      latitude: item.location?.latitude || "",
      longitude: item.location?.longitude || "",
      timezone: item.timeZone || "GMT +00:00",
      projectType: item.projectType || "",
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,

      // Include the raw user data for the modal
      contributors: item.contributors || [],
      inspectors: item.inspectors || [],
      contractors: item.contractors || [],
    }));
  }, [data, user]);

  // Client-side company filtering (for dropdown)
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesCompany = selectedCompany
        ? property.companyId === selectedCompany
        : true;
      return matchesCompany;
    });
  }, [properties, selectedCompany]);

  // Calculate active/inactive counts
  const activeCount = properties.filter((property) => property.isActive).length;
  const inactiveCount = properties.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingProperty(null);
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setEditingProperty(null);
  };

  // Enhanced CRUD operations
  const handleDelete = async (id) => {
    const property = properties.find((prop) => prop.id === id);
    if (!property) {
      toast.error("Property not found");
      return;
    }

    // Check if clientadmin is trying to delete a property from another company
    if (user?.role === "clientadmin" && user?.companyId) {
      const userCompanyId =
        user.companyId._id || user.companyId.id || user.companyId;
      if (property.companyId !== userCompanyId) {
        toast.error("You can only delete properties from your company");
        return;
      }
    }

    try {
      setLoading(true);
      const result = await deleteProperty(id);
      if (result.success) {
        toast.success("Property deleted successfully");
        // Adjust pagination if needed
        const newTotalCount = total - 1;
        const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error(result.error || "Failed to delete property");
      }
    } catch (err) {
      console.error("Error deleting property:", err);
      toast.error("Failed to delete property");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    const property = properties.find((prop) => prop.id === id);
    if (!property) {
      toast.error("Property not found");
      return;
    }

    // Check if clientadmin is trying to update a property from another company
    if (user?.role === "clientadmin" && user?.companyId) {
      const userCompanyId =
        user.companyId._id || user.companyId.id || user.companyId;
      if (property.companyId !== userCompanyId) {
        toast.error("You can only update properties from your company");
        return;
      }
    }

    try {
      setLoading(true);
      const result = await toggleStatus(id);

      if (result.success) {
        const newStatus = !property.isActive;
        toast.success(
          `Property ${newStatus ? "activated" : "deactivated"} successfully`
        );
      } else {
        toast.error(result.error || "Failed to update property status");
      }
    } catch (err) {
      console.error("Error toggling property status:", err);
      toast.error("Failed to update property status");
    } finally {
      setLoading(false);
    }
  };

  // Helper function to check if user can perform actions on property
  const canModifyProperty = (property) => {
    if (!user) return false;

    // Admin and superadmin can modify all properties
    if (user.role === "admin" || user.role === "superadmin") {
      return true;
    }

    // Clientadmin can only modify properties from their company
    if (user.role === "clientadmin" && user.companyId) {
      const userCompanyId =
        user.companyId._id || user.companyId.id || user.companyId;
      return property.companyId === userCompanyId;
    }

    return false;
  };

  // Search and filter helpers
  const clearSearch = () => {
    setLocalSearchTerm("");
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setLocalSearchTerm("");
    setSearchTerm("");
    setSelectedCompany("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm: localSearchTerm, // Use local search term for input
    selectedCompany,
    isAddModalOpen,
    editingProperty,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,
    searchLoading,

    // Computed values
    filteredProperties,
    totalCount: total,
    activeCount,
    inactiveCount,
    companies,
    allProperties: properties,

    // State setters
    setActiveTab,
    setSearchTerm: handleSearchChange, // Use the debounced handler
    setSelectedCompany,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    closeAddModal,

    // CRUD operations
    handleDelete,
    toggleActive,

    // Utility functions
    clearSearch,
    resetFilters,
    canModifyProperty,

    // Context functions
    addProperty,
    fetchProperties,

    // User info
    currentUser: user,
    isClientAdmin: user?.role === "clientadmin",
  };
};

export default useProperties;
