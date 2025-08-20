// import { useState, useMemo, useEffect } from "react";
// import { GetFloorLayoutCtx } from "../contexts/FloorLayoutContext";
// import {useChecklistContext} from "../contexts/ChecklistContext"

// const useFloorLayouts = () => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addFloorLayout,
//     updateFloorLayout,
//     deleteFloorLayout,
//     fetchFloorLayouts,
//   } = GetFloorLayoutCtx();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isChecklistModalOpen, setIsChecklistModalOpen] = useState(false);
//   const [editingLayout, setEditingLayout] = useState(null);
//   const [selectedLayout, setSelectedLayout] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const [modalData, setModalData] = useState({
//     name: "",
//     type: "residential",
//     description: "",
//     checklist_ids: [],
//     image: null,
//     status: true,
//   });

//   // Fetch floor layouts on component mount
//   useEffect(() => {
//     fetchFloorLayouts();
//   }, []);

//   const {checklists} = useChecklistContext();
//   console.log(checklists,"AsCheck");

//   // Mapped Floor Layouts (UI shape)
//   const floorLayouts = useMemo(() => {
//     console.log("inside hook floor data", data.floorLayouts);
//     return (data?.floorLayouts || []).map((item) => ({
//       id: item._id || item.id,
//       name: item.name || "",
//       type: item.type || "residential",
//       description: item.description || "",
//       checklist_ids: item.checklist_ids || [],
//       assignedChecklist: (item.checklist_ids || []).length,
//       isActive: item.status === true || item.status === "active",
//       image: item.image || null,
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [data?.floorLayouts]);

//   // Filtering
//   const filteredLayouts = useMemo(() => {
//     return floorLayouts.filter((layout) => {
//       const matchesTab =
//         activeTab === "Active" ? layout.isActive : !layout.isActive;
//       const matchesSearch = layout.name
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       return matchesTab && matchesSearch;
//     });
//   }, [floorLayouts, activeTab, searchTerm]);

//   // Pagination calculations
//   const totalCount = filteredLayouts.length;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedLayouts = filteredLayouts.slice(startIndex, endIndex);
//   const activeCount = filteredLayouts.filter(
//     (layout) => layout.isActive
//   ).length;
//   const inactiveCount = filteredLayouts.length - activeCount;
//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeTab, searchTerm, itemsPerPage]);

//   // Modal operations
//   const openAddModal = () => {
//     setEditingLayout(null);
//     setModalData({
//       name: "",
//       type: "residential",
//       description: "",
//       checklist_ids: [],
//       image: null,
//       status: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = async (layout) => {
//     setEditingLayout(layout);
//     setModalData({
//       name: layout.name,
//       type: layout.type,
//       description: layout.description,
//       checklist_ids: layout.checklist_ids || [],
//       image: layout.image || null,
//       status: layout.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const openChecklistModal = (layout) => {
//     console.log("hook chekclist check", layout, data);

//     // Find the original layout with checklist data from the API response
//     const originalLayout = (data?.floorLayouts || []).find(
//       (item) => (item._id || item.id) === layout.id
//     );
//     console.log("original layout", originalLayout);
//     setSelectedLayout(originalLayout || layout);
//     setIsChecklistModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingLayout(null);
//     setModalData({
//       name: "",
//       type: "residential",
//       description: "",
//       checklist_ids: [],
//       image: null,
//       status: true,
//     });
//   };

//   const closeChecklistModal = () => {
//     setIsChecklistModalOpen(false);
//     setSelectedLayout(null);
//   };

//   // CRUD Operations
//   const handleSave = async () => {
//     try {
//       if (!modalData.name.trim()) {
//         alert("Please enter a layout name");
//         return;
//       }
//       console.log({modalData});

//       const layoutData = {
//         name: modalData.name,
//         type: modalData.type,
//         description: modalData.description,
//         checklist_ids: modalData.checklist_ids,
//         image: modalData.image,
//         // status: modalData.status,
//       };
// console.log({layoutData});

//       const res = editingLayout
//         ? await updateFloorLayout(editingLayout.id, layoutData)
//         : await addFloorLayout(layoutData);

//       if (res.success) {
//         closeModal();
//         // Show success message if needed
//         console.log(res.message || "Operation successful");
//       } else {
//         setError(res.error);
//         alert(res.error || "Operation failed");
//       }
//     } catch (err) {
//       setError(err.message);
//       alert(err.message);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this floor layout?")) {
//       const res = await deleteFloorLayout(id);
//       if (!res.success) {
//         alert(res.error || "Failed to delete floor layout");
//       }
//     }
//   };

