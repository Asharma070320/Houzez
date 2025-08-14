import { useState, useMemo, useEffect } from "react";
import { usePreventionContext } from "../contexts/PreventionContext";
import { toast } from "react-hot-toast";

const usePrevention = () => {
  const {
    preventionData,
    activities,
    loading,
    error,
    fetchPreventionData,
    addPrevention,
    updatePrevention,
    deletePrevention,
  } = usePreventionContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrevention, setEditingPrevention] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);

  const [modalData, setModalData] = useState({
    title: "",
    activityId: "",
    videoLink: "",
    checklistId: [],
    status: "active",
    pdfFile: "",
  });

  // Mapped Prevention data
  const preventions = useMemo(() => {
    return (preventionData || []).map((item) => ({
      _id: item._id,
      title: item.title,
      activityId: item.activityId,
      videoLink: item.videoLink,
      checklistId: item.checklistId || [],
      status: item.status || "active",
      pdfFile: item.pdfFile,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [preventionData]);

  // Filtered Prevention data
  const filteredPreventions = useMemo(() => {
    return preventions.filter((prevention) => {
      const matchesTab =
        activeTab === "Active" ? prevention.status === "active" : prevention.status !== "active";
      const matchesSearch = prevention.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [preventions, activeTab, searchTerm]);

  // Pagination calculations
  const totalCount = filteredPreventions.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPreventions = filteredPreventions.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, itemsPerPage]);

  // Calculate active/inactive counts
  const activeCount = preventions.filter((prev) => prev.status === "active").length;
  const inactiveCount = preventions.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingPrevention(null);
    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      checklistId: [],
      status: "active",
      pdfFile: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prevention) => {
    setEditingPrevention(prevention);
    setModalData({
      title: prevention.title,
      activityId: prevention.activityId || "",
      videoLink: prevention.videoLink || "",
      checklistId: prevention.checklistId || [],
      status: prevention.status || "active",
      pdfFile: prevention.pdfFile || "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPrevention(null);
    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      checklistId: [],
      status: "active",
      pdfFile: "",
    });
  };

  const openVideoPreview = (url) => {
    setVideoPreviewUrl(url);
    setShowVideoModal(true);
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setVideoPreviewUrl("");
  };

  const handlePdfUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      updateModalData("pdfFile", file.name);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateModalData("videoLink", url);
    }
  };

  // CRUD operations
  const handleSave = async () => {
    if (!modalData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const data = {
        title: modalData.title,
        activityId: modalData.activityId || null,
        videoLink: modalData.videoLink || "",
        checklistId: Array.isArray(modalData.checklistId) 
          ? modalData.checklistId 
          : modalData.checklistId.split(',').map(item => item.trim()).filter(item => item),
        status: modalData.status,
        pdfFile: modalData.pdfFile || "",
      };

      if (editingPrevention) {
        await updatePrevention(editingPrevention._id, data);
        toast.success("Prevention updated successfully");
      } else {
        await addPrevention(data);
        toast.success("Prevention added successfully");
      }
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this prevention?")) {
      try {
        await deletePrevention(id);
        toast.success("Prevention deleted successfully");
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to delete prevention");
      }
    }
  };

  const toggleActive = async (id) => {
    const prevention = preventions.find((prev) => prev._id === id);
    if (!prevention) return;

    try {
      const newStatus = prevention.status === "active" ? "inactive" : "active";
      await updatePrevention(id, { ...prevention, status: newStatus });
      toast.success(
        `Prevention ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (err) {
      toast.error("Failed to update prevention status");
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  console.log(modalData);
  

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingPrevention,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    showVideoModal,
    videoPreviewUrl,
    activities,

    // Computed values
    filteredPreventions: paginatedPreventions,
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
    closeVideoModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,
    handlePdfUpload,
    handleVideoUpload,
    openVideoPreview,
  };
};

export default usePrevention;