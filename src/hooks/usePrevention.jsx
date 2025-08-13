import { useState, useMemo, useEffect } from "react";

// Dummy data
const dummyCategories = [
  { id: "1", name: "Safety" },
  { id: "2", name: "Quality" },
  { id: "3", name: "Maintenance" },
];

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

const dummyPreventions = [
  {
    id: "1",
    title: "Shuttering Dimension Inaccuracy",
    defectId: "1",
    activityId: "1",
    categoryId: "1",
    videoLink: null,
    attachedPdf: null,
    checkLists: 3,
    isActive: true,
    createdAt: "2024-01-15",
  },
];

const usePrevention = () => {
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrevention, setEditingPrevention] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [preventions, setPreventions] = useState(dummyPreventions);
  const [videoPreview, setVideoPreview] = useState({
    open: false,
    url: null,
  });

  const [modalData, setModalData] = useState({
    title: "",
    defectId: "",
    activityId: "",
    categoryId: "",
    videoLink: null,
    videoFile: null,
    attachedPdf: null,
    checkLists: 1,
    isActive: true,
  });

  const categories = dummyCategories;
  const defects = dummyDefects;
  const activities = dummyActivities;

  const enrichedPreventions = useMemo(() => {
    return preventions.map(prevention => ({
      ...prevention,
      defectName: defects.find(d => d.id === prevention.defectId)?.name || "Unknown",
      activityName: activities.find(a => a.id === prevention.activityId)?.name || "Unknown",
      categoryName: categories.find(c => c.id === prevention.categoryId)?.name || "Unknown",
    }));
  }, [preventions]);

  const filteredPreventions = useMemo(() => {
    let filtered = enrichedPreventions;

    if (activeTab === "Active") {
      filtered = filtered.filter(p => p.isActive);
    } else {
      filtered = filtered.filter(p => !p.isActive);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(term) ||
        p.defectName.toLowerCase().includes(term) ||
        p.activityName.toLowerCase().includes(term)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.categoryId === selectedCategory);
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    return filtered.slice(startIndex, endIndex);
  }, [enrichedPreventions, activeTab, searchTerm, selectedCategory, currentPage, itemsPerPage]);

  const totalCount = useMemo(() => {
    let filtered = enrichedPreventions;

    if (activeTab === "Active") {
      filtered = filtered.filter(p => p.isActive);
    } else {
      filtered = filtered.filter(p => !p.isActive);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(term) ||
        p.defectName.toLowerCase().includes(term) ||
        p.activityName.toLowerCase().includes(term)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.categoryId === selectedCategory);
    }

    return filtered.length;
  }, [enrichedPreventions, activeTab, searchTerm, selectedCategory]);

  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const activeCount = enrichedPreventions.filter(p => p.isActive).length;
  const inactiveCount = enrichedPreventions.filter(p => !p.isActive).length;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, selectedCategory, itemsPerPage]);

  const openAddModal = () => {
    setEditingPrevention(null);
    setModalData({
      title: "",
      defectId: "",
      activityId: "",
      categoryId: "",
      videoLink: null,
      videoFile: null,
      attachedPdf: null,
      checkLists: 1,
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prevention) => {
    setEditingPrevention(prevention);
    setModalData({
      title: prevention.title,
      defectId: prevention.defectId,
      activityId: prevention.activityId,
      categoryId: prevention.categoryId,
      videoLink: prevention.videoLink,
      videoFile: null,
      attachedPdf: prevention.attachedPdf,
      checkLists: prevention.checkLists,
      isActive: prevention.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPrevention(null);
    setModalData({
      title: "",
      defectId: "",
      activityId: "",
      categoryId: "",
      videoLink: null,
      videoFile: null,
      attachedPdf: null,
      checkLists: 1,
      isActive: true,
    });
  };

  const handleSave = async () => {
    if (!modalData.title.trim() || !modalData.defectId || !modalData.activityId) {
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (editingPrevention) {
        setPreventions(prev => 
          prev.map(p => 
            p.id === editingPrevention.id 
              ? { 
                  ...p, 
                  ...modalData,
                  videoFile: modalData.videoFile || p.videoFile,
                  updatedAt: new Date().toISOString() 
                }
              : p
          )
        );
      } else {
        const newPrevention = {
          ...modalData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        setPreventions(prev => [...prev, newPrevention]);
      }

      closeModal();
    } catch (err) {
      setError("Failed to save prevention action");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this preventive action?")) {
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setPreventions(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError("Failed to delete prevention action");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setPreventions(prev => 
        prev.map(p => 
          p.id === id 
            ? { ...p, isActive: !p.isActive, updatedAt: new Date().toISOString() }
            : p
        )
      );
    } catch (err) {
      setError("Failed to update prevention status");
    } finally {
      setLoading(false);
    }
  };

  const updateModalData = (field, value) => {
    setModalData(prev => ({ ...prev, [field]: value }));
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
    if (file && file.type.startsWith('video/')) {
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
    URL.revokeObjectURL(videoPreview.url);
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
    editingPrevention,
    modalData,
    selectedCategory,
    loading,
    error,
    currentPage,
    itemsPerPage,
    filteredPreventions,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    categories,
    defects,
    activities,
    videoPreview,
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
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

export default usePrevention;