//   const toggleActive = async (id) => {
//     const layout = floorLayouts.find((layout) => layout.id === id);
//     if (!layout) return;

//     const res = await updateFloorLayout(id, {
//       name: layout.name,
//       type: layout.type,
//       description: layout.description,
//       //   checklist_ids: layout.checklist_ids,
//       //   image: layout.image,
//       status: !layout.isActive,
//     });

//     if (!res.success) {
//       alert(res.error || "Failed to update status");
//     }
//   };

//   // Helper function to get type display name
//   const getTypeDisplayName = (type) => {
//     const typeMap = {
//       residential: "Residential",
//       commercial: "Commercial",
//       industrial: "Industrial",
//       other: "Other",
//     };
//     return typeMap[type] || type;
//   };

//   return {
//     // State
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     isChecklistModalOpen,
//     editingLayout,
//     modalData,
//     selectedLayout,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     checklists,

//     // Computed values
//     filteredLayouts,
//     totalCount,
//     totalPages,
//     paginatedLayouts,
//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     openChecklistModal,
//     closeModal,
//     closeChecklistModal,

//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Helper functions
//     getTypeDisplayName,

//     //active and inactive
//     activeCount,
//     inactiveCount,

//     // Modal data handlers
//     updateModalData: (field, value) =>
//       setModalData((prev) => ({ ...prev, [field]: value })),
//   };
// };

// export default useFloorLayouts;

import { useState, useMemo, useEffect } from "react";
import { GetFloorLayoutCtx } from "../contexts/FloorLayoutContext";
import toast from "react-hot-toast";
import { useChecklistContext } from "../contexts/ChecklistContext";

