import { useState, useMemo, useEffect } from "react";
import { useMilestoneContext } from "../contexts/ProjectMilestoneContext";
import { toast } from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";

const useMilestone = () => {
  const {
    milestoneData,
    loading,
    searchLoading,
    error,
    fetchMilestoneData,
    addMilestone,
    updateMilestone,
    deleteMilestone,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
    // Dropdown data
    projects,
    locations,
    subLocations,
    activities,
    contractors,
    // Dropdown methods
    fetchProjects,
    fetchLocations,
    fetchSubLocations,
    fetchActivities,
    fetchContractors,
  } = useMilestoneContext();
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState(null);
  const [modalData, setModalData] = useState({
    companyId: user?.companyId._id,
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

  const milestones = useMemo(() => {
    return milestoneData || [];
  }, [milestoneData]);

  // All milestones are displayed (no active/inactive filtering needed)
  const filteredMilestones = milestones;

  const openAddModal = () => {
    setEditingMilestone(null);
    setModalData({
      companyId: user?.companyId?._id,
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
    setIsModalOpen(true);
  };

  const openEditModal = (milestone) => {
    setEditingMilestone(milestone);
    setModalData({
      // Only these fields are editable in edit mode
      milestoneStatus: milestone.milestoneStatus || "planned",
      progress: milestone.progress || 0,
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
  };

  const handleSave = async () => {
    if (!editingMilestone) {
      // Validation for add modal
      if (!modalData.projectId) {
        toast.error("Project is required");
        return;
      }
      if (!modalData.milestone.trim()) {
        toast.error("Milestone name is required");
        return;
      }
      if (!modalData.locationId) {
        toast.error("Location is required");
        return;
      }
      if (!modalData.subLocationId) {
        toast.error("Sub location is required");
        return;
      }
      if (!modalData.activityId) {
        toast.error("Activity is required");
        return;
      }
      if (!modalData.startDate) {
        toast.error("Start date is required");
        return;
      }
      if (!modalData.targetDate) {
        toast.error("Target date is required");
        return;
      }
      if (!modalData.contractorId) {
        toast.error("Contractor is required");
        return;
      }
    }

    try {
      if (editingMilestone) {
        // Only send editable fields for update
        const payload = {
          milestoneStatus: modalData.milestoneStatus,
          progress: modalData.progress,
        };
        await updateMilestone(editingMilestone._id, payload);
        toast.success("Milestone updated successfully");
      } else {
        // For add, send all required fields
        const payload = {
          ...modalData,
          milestone: modalData.milestone.trim(),
          remark: modalData.remark.trim(),
        };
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

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle project change - fetch related data
  const handleProjectChange = (projectId) => {
    updateModalData("projectId", projectId);
    updateModalData("locationId", "");
    updateModalData("subLocationId", "");
    updateModalData("contractorId", "");

    if (projectId) {
      fetchLocations(projectId);
      fetchContractors(projectId);
    }
  };

  // Handle location change - fetch sub locations
  const handleLocationChange = (locationId) => {
    updateModalData("locationId", locationId);
    updateModalData("subLocationId", "");

    if (locationId) {
      fetchSubLocations(locationId);
    }
  };

  return {
    searchTerm,
    isModalOpen,
    editingMilestone,
    modalData,
    loading,
    searchLoading,
    error,
    filteredMilestones,
    totalCount,
    totalPages,
    currentPage,
    itemsPerPage,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    openAddModal,
    openEditModal,
    closeModal,
    handleSave,
    handleDelete,
    updateModalData,
    handleProjectChange,
    handleLocationChange,
    // Dropdown data
    projects,
    locations,
    subLocations,
    activities,
    contractors,
  };
};

export default useMilestone;
