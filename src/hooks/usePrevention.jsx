import { useState, useMemo, useEffect } from "react";
import { usePreventionContext } from "../contexts/PreventionContext";
// import { useChecklistContext } from "../contexts/ChecklistContext";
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
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    checklists,
    // totalCount,
    toggleStatus,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  } = usePreventionContext();

  // const { checklists } = useChecklistContext();

  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrevention, setEditingPrevention] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const [modalData, setModalData] = useState({
    title: "",
    activityId: "",
    videoLink: "",
    checklistId: [],
    status: "active",
    pdfFile: "", // URL or filename
    pdfFileObject: null, // Only used if you go back to FormData
  });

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

  // const filteredPreventions = useMemo(() => {
  //   return preventions.filter((prevention) => {
  //     const matchesTab =
  //       activeTab === "Active"
  //         ? prevention.status === "active"
  //         : prevention.status !== "active";
  //     const matchesSearch = prevention.title
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [preventions, activeTab, searchTerm]);

  const   filteredPreventions = preventions;
  const totalCount = filteredPreventions.length

  const activeCount = preventions.filter(
    (prev) => prev.status === "active"
  ).length;
  const inactiveCount = preventions.length - activeCount;

  //
  useEffect(() => {
      setStatusFilter(activeTab === "Active" ? "active" : "inactive");
    }, [activeTab, setStatusFilter]);

  const openAddModal = () => {
    setEditingPrevention(null);
    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      checklistId: [],
      status: "active",
      pdfFile: "",
      pdfFileObject: null,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prevention) => {
    setEditingPrevention(prevention);
    setModalData({
      title: prevention.title,
      activityId: prevention.activityId?._id || "",
      videoLink: prevention.videoLink || "",
      checklistId: Array.isArray(prevention.checklistId)
        ? prevention.checklistId.map((item) => item._id)
        : [],
      status: prevention.status || "active",
      pdfFile: prevention.pdfFile || "",
      pdfFileObject: null,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPrevention(null);
    if (modalData.videoLink && modalData.videoLink.startsWith("blob:")) {
      URL.revokeObjectURL(modalData.videoLink);
    }
    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      checklistId: [],
      status: "active",
      pdfFile: "",
      pdfFileObject: null,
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

  const handlePdfUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }

    try {
      setUploadingPdf(true);

      // In raw JSON flow, we only store the filename or fake URL
      updateModalData("pdfFileObject", file);
      updateModalData("pdfFile", file.name);

      toast.success("PDF uploaded successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload PDF");
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateModalData("videoLink", url);
    }
  };

  // ✅ UPDATED handleSave to use RAW JSON instead of FormData
  const handleSave = async () => {
    if (!modalData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const payload = {
        title: modalData?.title,
        activityId: modalData?.activityId || "",
        videoLink: modalData?.videoLink || "",
        status: modalData?.status,
        checklistId: modalData?.checklistId || [],
        pdfFile: modalData?.pdfFile || "", // Assuming string URL or filename
      };

      if (editingPrevention) {
        await updatePrevention(editingPrevention._id, payload);
        toast.success("Prevention updated successfully");
      } else {
        await addPrevention(payload);
        toast.success("Prevention added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    // if (window.confirm("Are you sure you want to delete this prevention?")) {
      try {
        await deletePrevention(id);
        toast.success("Prevention deleted successfully");
      } catch (err) {
        toast.error(
          err.response?.data?.message || "Failed to delete prevention"
        );
      }
    // }
  };

  const toggleActive = async (id) => {
    const prevention = preventions.find((prev) => prev._id === id);
    if (!prevention) return;

    try {
      const newStatus = prevention.status === "active" ? "inactive" : "active";
      await toggleStatus(id);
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

  useEffect(() => {
    return () => {
      if (modalData.videoLink && modalData.videoLink.startsWith("blob:")) {
        URL.revokeObjectURL(modalData.videoLink);
      }
    };
  }, [modalData.videoLink]);

  return {
    activeTab,
    searchTerm,
    isModalOpen,
    editingPrevention,
    modalData,
    loading,
    error,
    showVideoModal,
    videoPreviewUrl,
    activities,
    checklists,
    uploadingPdf,
    filteredPreventions,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    currentPage,
    itemsPerPage,
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    openAddModal,
    openEditModal,
    closeModal,
    closeVideoModal,
    handleSave,
    handleDelete,
    toggleActive,
    updateModalData,
    handlePdfUpload,
    handleVideoUpload,
    openVideoPreview,
    searchTerm,
    searchLoading,
    setSearchTerm
  };
};

export default usePrevention;
