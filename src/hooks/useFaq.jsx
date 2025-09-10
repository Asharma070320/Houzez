import { useState, useMemo, useEffect } from "react";
import { useFaqContext } from "../contexts/FaqContext";
import { toast } from "react-hot-toast";

const useFaq = () => {
  const {
    faqData,
    loading,
    searchLoading,
    error,
    fetchFaqData,
    addFaq,
    updateFaq,
    deleteFaq,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
  } = useFaqContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [modalData, setModalData] = useState({
    question: "",
    answer: "",
  });

  const faqs = useMemo(() => {
    return faqData || [];
  }, [faqData]);

  // Remove frontend filtering since it's now handled by the backend
  const filteredFaqs = faqs;

  const openAddModal = () => {
    setEditingFaq(null);
    setModalData({
      question: "",
      answer: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (faq) => {
    setEditingFaq(faq);
    setModalData({
      question: faq.question,
      answer: faq.answer,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFaq(null);
    setModalData({
      question: "",
      answer: "",
    });
  };

  const handleSave = async () => {
    if (!modalData.question.trim()) {
      toast.error("Question is required");
      return;
    }

    if (!modalData.answer.trim()) {
      toast.error("Answer is required");
      return;
    }

    try {
      const payload = {
        question: modalData.question.trim(),
        answer: modalData.answer.trim(),
      };

      if (editingFaq) {
        await updateFaq(editingFaq._id, payload);
        toast.success("FAQ updated successfully");
      } else {
        await addFaq(payload);
        toast.success("FAQ added successfully");
      }

      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFaq(id);
      toast.success("FAQ deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete FAQ");
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  return {
    searchTerm,
    isModalOpen,
    editingFaq,
    modalData,
    loading,
    searchLoading,
    error,
    filteredFaqs,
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
  };
};

export default useFaq;
