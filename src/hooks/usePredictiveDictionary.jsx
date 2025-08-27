import { useState, useMemo, useEffect } from "react";
import { usePredictiveDictionaryContext } from "../contexts/PredictiveDictionaryContext";
import { toast } from "react-hot-toast";

const usePredictiveDictionary = () => {
  const {
    predictiveDictionaryData,
    loading,
    error,
    fetchPredictiveDictionaryData,
    addPredictiveDictionary,
    updatePredictiveDictionary,
    deletePredictiveDictionary,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    toggleStatus,
  } = usePredictiveDictionaryContext();

  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDictionary, setEditingDictionary] = useState(null);

  const [modalData, setModalData] = useState({
    shortCode: "",
    description: "",
    status: "active",
  });

  const dictionaries = useMemo(() => {
    return (predictiveDictionaryData || []).map((item) => ({
      _id: item._id,
      shortCode: item.shortCode,
      description: item.description,
      status: item.status || "active",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [predictiveDictionaryData]);

  const filteredDictionaries = useMemo(() => {
    return dictionaries.filter((dictionary) => {
      const matchesTab =
        activeTab === "Active"
          ? dictionary.status === "active"
          : dictionary.status !== "active";
      const matchesSearch =
        dictionary.shortCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dictionary.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [dictionaries, activeTab, searchTerm]);

  const activeCount = dictionaries.filter(
    (dict) => dict.status === "active"
  ).length;
  const inactiveCount = dictionaries.length - activeCount;

  const openAddModal = () => {
    setEditingDictionary(null);
    setModalData({
      shortCode: "",
      description: "",
      status: "active",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (dictionary) => {
    setEditingDictionary(dictionary);
    setModalData({
      shortCode: dictionary.shortCode,
      description: dictionary.description,
      status: dictionary.status || "active",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDictionary(null);
    setModalData({
      shortCode: "",
      description: "",
      status: "active",
    });
  };

  const handleSave = async () => {
    if (!modalData.shortCode.trim()) {
      toast.error("Short code is required");
      return;
    }

    if (!modalData.description.trim()) {
      toast.error("Description is required");
      return;
    }

    try {
      const payload = {
        shortCode: modalData.shortCode.trim(),
        description: modalData.description.trim(),
        status: modalData.status,
      };

      if (editingDictionary) {
        await updatePredictiveDictionary(editingDictionary._id, payload);
        toast.success("Predictive dictionary updated successfully");
      } else {
        await addPredictiveDictionary(payload);
        toast.success("Predictive dictionary added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePredictiveDictionary(id);
      toast.success("Predictive dictionary deleted successfully");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete predictive dictionary"
      );
    }
  };

  const toggleActive = async (id) => {
    const dictionary = dictionaries.find((dict) => dict._id === id);
    if (!dictionary) return;

    try {
      const newStatus = dictionary.status === "active" ? "inactive" : "active";
      await toggleStatus(id);
      toast.success(
        `Predictive dictionary ${newStatus === "active" ? "activated" : "deactivated"}`
      );
    } catch (err) {
      toast.error("Failed to update predictive dictionary status");
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  return {
    activeTab,
    searchTerm,
    isModalOpen,
    editingDictionary,
    modalData,
    loading,
    error,
    filteredDictionaries,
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
    handleSave,
    handleDelete,
    toggleActive,
    updateModalData,
  };
};

export default usePredictiveDictionary;