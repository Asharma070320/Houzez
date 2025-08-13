import { useState, useMemo, useEffect } from "react";

// Dummy data
const dummyDefects = [
  { id: "1", name: "Dimension Variation" },
  { id: "2", name: "Surface Defect" },
  { id: "3", name: "Material Defect" },
];

const dummyActivities = [
  { id: "1", name: "Shuttering" },
  { id: "2", name: "Inspection" },
  { id: "3", name: "Testing" },
];

const dummyRootCauses = [
  {
    id: "1",
    title: "Inadequate Material Quality Control",
    defectId: "3",
    activityId: "2",
    videoLink: null,
    attachedPdf: null,
    action: "Implement stricter material testing protocols",
    isActive: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Poor Dimension Measurement Technique",
    defectId: "1",
    activityId: "1",
    videoLink: null,
    attachedPdf: null,
    action: "Train workers on proper measurement procedures",
    isActive: true,
    createdAt: "2024-01-20",
  },
];

const useRootCause = () => {
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRootCause, setEditingRootCause] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [rootCauses, setRootCauses] = useState(dummyRootCauses);
  const [videoPreview, setVideoPreview] = useState({
    open: false,
    url: null,
  });

  const [modalData, setModalData] = useState({
    title: "",
    defectId: "",
    activityId: "",
    videoLink: null,
    videoFile: null,
    attachedPdf: null,
    action: "",
    isActive: true,
  });

  const defects = dummyDefects;
  const activities = dummyActivities;

  const enrichedRootCauses = useMemo(() => {
    return rootCauses.map((rootCause) => ({
      ...rootCause,
      defectName:
        defects.find((d) => d.id === rootCause.defectId)?.name || "Unknown",
      activityName:
        activities.find((a) => a.id === rootCause.activityId)?.name ||
        "Unknown",
    }));
  }, [rootCauses]);

  const filteredRootCauses = useMemo(() => {
    let filtered = enrichedRootCauses;

    if (activeTab === "Active") {
      filtered = filtered.filter((rc) => rc.isActive);
    } else {
      filtered = filtered.filter((rc) => !rc.isActive);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (rc) =>
          rc.title.toLowerCase().includes(term) ||
          rc.defectName.toLowerCase().includes(term) ||
          rc.activityName.toLowerCase().includes(term) ||
          rc.action.toLowerCase().includes(term)
      );
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    return filtered.slice(startIndex, endIndex);
  }, [enrichedRootCauses, activeTab, searchTerm, currentPage, itemsPerPage]);

  const totalCount = useMemo(() => {
    let filtered = enrichedRootCauses;

    if (activeTab === "Active") {
      filtered = filtered.filter((rc) => rc.isActive);
    } else {
      filtered = filtered.filter((rc) => !rc.isActive);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (rc) =>
          rc.title.toLowerCase().includes(term) ||
          rc.defectName.toLowerCase().includes(term) ||
          rc.activityName.toLowerCase().includes(term) ||
          rc.action.toLowerCase().includes(term)
      );
    }

    return filtered.length;
  }, [enrichedRootCauses, activeTab, searchTerm]);

  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const activeCount = enrichedRootCauses.filter((rc) => rc.isActive).length;
  const inactiveCount = enrichedRootCauses.filter((rc) => !rc.isActive).length;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, itemsPerPage]);

  const openAddModal = () => {
    setEditingRootCause(null);
    setModalData({
      title: "",
      defectId: "",
      activityId: "",
      videoLink: null,
      videoFile: null,
      attachedPdf: null,
      action: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (rootCause) => {
    setEditingRootCause(rootCause);
    setModalData({
      title: rootCause.title,
      defectId: rootCause.defectId,
      activityId: rootCause.activityId,
      videoLink: rootCause.videoLink,
      videoFile: null,
      attachedPdf: rootCause.attachedPdf,
      action: rootCause.action,
      isActive: rootCause.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRootCause(null);
    setModalData({
      title: "",
      defectId: "",
      activityId: "",
      videoLink: null,
      videoFile: null,
      attachedPdf: null,
      action: "",
      isActive: true,
    });
  };

  const handleSave = async () => {
    if (
      !modalData.title.trim() ||
      !modalData.defectId ||
      !modalData.activityId ||
      !modalData.action.trim()
    ) {
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (editingRootCause) {
        setRootCauses((prev) =>
          prev.map((rc) =>
            rc.id === editingRootCause.id
              ? {
                  ...rc,
                  ...modalData,
                  videoFile: modalData.videoFile || rc.videoFile,
                  updatedAt: new Date().toISOString(),
                }
              : rc
          )
        );
      } else {
        const newRootCause = {
          ...modalData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        setRootCauses((prev) => [...prev, newRootCause]);
      }

      closeModal();
    } catch (err) {
      setError("Failed to save root cause");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this root cause?")) {
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setRootCauses((prev) => prev.filter((rc) => rc.id !== id));
    } catch (err) {
      setError("Failed to delete root cause");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setRootCauses((prev) =>
        prev.map((rc) =>
          rc.id === id
            ? {
                ...rc,
                isActive: !rc.isActive,
                updatedAt: new Date().toISOString(),
              }
            : rc
        )
      );
    } catch (err) {
      setError("Failed to update root cause status");
    } finally {
      setLoading(false);
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePdfUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf") {
      const fakeUrl = URL.createObjectURL(file);
      updateModalData("attachedPdf", fakeUrl);
    }
  };

  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("video/")) {
      const videoUrl = URL.createObjectURL(file);
      updateModalData("videoFile", file);
      updateModalData("videoLink", videoUrl);
    }
  };

  const openVideoPreview = (url) => {
    setVideoPreview({ open: true, url });
  };

  const closeVideoPreview = () => {
    setVideoPreview({ open: false, url: null });
    if (videoPreview.url) {
      URL.revokeObjectURL(videoPreview.url);
    }
  };

  useEffect(() => {
    return () => {
      if (videoPreview.url) {
        URL.revokeObjectURL(videoPreview.url);
      }
    };
  }, [videoPreview.url]);

  return {
    activeTab,
    searchTerm,
    isModalOpen,
    editingRootCause,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    filteredRootCauses,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    defects,
    activities,
    videoPreview,
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    openAddModal,
    openEditModal,
    closeModal,
    handleSave,
    handleDelete,
    toggleActive,
    updateModalData,
    handlePdfUpload,
    handleVideoUpload,
    openVideoPreview,
    closeVideoPreview,
  };
};

export default useRootCause;
