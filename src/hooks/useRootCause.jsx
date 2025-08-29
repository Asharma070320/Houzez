import { useState, useMemo, useEffect } from "react";
import { useRootCauseContext } from "../contexts/RootCauseContext";
import { toast } from "react-hot-toast";

const useRootCause = () => {
  const {
    rootCauseData,
    activities,

    loading,
    error,
    fetchRootCauseData,
    addRootCause,
    updateRootCause,
    deleteRootCause,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // totalCount,
    toggleStatus,

    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  } = useRootCauseContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRootCause, setEditingRootCause] = useState(null);
  // const [currentPage, setCurrentPage] = useState(1);
  // const [itemsPerPage, setItemsPerPage] = useState(10);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const [modalData, setModalData] = useState({
    title: "",
    activityId: "",
    videoLink: "",
    // checklistId: [],
    status: "active",
    pdfFile: "",
    pdfFileObject: null,
  });

  // Mapped RootCause data
  const rootCauses = useMemo(() => {
    return (rootCauseData || []).map((item) => ({
      _id: item._id,
      title: item.title,
      activityId: item.activityId,
      videoLink: item.videoLink,
      // checklistId: item.checklistId || [],
      status: item.status || "active",
      pdfFile: item.pdfFile,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [rootCauseData]);

  // Filtered RootCause data
  // const filteredRootCauses = useMemo(() => {
  //   return rootCauses.filter((rootCause) => {
  //     const matchesTab =
  //       activeTab === "Active"
  //         ? rootCause.status === "active"
  //         : rootCause.status !== "active";
  //     const matchesSearch = rootCause.title
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [rootCauses, activeTab, searchTerm]);
  const filteredRootCauses = rootCauseData;
  // const totalCount = filteredRootCauses.length;

  // Pagination calculations
  const totalCount = filteredRootCauses.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedRootCauses = filteredRootCauses.slice(startIndex, endIndex);


   useEffect(() => {
      setStatusFilter(activeTab === "Active" ? "active" : "inactive");
    }, [activeTab, setStatusFilter]);



  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  // Calculate active/inactive counts
  const activeCount = rootCauses.filter((rc) => rc.status === "active").length;
  const inactiveCount = rootCauses.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingRootCause(null);
    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      // checklistId: [],
      status: "active",
      pdfFile: "",
      pdfFileObject: null,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (rootCause) => {
    setEditingRootCause(rootCause);
    setModalData({
      title: rootCause.title,
      activityId: rootCause.activityId?._id || "",
      videoLink: rootCause.videoLink || "",
      checklistId: Array.isArray(rootCause.checklistId)
        ? rootCause.checklistId.map((item) => item._id)
        : [],
      status: rootCause.status || "active",
      pdfFile: rootCause.pdfFile || "",
      pdfFileObject: null,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRootCause(null);

    if (modalData.videoLink && modalData.videoLink.startsWith("blob:")) {
      URL.revokeObjectURL(modalData.videoLink);
    }

    setModalData({
      title: "",
      activityId: "",
      videoLink: "",
      // checklistId: [],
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

  // CRUD operations
  // const handleSave = async () => {
  //   if (!modalData.title.trim()) {
  //     toast.error("Title is required");
  //     return;
  //   }

  //   try {
  //     const formData = new FormData();
  //     formData.append("title", modalData?.title);
  //     formData.append("activityId", modalData?.activityId || "");
  //     formData.append("videoLink", modalData?.videoLink || "");
  //     formData.append("status", modalData?.status);

  //     if (Array.isArray(modalData?.checklistId)) {
  //       modalData.checklistId.forEach((id, index) => {
  //         formData.append(`checklistId[${index}]`, id);
  //       });
  //     }

  //     if (modalData?.pdfFileObject) {
  //       formData.append("pdfFile", modalData?.pdfFileObject);
  //     } else if (
  //       modalData?.pdfFile &&
  //       !modalData?.pdfFileObject &&
  //       editingRootCause
  //     ) {
  //       formData.append("pdfFile", modalData?.pdfFile);
  //     }

  //     if (editingRootCause) {
  //       await updateRootCause(editingRootCause._id, formData);
  //       toast.success("Root cause updated successfully");
  //     } else {
  //       await addRootCause(formData);
  //       toast.success("Root cause added successfully");
  //     }
  //     closeModal();
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "Something went wrong");
  //   }
  // };

    // 🔹 Save (Add or Update)
  const handleSave = async () => {
    if (!modalData.title?.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const payload = {
        title: modalData?.title,
        activityId: modalData?.activityId || "",
        videoLink: modalData?.videoLink || "",
        status: modalData?.status,
        // checklistId: Array.isArray(modalData?.checklistId)
        //   ? modalData.checklistId
        //   : [],
        pdfFile: modalData?.pdfFile || "", // Base64 string (from handlePdfUpload)
        // image: modalData?.image || "", 
      };

      if (editingRootCause) {
        await updateRootCause(editingRootCause._id, payload);
        toast.success("Root cause updated successfully");
      } else {
        await addRootCause(payload);
        toast.success("Root cause added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    // if (window.confirm("Are you sure you want to delete this root cause?")) {
      try {
        await deleteRootCause(id);
        toast.success("Root cause deleted successfully");
      } catch (err) {
        toast.error(
          err.response?.data?.message || "Failed to delete root cause"
        );
      }
    // }
  };

  const toggleActive = async (id) => {
    const rootCause = rootCauses.find((rc) => rc._id === id);
    if (!rootCause) return;

    try {
      const newStatus = rootCause.status === "active" ? "inactive" : "active";
      await toggleStatus(id);
      toast.success(
        `Root cause ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (err) {
      toast.error("Failed to update root cause status");
    }
  };

  const updateModalData = (field, value) => {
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

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingRootCause,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    showVideoModal,
    videoPreviewUrl,
    activities,

    uploadingPdf,

    // Computed values
    filteredRootCauses,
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

    searchTerm,
    searchLoading,
    setSearchTerm
  };
};

export default useRootCause;