const useFloorLayouts = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addFloorLayout,
    updateFloorLayout,
    deleteFloorLayout,
    fetchFloorLayouts,
    toggleStatus,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
  } = GetFloorLayoutCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChecklistModalOpen, setIsChecklistModalOpen] = useState(false);
  const [editingLayout, setEditingLayout] = useState(null);
  const [selectedLayout, setSelectedLayout] = useState(null);

  // Pagination state

  const [modalData, setModalData] = useState({
    name: "",
    type: "residential",
    description: "",
    checklist_ids: [],
    image: null,
    status: true,
  });

  // Fetch floor layouts on component mount
  useEffect(() => {
    fetchFloorLayouts();
  }, []);

  const { checklists } = useChecklistContext();
  console.log(checklists, "AsCheck");

  // Helper function to normalize checklist IDs
  const normalizeChecklistIds = (checklistIds) => {
    if (!Array.isArray(checklistIds)) return [];
    return checklistIds
      .map((id) => (typeof id === "object" && id._id ? id._id : id))
      .filter((id) => typeof id === "string");
  };

  // Mapped Floor Layouts (UI shape)
  const floorLayouts = useMemo(() => {
    console.log("inside hook floor data", data.floorLayouts);
    return (data?.floorLayouts || []).map((item) => ({
      id: item._id || item.id,
      name: item.name || "",
      type: item.type || "residential",
      description: item.description || "",
      checklist_ids: normalizeChecklistIds(item.checklist_ids || []),
      assignedChecklist: normalizeChecklistIds(item.checklist_ids || []).length,
      isActive: item.status === true || item.status === "active",
      image: item.image || null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data?.floorLayouts]);

  // Filtering

  const filteredLayouts = useMemo(() => {
    return floorLayouts.filter((layout) => {
      const matchesTab =
        activeTab === "Active" ? layout.isActive : !layout.isActive;
      const matchesSearch = layout.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [floorLayouts, activeTab, searchTerm]);

  // Pagination calculations
  const totalCount = filteredLayouts.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedLayouts = filteredLayouts.slice(startIndex, endIndex);
  // const activeCount = filteredLayouts.filter(
  //   (layout) => layout.isActive
  // ).length;
  // console.log("active count", activeCount);
  // const inactiveCount = filteredLayouts.length - activeCount;
  const activeCount = floorLayouts.filter((layout) => layout.isActive).length;
  console.log("floorLayouts.length", floorLayouts.length);

  const inactiveCount = floorLayouts.length - activeCount;
  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, itemsPerPage]);

  // Modal operations
  const openAddModal = () => {
    setEditingLayout(null);
    setModalData({
      name: "",
      type: "residential",
      description: "",
      checklist_ids: [],
      image: null,
      status: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (layout) => {
    setEditingLayout(layout);

    // Find the original layout data from the context
    const originalLayout = (data?.floorLayouts || []).find(
      (item) => (item._id || item.id) === layout.id
    );

    console.log("Original layout for edit:", originalLayout);

    setModalData({
      name: layout.name,
      type: layout.type,
      description: layout.description,
      // Normalize checklist_ids to ensure they are clean string IDs
      checklist_ids: normalizeChecklistIds(
        originalLayout?.checklist_ids || layout.checklist_ids || []
      ),
      image: layout.image || null,
      status: layout.isActive,
    });
    setIsModalOpen(true);
  };

  const openChecklistModal = (layout) => {
    console.log("hook checklist check", layout, data);

    // Find the original layout with checklist data from the API response
    const originalLayout = (data?.floorLayouts || []).find(
      (item) => (item._id || item.id) === layout.id
    );
    console.log("original layout", originalLayout);
    setSelectedLayout(originalLayout || layout);
    setIsChecklistModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingLayout(null);
    setModalData({
      name: "",
      type: "residential",
      description: "",
      checklist_ids: [],
      image: null,
      status: true,
    });
  };

  const closeChecklistModal = () => {
    setIsChecklistModalOpen(false);
    setSelectedLayout(null);
  };

  // CRUD Operations
  const handleSave = async () => {
    try {
      if (!modalData.name.trim()) {
        alert("Please enter a layout name");
        return;
      }

      console.log("Modal data before save:", modalData);

      // Ensure checklist_ids is properly normalized
      const normalizedChecklistIds = normalizeChecklistIds(
        modalData.checklist_ids
      );

      const layoutData = {
        name: modalData.name.trim(),
        type: modalData.type,
        description: modalData.description.trim(),
        checklist_ids: normalizedChecklistIds,
        image: modalData.image,
        status: modalData.status,
      };

      console.log("Layout data to send:", layoutData);

      const res = editingLayout
        ? await updateFloorLayout(editingLayout.id, layoutData)
        : await addFloorLayout(layoutData);

      if (res.success) {
        closeModal();
        // Show success message if needed
        console.log(res.message || "Operation successful");
      } else {
        setError(res.error);
        alert(res.error || "Operation failed");
      }
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this floor layout?")) {
      const res = await deleteFloorLayout(id);
      if (!res.success) {
        alert(res.error || "Failed to delete floor layout");
      }
    }
  };

  // const toggleActive = async (id) => {
  //   const layout = floorLayouts.find((layout) => layout.id === id);
  //   if (!layout) return;

  //   const res = await toggleStatus(id);
  //   console.log("res", res);

  //   if (!res.success) {
  //     toast.error(result.error || "Failed to update category status");
  //   } else {
  //     toast.success(`Activated successfully`);
  //   }
  // };

  const toggleActive = async (id) => {
    const layout = floorLayouts.find((layout) => layout.id === id);
    if (!layout) {
      toast.error("Layout not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !layout.isActive;
      const updatedData = {
        ...layout,
        isActive: newStatus,
        status: newStatus ? "active" : "inactive",
      };

      const result = await toggleStatus(id);

      if (result.success) {
        toast.success(
          `Layout ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh data if you have a fetchLayouts function
        // if (fetchLayouts) {
        //   await fetchLayouts();
        // }
      } else {
        toast.error(result.error || "Failed to update layout status");
      }
    } catch (err) {
      console.error("Error toggling layout status:", err);
      toast.error("Failed to update layout status");
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get type display name
  const getTypeDisplayName = (type) => {
    const typeMap = {
      residential: "Residential",
      commercial: "Commercial",
      industrial: "Industrial",
      other: "Other",
    };
    return typeMap[type] || type;
  };

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    isChecklistModalOpen,
    editingLayout,
    modalData,
    selectedLayout,
    loading,
    error,
    currentPage,
    itemsPerPage,
    checklists,

    // Computed values
    filteredLayouts,
    totalCount,
    totalPages,
    // paginatedLayouts,

    // State setters
    setActiveTab,
    setSearchTerm,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    // Modal operations
    openAddModal,
    openEditModal,
    openChecklistModal,
    closeModal,
    closeChecklistModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Helper functions
    getTypeDisplayName,

    // Active and inactive counts
    activeCount,
    inactiveCount,

    // Modal data handlers
    updateModalData: (field, value) => {
      setModalData((prev) => {
        const updated = { ...prev, [field]: value };
        console.log("Updated modal data:", updated);
        return updated;
      });
    },
  };
};

export default useFloorLayouts;
