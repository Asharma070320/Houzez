import { useState, useMemo, useEffect } from "react";
import { ClientChecklistsCtx } from "../contexts/ClientChecklistsContext";
import { toast } from "react-hot-toast";

const useClientChecklists = () => {
  const {
    projectId,
    clientChecklistsData,
    loading,
    searchLoading,
    error,
    fetchClientChecklistsData,
    addChecklist,
    updateChecklist,
    deleteChecklist,
    updateChecklistStatus,
    updateChecklistProgress,
    saveMilestone,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    selectedMilestone,
    setSelectedMilestone,
    selectedLocation,
    setSelectedLocation,
    // NEW: Additional filter states
    selectedSubLocation,
    setSelectedSubLocation,
    selectedFloorLayout,
    setSelectedFloorLayout,
    selectedActivity,
    setSelectedActivity,
    selectedMaterial,
    setSelectedMaterial,
    selectedInspector,
    setSelectedInspector,
    selectedContractor,
    setSelectedContractor,
    // NEW: Date range states
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    // Inspector
    inspectors,
    inspectorLoading,
    inspectorError,
    // Contractor
    contractors,
    contractorLoading,
    contractorError,
    // Activity
    activities,
    activityLoading,
    activityError,
    // Material related
    materials,
    materialLoading,
    materialError,
    fetchAllMaterials,
    // Floor Layout related
    floorLayouts,
    floorLayoutLoading,
    floorLayoutError,
    fetchAllFloorLayouts,
    // Project Configuration related
    projectConfig,
    projectConfigLoading,
    projectConfigError,
    fetchProjectConfig,
    // Sub-location related
    subLocations,
    subLocationLoading,
    subLocationError,
    fetchSubLocations,
  } = ClientChecklistsCtx();

  // Local state for modals and UI
  const [activeTab, setActiveTab] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState(null);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [selectedChecklists, setSelectedChecklists] = useState([]);
  const [bulkUpdateMode, setBulkUpdateMode] = useState(false);

  const [modalData, setModalData] = useState({
    milestone: "",
    location: "",
    subLocation: "",
    activity: "",
    startDate: "",
    targetDate: "",
    responsibility: "",
    status: "Planned",
    progress: 0,
    remarks: "",
  });

  // Get locations from project config
  const projectLocations = useMemo(() => {
    if (!projectConfig) return [];
    
    // Adjust this based on your actual API response structure
    return projectConfig.locations || 
           projectConfig.projectLocations || 
           projectConfig.locationDetails || 
           projectConfig || // If projectConfig is already the array
           [];
  }, [projectConfig]);

  // Update status filter based on active tab
  useEffect(() => {
    switch (activeTab) {
      case "Planned":
        setStatusFilter("Planned");
        break;
      case "In Progress":
        setStatusFilter("In Progress");
        break;
      case "Completed":
        setStatusFilter("Completed");
        break;
      case "Delayed":
        setStatusFilter("Delayed");
        break;
      default:
        setStatusFilter("all");
        break;
    }
  }, [activeTab, setStatusFilter]);

  // Get processed checklists data
  const checklists = useMemo(() => {
    return clientChecklistsData || [];
  }, [clientChecklistsData]);

  // Calculate status counts
  const statusCounts = useMemo(() => {
    const counts = {
      all: checklists.length,
      planned: 0,
      inProgress: 0,
      completed: 0,
      delayed: 0,
    };

    checklists.forEach((checklist) => {
      switch (checklist.status?.toLowerCase()) {
        case "planned":
          counts.planned++;
          break;
        case "in progress":
          counts.inProgress++;
          break;
        case "completed":
        case "closed":
          counts.completed++;
          break;
        case "delayed":
          counts.delayed++;
          break;
      }
    });

    return counts;
  }, [checklists]);

  // Get unique milestones and locations for filters
  const filterOptions = useMemo(() => {
    const milestones = [...new Set(checklists.map(item => item.milestone).filter(Boolean))];
    const locations = [...new Set(checklists.map(item => item.location).filter(Boolean))];
    
    return { milestones, locations };
  }, [checklists]);

  // Handle location change to fetch sub-locations
  const handleLocationChange = async (locationId) => {
    setSelectedLocation(locationId);
    if (locationId) {
      try {
        await fetchSubLocations(locationId);
      } catch (error) {
        console.error("Error fetching sub-locations:", error);
        // toast.error("Failed to fetch sub-locations");
      }
    } else {
      // Clear sub-locations when no location is selected
      setSelectedSubLocation("");
    }
  };

  // Modal operations
  const openAddModal = () => {
    setEditingChecklist(null);
    setModalData({
      milestone: "",
      location: "",
      subLocation: "",
      activity: "",
      startDate: "",
      targetDate: "",
      responsibility: "",
      status: "Planned",
      progress: 0,
      remarks: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (checklist) => {
    setEditingChecklist(checklist);
    setModalData({
      milestone: checklist.milestone || "",
      location: checklist.location || "",
      subLocation: checklist.subLocation || "",
      activity: checklist.activity || "",
      startDate: checklist.startDate || "",
      targetDate: checklist.targetDate || "",
      responsibility: checklist.responsibility || "",
      status: checklist.status || "Planned",
      progress: checklist.progress || 0,
      remarks: checklist.remarks || "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingChecklist(null);
    setModalData({
      milestone: "",
      location: "",
      subLocation: "",
      activity: "",
      startDate: "",
      targetDate: "",
      responsibility: "",
      status: "Planned",
      progress: 0,
      remarks: "",
    });
  };

  // Save milestone modal
  const openSaveModal = () => {
    setIsSaveModalOpen(true);
  };

  const closeSaveModal = () => {
    setIsSaveModalOpen(false);
  };

  // CRUD operations
  const handleSave = async () => {
    if (!modalData.milestone.trim()) {
      toast.error("Milestone is required");
      return;
    }

    if (!modalData.activity.trim()) {
      toast.error("Activity is required");
      return;
    }

    try {
      const payload = {
        milestone: modalData.milestone.trim(),
        location: modalData.location.trim(),
        subLocation: modalData.subLocation.trim(),
        activity: modalData.activity.trim(),
        startDate: modalData.startDate,
        targetDate: modalData.targetDate,
        responsibility: modalData.responsibility.trim(),
        status: modalData.status,
        progress: parseInt(modalData.progress),
        remarks: modalData.remarks.trim(),
        projectId,
      };

      if (editingChecklist) {
        await updateChecklist(editingChecklist._id, payload);
        toast.success("Checklist updated successfully");
      } else {
        await addChecklist(payload);
        toast.success("Checklist added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteChecklist(id);
      toast.success("Checklist deleted successfully");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete checklist"
      );
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateChecklistStatus(id, status);
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleProgressUpdate = async (id, progress) => {
    try {
      await updateChecklistProgress(id, progress);
      toast.success("Progress updated successfully");
    } catch (err) {
      toast.error("Failed to update progress");
    }
  };

  const handleSaveMilestone = async () => {
    if (selectedChecklists.length === 0) {
      toast.error("No checklists selected");
      return;
    }

    try {
      await saveMilestone({
        checklistIds: selectedChecklists,
        projectId,
      });
      toast.success("Milestone saved successfully");
      setSelectedChecklists([]);
      setBulkUpdateMode(false);
      closeSaveModal();
    } catch (err) {
      toast.error("Failed to save milestone");
    }
  };

  // Bulk operations
  const toggleChecklistSelection = (checklistId) => {
    setSelectedChecklists(prev => 
      prev.includes(checklistId) 
        ? prev.filter(id => id !== checklistId)
        : [...prev, checklistId]
    );
  };

  const selectAllChecklists = () => {
    if (selectedChecklists.length === checklists.length) {
      setSelectedChecklists([]);
    } else {
      setSelectedChecklists(checklists.map(c => c._id));
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  return {
    // Project
    projectId,

    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingChecklist,
    modalData,
    loading,
    searchLoading,
    error,
    currentPage,
    itemsPerPage,
    isSaveModalOpen,
    selectedChecklists,
    bulkUpdateMode,
    selectedMilestone,
    selectedLocation,
    statusFilter,

    // NEW: Additional filter states
    selectedSubLocation,
    setSelectedSubLocation,
    selectedFloorLayout,
    setSelectedFloorLayout,
    selectedActivity,
    setSelectedActivity,
    selectedMaterial,
    setSelectedMaterial,
    selectedInspector,
    setSelectedInspector,
    selectedContractor,
    setSelectedContractor,

    // NEW: Date range states
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,

    // Computed values
    checklists,
    totalCount,
    totalPages,
    statusCounts,
    filterOptions,
    projectLocations,

    // State setters
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    setBulkUpdateMode,
    setSelectedMilestone,
    setSelectedLocation,
    setStatusFilter,
    handleLocationChange,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    openSaveModal,
    closeSaveModal,

    // CRUD operations
    handleSave,
    handleDelete,
    handleStatusUpdate,
    handleProgressUpdate,
    handleSaveMilestone,

    // Bulk operations
    toggleChecklistSelection,
    selectAllChecklists,

    // Modal data handlers
    updateModalData,

    // Inspector
    inspectors,
    inspectorLoading,
    inspectorError,

    // Contractor
    contractors,
    contractorLoading,
    contractorError,
    
    // Activities
    activities,
    activityLoading,
    activityError,
    
    // Material related
    materials,
    materialLoading,
    materialError,
    fetchAllMaterials,
    
    // Floor Layout related
    floorLayouts,
    floorLayoutLoading,
    floorLayoutError,
    fetchAllFloorLayouts,

    // Project Configuration related
    projectConfig,
    projectConfigLoading,
    projectConfigError,
    fetchProjectConfig,

    // Sub-location related
    subLocations,
    subLocationLoading,
    subLocationError,
    fetchSubLocations,
  };
};

export default useClientChecklists;