import { useState, useMemo, useEffect, useCallback } from "react";
import { useMilestoneContext } from "../contexts/MilestoneContext";
import { authApi } from "../api/axiosConfig";
import { toast } from "react-hot-toast";

const useMilestone = () => {
  const {
    milestoneData,
    loading,
    error,
    fetchMilestoneData,
    addMilestone,
    updateMilestone,
    deleteMilestone,
    toggleStatus,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    totalCount,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,
  } = useMilestoneContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState(null);

  // Additional states for dropdowns
  const [projects, setProjects] = useState([]);
  const [activities, setActivities] = useState([]);
  const [contractors, setContractors] = useState([]);
  const [locations, setLocations] = useState([]);
  const [subLocations, setSubLocations] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [loadingSubLocations, setLoadingSubLocations] = useState(false);
  const [loadingActivities, setLoadingActivities] = useState(false);
  const [loadingContractors, setLoadingContractors] = useState(false);

  const [modalData, setModalData] = useState({
    companyId: "",
    projectId: "",
    milestone: "",
    locationId: "",
    subLocationId: "",
    activityId: "",
    startDate: "",
    targetDate: "",
    contractorId: "",
    milestoneStatus: "planned",
    progress: 0,
    remark: "",
    status: "active",
  });

  // Filtered milestone data
  const filteredMilestones = milestoneData;
  const activeCount = milestoneData.filter((m) => m.status === "active").length;
  const inactiveCount = milestoneData.length - activeCount;

  // Set status filter based on active tab
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Fetch projects
  //   const fetchProjects = async () => {
  //     try {
  //       setLoadingProjects(true);
  //       const response = await authApi.get("client/project/index");
  //       setProjects(response?.data?.data || []);
  //     } catch (err) {
  //       console.error("Error fetching projects:", err);
  //     } finally {
  //       setLoadingProjects(false);
  //     }
  //   };

  // Fetch activities
  const fetchActivities = async () => {
    try {
      setLoadingActivities(true);
      const response = await authApi.get("common/activity");
      setActivities(response?.data || []);
    } catch (err) {
      console.error("Error fetching activities:", err);
    } finally {
      setLoadingActivities(false);
    }
  };

  // Fetch contractors
  const fetchContractors = async (projectId) => {
    if (!projectId) return;
    try {
      setLoadingContractors(true);
      const response = await authApi.get(
        `client/user/getAllContractor?projectId=${projectId}`
      );
      setContractors(response?.data || []);
    } catch (err) {
      console.error("Error fetching contractors:", err);
    } finally {
      setLoadingContractors(false);
    }
  };

  // Fetch locations (project config)
  const fetchLocations = async (projectId) => {
    if (!projectId) return;
    try {
      setLoadingLocations(true);
      const response = await authApi.get(
        `client/projectConfig/index/${projectId}`
      );
      setLocations(response?.data || []);
    } catch (err) {
      console.error("Error fetching locations:", err);
    } finally {
      setLoadingLocations(false);
    }
  };

  // Fetch sub-locations (floors)
  const fetchSubLocations = async (projectConfigDetailId) => {
    if (!projectConfigDetailId) return;
    try {
      setLoadingSubLocations(true);
      const response = await authApi.get(
        `client/projectConfig/floor/list/${projectConfigDetailId}`
      );
      setSubLocations(response?.data?.data || []);
    } catch (err) {
      console.error("Error fetching sub-locations:", err);
    } finally {
      setLoadingSubLocations(false);
    }
  };

  // Initialize data on component mount
  //   useEffect(() => {
  //     fetchProjects();
  //     fetchActivities();
  //   }, []);

  // Handle project selection change
  const handleProjectChange = (projectId) => {
    updateModalData("projectId", projectId);
    updateModalData("locationId", "");
    updateModalData("subLocationId", "");
    updateModalData("contractorId", "");
    setLocations([]);
    setSubLocations([]);
    setContractors([]);

    if (projectId) {
      fetchLocations(projectId);
      fetchContractors(projectId);
    }
  };

  // Handle location selection change
  const handleLocationChange = (locationId) => {
    updateModalData("locationId", locationId);
    updateModalData("subLocationId", "");
    setSubLocations([]);

    const selectedLocation = locations.find((loc) => loc._id === locationId);
    if (selectedLocation) {
      fetchSubLocations(selectedLocation._id);
    }
  };

  // Modal operations
  const openAddModal = () => {
    setEditingMilestone(null);
    setModalData({
      companyId: "",
      projectId: "",
      milestone: "",
      locationId: "",
      subLocationId: "",
      activityId: "",
      startDate: "",
      targetDate: "",
      contractorId: "",
      milestoneStatus: "planned",
      progress: 0,
      remark: "",
      status: "active",
    });
    setLocations([]);
    setSubLocations([]);
    setContractors([]);
    setIsModalOpen(true);
  };

  const openEditModal = (milestone) => {
    setEditingMilestone(milestone);
    setModalData({
      companyId: milestone.companyId || "",
      projectId: milestone.projectId || "",
      milestone: milestone.milestone || "",
      locationId: milestone.locationId || "",
      subLocationId: milestone.subLocationId || "",
      activityId: milestone.activityId || "",
      startDate: milestone.startDate ? milestone.startDate.split("T")[0] : "",
      targetDate: milestone.targetDate
        ? milestone.targetDate.split("T")[0]
        : "",
      contractorId: milestone.contractorId || "",
      milestoneStatus: milestone.milestoneStatus || "planned",
      progress: milestone.progress || 0,
      remark: milestone.remark || "",
      status: milestone.status || "active",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMilestone(null);
    setModalData({
      companyId: "",
      projectId: "",
      milestone: "",
      locationId: "",
      subLocationId: "",
      activityId: "",
      startDate: "",
      targetDate: "",
      contractorId: "",
      milestoneStatus: "planned",
      progress: 0,
      remark: "",
      status: "active",
    });
    setLocations([]);
    setSubLocations([]);
    setContractors([]);
  };

  // CRUD operations
  const handleSave = async () => {
    if (!modalData.milestone?.trim()) {
      toast.error("Milestone name is required");
      return;
    }

    if (!modalData.projectId) {
      toast.error("Project is required");
      return;
    }

    try {
      const payload = {
        ...modalData,
        startDate: modalData.startDate
          ? new Date(modalData.startDate).toISOString()
          : "",
        targetDate: modalData.targetDate
          ? new Date(modalData.targetDate).toISOString()
          : "",
      };

      if (editingMilestone) {
        // For editing, only send milestoneStatus and progress
        const updatePayload = {
          milestoneStatus: modalData.milestoneStatus,
          progress: modalData.progress,
        };
        await updateMilestone(editingMilestone._id, updatePayload);
        toast.success("Milestone updated successfully");
      } else {
        await addMilestone(payload);
        toast.success("Milestone added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMilestone(id);
      toast.success("Milestone deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete milestone");
    }
  };

  const toggleActive = async (id) => {
    const milestone = milestoneData.find((m) => m._id === id);
    if (!milestone) return;

    try {
      await toggleStatus(id);
      const newStatus = milestone.status === "active" ? "inactive" : "active";
      toast.success(
        `Milestone ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (err) {
      toast.error("Failed to update milestone status");
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Debounced search
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingMilestone,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Additional states
    projects,
    activities,
    contractors,
    locations,
    subLocations,
    loadingProjects,
    loadingActivities,
    loadingContractors,
    loadingLocations,
    loadingSubLocations,

    // Computed values
    filteredMilestones,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab,
    setSearchTerm,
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
    handleProjectChange,
    handleLocationChange,

    // Search
    searchLoading,
    debouncedSearch,
  };
};

export default useMilestone;
