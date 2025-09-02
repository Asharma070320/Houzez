// import { useState, useMemo, useEffect } from "react";
// import { useProjectConfigContext } from "../contexts/ProjectConfigContext";
// import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed

// const useProjectConfigs = (projectId) => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addProjectConfig,
//     updateProjectConfig,
//     deleteProjectConfig,
//     fetchProjectConfigs,
//     addFloorsToComponent,
//   } = useProjectConfigContext();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingComponent, setEditingComponent] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const [modalData, setModalData] = useState({
//     towerName: "",
//     floors: 0,
//     isActive: true,
//   });

//   // Fetch project configs on component mount or when projectId changes
//   useEffect(() => {
//     if (projectId) {
//       fetchProjectConfigs(projectId);
//     }
//   }, [projectId]);

//   // Mapped Project Configs/Components with proper status handling
//   const components = useMemo(() => {
//     return (data || []).map((item) => ({
//       id: item._id || item.id,
//       structure: item.structure || `Location-${item.id}`,
//       towerName: item.towerName || item.name || "Unknown",
//       floors: item.floors || 0,
//       elements: item.elements || 0,
//       layouts: item.layouts || 0,
//       projectId: item.projectId,
//       // Proper status mapping - handle both status field and isActive boolean
//       isActive:
//         item.status === "active" ||
//         item.isActive === true ||
//         (item.status !== "inactive" && item.isActive !== false),
//       status: item.status || (item.isActive ? "active" : "inactive"),
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [data]);

//   // Enhanced filtering with proper status handling
//   const filteredComponents = useMemo(() => {
//     return components.filter((component) => {
//       const matchesTab =
//         activeTab === "Active" ? component.isActive : !component.isActive;
//       const matchesSearch = component.towerName
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       return matchesTab && matchesSearch;
//     });
//   }, [components, activeTab, searchTerm]);

//   // Pagination calculations
//   const totalCount = filteredComponents.length;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedComponents = filteredComponents.slice(startIndex, endIndex);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeTab, searchTerm, itemsPerPage]);

//   // Calculate active/inactive counts
//   const activeCount = components.filter((comp) => comp.isActive).length;
//   const inactiveCount = components.length - activeCount;

//   // Modal operations
//   const openAddModal = () => {
//     setEditingComponent(null);
//     setModalData({
//       towerName: "",
//       floors: 0,
//       isActive: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = (component) => {
//     setEditingComponent(component);
//     setModalData({
//       towerName: component.towerName,
//       floors: component.floors,
//       isActive: component.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingComponent(null);
//     setModalData({
//       towerName: "",
//       floors: 0,
//       isActive: true,
//     });
//   };

//   // Enhanced CRUD operations with proper error handling and toast notifications
//   const handleSave = async () => {
//     if (!modalData.towerName.trim()) {
//       toast.error("Component name is required");
//       return;
//     }

//     if (!projectId) {
//       toast.error("Project ID is required");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       const componentData = {
//         projectId: projectId,
//         towerName: modalData.towerName.trim(),
//         status: modalData.isActive ? "active" : "inactive",
//         ...(editingComponent &&
//           modalData.floors !== editingComponent.floors && {
//             floors: modalData.floors,
//           }),
//       };

//       const result = editingComponent
//         ? await updateProjectConfig(editingComponent.id, componentData)
//         : await addProjectConfig(componentData);

//       if (result.success) {
//         closeModal();
//         toast.success(
//           editingComponent
//             ? "Component updated successfully"
//             : "Component added successfully"
//         );

//         // If floors were added during edit, return the component data for navigation
//         if (editingComponent && modalData.floors > editingComponent.floors) {
//           return {
//             shouldNavigateToLayouts: true,
//             component: result.data,
//             componentId: editingComponent.id,
//           };
//         }

//         return { success: true };
//       } else {
//         toast.error(result.error || "Something went wrong");
//         return { success: false };
//       }
//     } catch (err) {
//       console.error("Error saving component:", err);
//       toast.error("Failed to save component");
//       setError(err.message);
//       return { success: false };
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     const component = components.find((comp) => comp.id === id);
//     if (!component) {
//       toast.error("Component not found");
//       return;
//     }

//     if (
//       window.confirm(
//         `Are you sure you want to delete "${component.towerName}"?`
//       )
//     ) {
//       try {
//         setLoading(true);
//         const result = await deleteProjectConfig(id);

