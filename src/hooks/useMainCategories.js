import { useState, useEffect } from "react";
import { GetCtx } from "../contexts/CategoryContext";

const useMainCategories = () => {
  const ctx = GetCtx();

  // Use context data instead of dummy data
  const [categories, setCategories] = useState([]);

  // Update categories when context data changes
  useEffect(() => {
    if (ctx && ctx.data && Array.isArray(ctx.data)) {
      // Map context data to expected format
      const mappedCategories = ctx.data.map((item) => ({
        id: item._id || item.id,
        image:
          item.image ||
          "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
        name: item.name,
        totalSubCategory: item.totalSubCategory || 0,
        totalItems: item.totalItems || 0,
        color: item.color || "#6B7280",
        description: item.description || "",
        isActive: item.status === "active" || item.isActive || true,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        __v: item.__v,
      }));
      setCategories(mappedCategories);
    }
  }, [ctx]);

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [modalData, setModalData] = useState({
    name: "",
    totalSubCategory: 0,
    totalItems: 0,
    color: "#6B7280",
    description: "",
    image: "/api/placeholder/40/40",
    parentCategory: "",
    isActive: true,
  });

  // Computed values
  const filteredCategories = categories.filter((category) => {
    const matchesTab =
      activeTab === "Active" ? category.isActive : !category.isActive;
    const matchesSearch = category.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeCount = categories.filter((cat) => cat.isActive).length;
  const totalCount = categories.length;

  // Modal operations
  const openAddModal = () => {
    setEditingCategory(null);
    setModalData({
      name: "",
      totalSubCategory: 0,
      totalItems: 0,
      color: "#6B7280",
      description: "",
      image: "/api/placeholder/40/40",
      parentCategory: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setModalData({
      name: category.name,
      totalSubCategory: category.totalSubCategory,
      totalItems: category.totalItems,
      color: category.color,
      description: category.description,
      image: category.image,
      parentCategory: category.parentCategory || "",
      isActive: category.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  // CRUD operations
  const handleSave = () => {
    if (editingCategory) {
      // Update existing category
      setCategories(
        categories.map((cat) =>
          cat.id === editingCategory.id ? { ...cat, ...modalData } : cat
        )
      );
    } else {
      // Add new category
      const newCategory = {
        id: Date.now(),
        ...modalData,
        isActive: true,
      };
      setCategories([...categories, newCategory]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  const toggleActive = (id) => {
    setCategories(
      categories.map((cat) =>
        cat.id === id ? { ...cat, isActive: !cat.isActive } : cat
      )
    );
  };

  // Modal data handlers
  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  const handleModalDataChange = (updates) => {
    setModalData((prev) => ({ ...prev, ...updates }));
  };

  // Image upload handler
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      if (!validTypes.includes(file.type)) {
        alert("Please select a valid image file (JPEG, PNG, GIF, WebP)");
        return;
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert("Please select an image smaller than 5MB");
        return;
      }

      // Create URL for preview
      const imageUrl = URL.createObjectURL(file);
      setModalData((prev) => ({ ...prev, image: imageUrl }));
    }
  };

  return {
    // State
    categories,
    activeTab,
    searchTerm,
    isModalOpen,
    editingCategory,
    modalData,

    // Computed values
    filteredCategories,
    activeCount,
    totalCount,

    // State setters
    setActiveTab,
    setSearchTerm,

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
    handleModalDataChange,
    handleImageUpload,
    setModalData,
  };
};

export default useMainCategories;
