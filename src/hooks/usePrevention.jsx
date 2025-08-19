import { useState, useMemo, useEffect } from "react";
import { usePreventionContext } from "../contexts/PreventionContext";
import { useChecklistContext } from "../contexts/ChecklistContext";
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
    totalCount,
  } = usePreventionContext();

  const { checklists } = useChecklistContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrevention, setEditingPrevention] = useState(null);
  // const [currentPage, setCurrentPage] = useState(1);
  // const [itemsPerPage, setItemsPerPage] = useState(10);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const [modalData, setModalData] = useState({
    title: "",
    activityId: "",
    videoLink: "",
    checklistId: [],
    status: "active",
    pdfFile: "", // This stores the filename/URL as string
    pdfFileObject: null, // This stores the actual file object for upload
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
        activeTab === "Active"
          ? prevention.status === "active"
          : prevention.status !== "active";
      const matchesSearch = prevention.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [preventions, activeTab, searchTerm]);

  // Pagination calculations
  // const totalCount = filteredPreventions.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedPreventions = filteredPreventions.slice(startIndex, endIndex);

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  // Calculate active/inactive counts
  const activeCount = preventions.filter(
    (prev) => prev.status === "active"
  ).length;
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
      pdfFileObject: null,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prevention) => {
    console.log(prevention, "prev");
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
      pdfFileObject: null, // Reset file object when editing
    });

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPrevention(null);

    // Clean up blob URLs if they exist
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

      // Store the actual file object for upload
      updateModalData("pdfFileObject", file);
      // Store filename for display purposes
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

  // CRUD operations
  const handleSave = async () => {
    if (!modalData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", modalData?.title);
      formData.append("activityId", modalData?.activityId || "");
      formData.append("videoLink", modalData?.videoLink || "");
      formData.append("status", modalData?.status);

      // Append checklist array
      if (Array.isArray(modalData?.checklistId)) {
        modalData.checklistId.forEach((id, index) => {
          formData.append(`checklistId[${index}]`, id);
        });
      }

      // Append the actual file object if it exists (for new uploads)
      if (modalData?.pdfFileObject) {
        formData.append("pdfFile", modalData?.pdfFileObject);
      } else if (
        modalData?.pdfFile &&
        !modalData?.pdfFileObject &&
        editingPrevention
      ) {
        // If editing and no new file selected, send the existing pdfFile string
        formData.append("pdfFile", modalData?.pdfFile);
      }

      if (editingPrevention) {
        await updatePrevention(editingPrevention._id, formData);
        toast.success("Prevention updated successfully");
      } else {
        await addPrevention(formData);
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
        toast.error(
          err.response?.data?.message || "Failed to delete prevention"
        );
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
    console.log(value, "]]]");
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Clean up blob URLs when component unmounts
  useEffect(() => {
    return () => {
      if (modalData.videoLink && modalData.videoLink.startsWith("blob:")) {
        URL.revokeObjectURL(modalData.videoLink);
      }
    };
  }, [modalData.videoLink]);

  console.log({ modalData });

  return {
    // State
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

    // Computed values
    filteredPreventions,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    currentPage,
    itemsPerPage,
    totalPages,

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