//         if (result.success) {
//           toast.success("Component deleted successfully");
//           // Adjust pagination if needed
//           const newTotalCount = components.length - 1;
//           const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
//           if (currentPage > newTotalPages && newTotalPages > 0) {
//             setCurrentPage(newTotalPages);
//           }
//         } else {
//           toast.error(result.error || "Failed to delete component");
//         }
//       } catch (err) {
//         console.error("Error deleting component:", err);
//         toast.error("Failed to delete component");
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const toggleActive = async (id) => {
//     const component = components.find((comp) => comp.id === id);
//     if (!component) {
//       toast.error("Component not found");
//       return;
//     }

//     try {
//       setLoading(true);
//       const newStatus = !component.isActive;
//       const updatedData = {
//         towerName: component.towerName,
//         floors: component.floors,
//         status: newStatus ? "active" : "inactive",
//         // isActive: newStatus,
//       };

//       const result = await updateProjectConfig(id, updatedData);

//       if (result.success) {
//         toast.success(
//           `Component ${newStatus ? "activated" : "deactivated"} successfully`
//         );
//       } else {
//         toast.error(result.error || "Failed to update component status");
//       }
//     } catch (err) {
//       console.error("Error toggling component status:", err);
//       toast.error("Failed to update component status");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Enhanced modal data update with validation
//   const updateModalData = (field, value) => {
//     setModalData((prev) => ({ ...prev, [field]: value }));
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
//     setActiveTab("Active");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   return {
//     // State
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingComponent,
//     modalData,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredComponents: paginatedComponents,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,
//     allComponents: components,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,

//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Modal data handlers
//     updateModalData,

//     // Pagination helpers
//     goToPage,
//     goToFirstPage,
//     goToLastPage,
//     goToPreviousPage,
//     goToNextPage,

//     // Utility functions
//     clearSearch,
//     resetFilters,

//     // Context functions
//     addFloorsToComponent,
//     fetchProjectConfigs,
//   };
// };

// export default useProjectConfigs;

// import { useState, useMemo, useEffect } from "react";
// import { useProjectConfigContext } from "../contexts/ProjectConfigContext";
// import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed

// const useProjectConfigs = (projectId) => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addProjectConfig,
//     updateProjectConfig,
//     deleteProjectConfig,
//     fetchProjectConfigs,
//     addFloorsToComponent,
//   } = useProjectConfigContext();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingComponent, setEditingComponent] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const [modalData, setModalData] = useState({
//     towerName: "",
//     floors: 0,
//     isActive: true,
//   });

//   // Fetch project configs on component mount or when projectId changes
//   useEffect(() => {
//     if (projectId) {
//       fetchProjectConfigs(projectId);
//     }
//   }, [projectId]);

//   // Mapped Project Configs/Components with proper status handling
//   const components = useMemo(() => {
//     return (data || []).map((item) => ({
//       id: item._id || item.id,
//       structure: item.structure || `Location-${item.id}`,
//       towerName: item.towerName || item.name || "Unknown",
//       floors: item.floors || 0,
//       elements: item.elements || 0,
//       layouts: item.layouts || 0,
//       projectId: item.projectId,
//       // Proper status mapping - handle both status field and isActive boolean
//       isActive:
//         item.status === "active" ||
//         item.isActive === true ||
//         (item.status !== "inactive" && item.isActive !== false),
//       status: item.status || (item.isActive ? "active" : "inactive"),
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [data]);

//   // Enhanced filtering with proper status handling
//   const filteredComponents = useMemo(() => {
//     return components.filter((component) => {
//       const matchesTab =
//         activeTab === "Active" ? component.isActive : !component.isActive;
//       const matchesSearch = component.towerName
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       return matchesTab && matchesSearch;
//     });
//   }, [components, activeTab, searchTerm]);

//   // Pagination calculations
//   const totalCount = filteredComponents.length;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedComponents = filteredComponents.slice(startIndex, endIndex);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeTab, searchTerm, itemsPerPage]);

//   // Calculate active/inactive counts
//   const activeCount = components.filter((comp) => comp.isActive).length;
//   const inactiveCount = components.length - activeCount;

//   // Modal operations
//   const openAddModal = () => {
//     setEditingComponent(null);
//     setModalData({
//       towerName: "",
//       floors: 0,
//       isActive: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = (component) => {
//     setEditingComponent(component);
//     setModalData({
//       towerName: component.towerName,
//       floors: component.floors,
//       isActive: component.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingComponent(null);
//     setModalData({
//       towerName: "",
//       floors: 0,
//       isActive: true,
//     });
//   };

//   // Enhanced CRUD operations with proper error handling and toast notifications
//   const handleSave = async () => {
//     if (!modalData.towerName.trim()) {
//       toast.error("Component name is required");
//       return;
//     }

//     if (!projectId) {
//       toast.error("Project ID is required");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       const componentData = {
//         projectId: projectId,
//         towerName: modalData.towerName.trim(),
//         status: modalData.isActive ? "active" : "inactive",
//         ...(editingComponent &&
//           modalData.floors !== editingComponent.floors && {
//             floors: modalData.floors,
//           }),
//       };

