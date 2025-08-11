import { useState, useMemo, useEffect } from "react";
import { GetCtx } from "../contexts/CategoryContext";

const useSubCategories = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addSubCategory,
    updateSubCategory,
    deleteSubCategory,
    fetchSubCategories,
  } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [modalData, setModalData] = useState({
    categoryId: "",
    name: "",
    color: "#6B7280",
    description: "",
    image: "/api/placeholder/40/40",
    isActive: true,
  });

  // Fetch subcategories on component mount
  useEffect(() => {
    fetchSubCategories();
  }, []);

  // Extract categories for dropdown (main categories)
  const categories = useMemo(() => {
    return (data?.categories || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [data?.categories]);

  // Mapped SubCategories (UI shape)
  const subCategories = useMemo(() => {
    return (data?.subCategories || []).map((item) => ({
      id: item._id || item.id,
      categoryId: item.categoryId,
      categoryName: item.categoryName || item.category?.name || "Unknown",
      image:
        item.image ||
        "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
      name: item.name,
      totalChecklist: item.totalChecklist || 1,
      color: item.color || "#6B7280",
      description: item.description || "",
      isActive: item.status === "active" || item.isActive || true,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data?.subCategories]);

  // Filtering
  const filteredSubCategories = useMemo(() => {
    return subCategories.filter((subCategory) => {
      const matchesTab =
        activeTab === "Active" ? subCategory.isActive : !subCategory.isActive;
      const matchesSearch = subCategory.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory
        ? subCategory.categoryId === selectedCategory
        : true;
      return matchesTab && matchesSearch && matchesCategory;
    });
  }, [subCategories, activeTab, searchTerm, selectedCategory]);

  // Pagination calculations
  const totalCount = filteredSubCategories.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedSubCategories = filteredSubCategories.slice(
    startIndex,
    endIndex
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, selectedCategory, itemsPerPage]);

  // Modal operations
  const openAddModal = () => {
    setEditingSubCategory(null);
    setImageFile(null);
    setModalData({
      categoryId: selectedCategory || "",
      name: "",
      color: "#6B7280",
      description: "",
      image: "/api/placeholder/40/40",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (subCategory) => {
    setEditingSubCategory(subCategory);
    setImageFile(null);
    setModalData({
      categoryId: subCategory.categoryId,
      name: subCategory.name,
      color: subCategory.color,
      description: subCategory.description,
      image: subCategory.image,
      isActive: subCategory.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSubCategory(null);
    setImageFile(null);
  };

  // CRUD
  const handleSave = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!modalData.categoryId) {
        alert("Please select a category");
        return;
      }

      const subCategoryData = {
        categoryId: modalData.categoryId,
        name: modalData.name,
        description: modalData.description,
        color: modalData.color,
        status: modalData.isActive ? "active" : "inactive",
        typeName: "subcategory",
        image: imageFile || modalData.image,
      };

      const res = editingSubCategory
        ? await updateSubCategory(editingSubCategory.id, subCategoryData)
        : await addSubCategory(subCategoryData);

      if (res.success) {
        closeModal();
        // Refresh subcategories
        await fetchSubCategories();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this sub category?")) {
      try {
        setLoading(true);
        await deleteSubCategory(id);
        // Refresh subcategories
        await fetchSubCategories();
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleActive = async (id) => {
    const subCategory = subCategories.find((cat) => cat.id === id);
    if (!subCategory) return;

    try {
      setLoading(true);
      await updateSubCategory(id, {
        ...subCategory,
        isActive: !subCategory.isActive,
        status: !subCategory.isActive ? "active" : "inactive",
        image:
          subCategory.image instanceof File ? subCategory.image : undefined,
      });
      // Refresh subcategories
      await fetchSubCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];

    if (!validTypes.includes(file.type)) {
      alert("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB");
      return;
    }

    setImageFile(file);
    setModalData((prev) => ({ ...prev, image: URL.createObjectURL(file) }));
  };

  return {
    // State
    activeTab,
    searchTerm,
    selectedCategory,
    isModalOpen,
    editingSubCategory,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredSubCategories,
    totalCount,
    totalPages,
    paginatedSubCategories,
    categories,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData: (field, value) =>
      setModalData((prev) => ({ ...prev, [field]: value })),
    handleImageUpload,
  };
};

export default useSubCategories;
