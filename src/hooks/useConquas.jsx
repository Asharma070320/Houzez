import { useState, useMemo, useEffect } from "react";
import { useConquasContext } from "../contexts/ConquasContext";
import { toast } from "react-hot-toast";

const useConquas = () => {
  const {
    conquasData,
    loading,
    searchLoading,
    error,
    fetchConquasData,
    addConquas,
    updateConquas,
    deleteConquas,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    toggleStatus,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    monthFilter,
    setMonthFilter,
    contractorFilter,
    setContractorFilter,
    contractors,
    contractorsLoading
  } = useConquasContext();

  const [activeTab, setActiveTab] = useState("Active");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConquas, setEditingConquas] = useState(null);
  const [modalData, setModalData] = useState({
    month: "",
    year: new Date().getFullYear(),
    contractorId: "",
    rating: "",
    status: "active",
  });

  // Sync status filter with active tab
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  const conquasScores = useMemo(() => {
    return conquasData || [];
  }, [conquasData]);

  // Remove frontend filtering since it's now handled by the backend
  const filteredConquasScores = conquasScores;

  const activeCount = useMemo(() => {
    return conquasScores.filter((score) => score.status === "active").length;
  }, [conquasScores]);

  const inactiveCount = useMemo(() => {
    return conquasScores.filter((score) => score.status !== "active").length;
  }, [conquasScores]);

  // Format month-year display (e.g., "Aug-25")
  const formatMonthYear = (month, year) => {
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const shortYear = year.toString().slice(-2);
    return `${monthNames[month - 1]}-${shortYear}`;
  };

  const openAddModal = () => {
    setEditingConquas(null);
    setModalData({
      month: "",
      year: new Date().getFullYear(),
      contractorId: "",
      rating: "",
      status: "active",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (conquas) => {
    setEditingConquas(conquas);
    setModalData({
      month: conquas.month,
      year: conquas.year,
      contractorId: conquas.contractorId,
      rating: conquas.rating,
      status: conquas.status || "active",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingConquas(null);
    setModalData({
      month: "",
      year: new Date().getFullYear(),
      contractorId: "",
      rating: "",
      status: "active",
    });
  };

  const handleSave = async () => {
    if (!modalData.month) {
      toast.error("Month is required");
      return;
    }

    if (!modalData.year) {
      toast.error("Year is required");
      return;
    }

    if (!modalData.contractorId) {
      toast.error("Contractor is required");
      return;
    }

    if (!modalData.rating || modalData.rating < 0 || modalData.rating > 100) {
      toast.error("Rating must be between 0 and 100");
      return;
    }

    try {
      const payload = {
        month: parseInt(modalData.month),
        year: parseInt(modalData.year),
        contractorId: modalData.contractorId,
        rating: parseFloat(modalData.rating),
        status: modalData.status,
      };

      if (editingConquas) {
        await updateConquas(editingConquas._id, payload);
        toast.success("CONQUAS score updated successfully");
      } else {
        await addConquas(payload);
        toast.success("CONQUAS score added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteConquas(id);
      toast.success("CONQUAS score deleted successfully");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete CONQUAS score"
      );
    }
  };

  const toggleActive = async (id) => {
    const conquas = conquasScores.find((score) => score._id === id);
    if (!conquas) return;

    try {
      const newStatus = conquas.status === "active" ? "inactive" : "active";
      await toggleStatus(id);
      toast.success(
        `CONQUAS score ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (err) {
      toast.error("Failed to update CONQUAS score status");
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingConquas,
    modalData,
    loading,
    searchLoading,
    error,
    currentPage,
    itemsPerPage,
    monthFilter,
    contractorFilter,

    // Computed values
    filteredConquasScores,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    setMonthFilter,
    setContractorFilter,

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

    // Utility functions
    formatMonthYear,

    contractors,
    contractorsLoading
  };
};

export default useConquas;