//       const result = editingComponent
//         ? await updateProjectConfig(editingComponent.id, componentData)
//         : await addProjectConfig(componentData);

//       if (result.success) {
//         closeModal();
//         toast.success(
//           editingComponent
//             ? "Component updated successfully"
//             : "Component added successfully"
//         );

//         // If floors were added during edit, call the floors API
//         // if (editingComponent && modalData.floors > editingComponent.floors) {
//         //   const floorsToAdd = modalData.floors - editingComponent.floors;
//         //   const floorsResult = await addFloorsToComponent(editingComponent.id, {
//         //     floors: floorsToAdd,
//         //   });

//         //   if (floorsResult.success) {
//         //     toast.success(`${floorsToAdd} floors added successfully`);
//         //   } else {
//         //     toast.error(floorsResult.error || "Failed to add floors");
//         //   }
//         // }

//         return { success: true };
//       } else {
//         toast.error(result.error || "Something went wrong");
//         return { success: false };
//       }
//     } catch (err) {
//       console.error("Error saving component:", err);
//       toast.error("Failed to save component");
//       setError(err.message);
//       return { success: false };
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     const component = components.find((comp) => comp.id === id);
//     if (!component) {
//       toast.error("Component not found");
//       return;
//     }

//     if (
//       window.confirm(
//         `Are you sure you want to delete "${component.towerName}"?`
//       )
//     ) {
//       try {
//         setLoading(true);
//         const result = await deleteProjectConfig(id);

//         if (result.success) {
//           toast.success("Component deleted successfully");
//           // Adjust pagination if needed
//           const newTotalCount = components.length - 1;
//           const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
//           if (currentPage > newTotalPages && newTotalPages > 0) {
//             setCurrentPage(newTotalPages);
//           }
//         } else {
//           toast.error(result.error || "Failed to delete component");
//         }
//       } catch (err) {
//         console.error("Error deleting component:", err);
//         toast.error("Failed to delete component");
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const toggleActive = async (id) => {
//     const component = components.find((comp) => comp.id === id);
//     if (!component) {
//       toast.error("Component not found");
//       return;
//     }

//     try {
//       setLoading(true);
//       const newStatus = !component.isActive;
//       const updatedData = {
//         towerName: component.towerName,
//         floors: component.floors,
//         status: newStatus ? "active" : "inactive",
//       };

//       const result = await updateProjectConfig(id, updatedData);

//       if (result.success) {
//         toast.success(
//           `Component ${newStatus ? "activated" : "deactivated"} successfully`
//         );
//       } else {
//         toast.error(result.error || "Failed to update component status");
//       }
//     } catch (err) {
//       console.error("Error toggling component status:", err);
//       toast.error("Failed to update component status");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Enhanced modal data update with validation
//   const updateModalData = (field, value) => {
//     setModalData((prev) => ({ ...prev, [field]: value }));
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
//     setActiveTab("Active");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   return {
//     // State
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingComponent,
//     modalData,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredComponents: paginatedComponents,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,
//     allComponents: components,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,

//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Modal data handlers
//     updateModalData,

//     // Pagination helpers
//     goToPage,
//     goToFirstPage,
//     goToLastPage,
//     goToPreviousPage,
//     goToNextPage,

//     // Utility functions
//     clearSearch,
//     resetFilters,

//     // Context functions
//     addFloorsToComponent,
//     fetchProjectConfigs,
//   };
// };

// export default useProjectConfigs;

import { useState, useMemo, useEffect, useCallback } from "react";
import { useProjectConfigContext } from "../contexts/ProjectConfigContext";
import { toast } from "react-hot-toast";

const useProjectConfigs = (projectId) => {
  const {
    // Data
    data,
    loading,
    error,
    currentProjectId,
    totalPages,
    total,
    currentPage,
    itemsPerPage,
    searchTerm,
    statusFilter,
    searchLoading,

    // State setters
    setCurrentPage,
    setItemsPerPage,
    setSearchTerm,
    setStatusFilter,
    setLoading,
    setError,

    // Functions
    addProjectConfig,
    updateProjectConfig,
    deleteProjectConfig,
    fetchProjectConfigs,
    addFloorsToComponent,
    toggleStatus,
  } = useProjectConfigContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState(null);

  // Local search term for debouncing
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const [modalData, setModalData] = useState({
    towerName: "",
    floors: 0,
    isActive: true,
  });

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

  // Reset to first page when status filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  // Fetch project configs when projectId changes or dependencies change
  useEffect(() => {
    if (projectId) {
      if (searchTerm !== "" || statusFilter !== "all") {
        fetchProjectConfigs(projectId, true); // search loader
      } else {
        fetchProjectConfigs(projectId, false); // normal loader
      }
    }
  }, [projectId, fetchProjectConfigs]);

  // Mapped Project Configs/Components - now from server-paginated data
  const components = useMemo(() => {
    return (data || []).map((item) => ({
      id: item._id || item.id,
      structure: item.structure || `Location-${item.id}`,
      towerName: item.towerName || item.name || "Unknown",
      floors: item.floors || 0,
      elements: item.elements || 0,
      layouts: item.layouts || 0,
      projectId: item.projectId,
      isActive: item.isActive,
      status: item.status,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data]);

  // Since we're using server-side pagination, filteredComponents is just the components
  const filteredComponents = components;

  // Calculate active/inactive counts from total data (you might need to get this from API)
  const activeCount = components.filter((comp) => comp.isActive).length;
  const inactiveCount = components.filter((comp) => !comp.isActive).length;

  // Modal operations
  const openAddModal = () => {
    setEditingComponent(null);
    setModalData({
      towerName: "",
      floors: 0,
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (component) => {
    setEditingComponent(component);
    setModalData({
      towerName: component.towerName,
      floors: component.floors,
      isActive: component.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingComponent(null);
    setModalData({
      towerName: "",
      floors: 0,
      isActive: true,
    });
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.towerName.trim()) {
      toast.error("Component name is required");
      return;
    }

    if (!projectId) {
      toast.error("Project ID is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const componentData = {
        projectId: projectId,
        towerName: modalData.towerName.trim(),
        status: modalData.isActive ? "active" : "inactive",
        ...(editingComponent &&
          modalData.floors !== editingComponent.floors && {
            floors: modalData.floors,
          }),
      };

      const result = editingComponent
        ? await updateProjectConfig(editingComponent.id, componentData)
        : await addProjectConfig(componentData);

      if (result.success) {
        closeModal();
        toast.success(
          editingComponent
            ? "Component updated successfully"
            : "Component added successfully"
        );
        return { success: true };
      } else {
        toast.error(result.error || "Something went wrong");
        return { success: false };
      }
    } catch (err) {
      console.error("Error saving component:", err);
      toast.error("Failed to save component");
      setError(err.message);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const component = components.find((comp) => comp.id === id);
    if (!component) {
      toast.error("Component not found");
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to delete "${component.towerName}"?`
      )
    ) {
      try {
        setLoading(true);
        const result = await deleteProjectConfig(id);

        if (result.success) {
          toast.success("Component deleted successfully");
          // Adjust pagination if needed
          const newTotalCount = total - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete component");
        }
      } catch (err) {
        console.error("Error deleting component:", err);
        toast.error("Failed to delete component");
      } finally {
        setLoading(false);
      }
    }
  };

  // const toggleActive = async (id) => {
  //   const component = components.find((comp) => comp.id === id);
  //   if (!component) {
  //     toast.error("Component not found");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     const result = await toggleStatus(id);

  //     if (result.success) {
  //       const newStatus = !component.isActive;
  //       toast.success(
  //         `Component ${newStatus ? "activated" : "deactivated"} successfully`
  //       );
  //     } else {
  //       toast.error(result.error || "Failed to update component status");
  //     }
  //   } catch (err) {
  //     console.error("Error toggling component status:", err);
  //     toast.error("Failed to update component status");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Enhanced modal data update with validation
  const toggleActive = async (id) => {
    const component = components.find((comp) => comp.id === id);
    if (!component) {
      toast.error("Component not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !component.isActive;
      const updatedData = {
        towerName: component.towerName,
        floors: component.floors,
        status: newStatus ? "active" : "inactive",
        // isActive: newStatus,
      };

      const result = await updateProjectConfig(id, updatedData);

      if (result.success) {
        toast.success(
          `Component ${newStatus ? "activated" : "deactivated"} successfully`
        );
      } else {
        toast.error(result.error || "Failed to update component status");
      }
    } catch (err) {
      console.error("Error toggling component status:", err);
      toast.error("Failed to update component status");
    } finally {
      setLoading(false);
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Pagination helpers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () =>
    setCurrentPage(Math.min(totalPages, currentPage + 1));

  // Search and filter helpers
  const clearSearch = () => {
    setLocalSearchTerm("");
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setLocalSearchTerm("");
    setSearchTerm("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm: localSearchTerm, // Use local search term for input
    isModalOpen,
    editingComponent,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,
    searchLoading,

    // Computed values
    filteredComponents,
    totalCount: total,
    activeCount,
    inactiveCount,
    allComponents: components,

    // State setters
    setActiveTab,
    setSearchTerm: handleSearchChange, // Use the debounced handler
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,

    // Pagination helpers
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,

    // Utility functions
    clearSearch,
    resetFilters,

    // Context functions
    addFloorsToComponent,
    fetchProjectConfigs,
  };
};

export default useProjectConfigs;
