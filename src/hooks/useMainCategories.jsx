import { useState, useMemo, useEffect } from "react";
import { GetCtx } from "../contexts/CategoryContext";
import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed

const useMainCategories = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addCategory,
    updateCategory,
    deleteCategory,
    currentPage, 
    fetchCategories,
    totalPages,
    
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    toggleStatus,
  } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Pagination state
  // const [currentPage, setCurrentPage] = useState(1);
  // const [itemsPerPage, setItemsPerPage] = useState(10);

  const [modalData, setModalData] = useState({
    name: "",
    color: "#6B7280",
    description: "",
    image: "/api/placeholder/40/40",
    isActive: true,
  });

  // Mapped Categories (UI shape) with proper status handling
  const categories = useMemo(() => {
    const categoriesArray = data?.categories || data || [];
    return categoriesArray.map((item) => ({
      id: item._id || item.id,
      image:
        item.image ||
        "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
      name: item.name,
      totalSubCategory: item.totalSubCategory || 0,
      totalItems: item.totalItems || 0,
      color: item.color || "#6B7280",
      description: item.description || "",
      // Proper status mapping - handle both status field and isActive boolean
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data]);

  // Enhanced filtering with proper status handling
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesTab =
        activeTab === "Active" ? category.isActive : !category.isActive;
      const matchesSearch = category.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [categories, activeTab, searchTerm]);

  // ---------Pagination calculations -------------
  const totalCount = filteredCategories.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCategories = filteredCategories.slice(startIndex, endIndex);

  // console.log({totalCount,totalPages,startIndex,endIndex});
  

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  // Calculate active/inactive counts
  const activeCount = categories.filter((cat) => cat.isActive).length;
  const inactiveCount = categories.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingCategory(null);
    setImageFile(null);
    setModalData({
      name: "",
      color: "#6B7280",
      description: "",
      image: "/api/placeholder/40/40",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setImageFile(null);
    setModalData({
      name: category.name,
      totalSubCategory: category.totalSubCategory,
      totalItems: category.totalItems,
      color: category.color,
      description: category.description,
      image: category.image,
      isActive: category.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setImageFile(null);
    setModalData({
      name: "",
      color: "#6B7280",
      description: "",
      image: "/api/placeholder/40/40",
      isActive: true,
    });
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const categoryData = {
        name: modalData.name.trim(),
        description: modalData.description.trim(),
        color: modalData.color,
        isActive: modalData.isActive,
        status: modalData.isActive ? "active" : "inactive",
        image: imageFile || modalData.image,
      };

      const result = editingCategory
        ? await updateCategory(editingCategory.id, categoryData)
        : await addCategory(categoryData);

      if (result.success) {
        closeModal();
        toast.success(
          editingCategory
            ? "Category updated successfully"
            : "Category added successfully"
        );
        // Refresh data
        if (fetchCategories) {
          await fetchCategories();
        }
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving category:", err);
      toast.error("Failed to save category");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const category = categories.find((cat) => cat.id === id);
    if (!category) {
      toast.error("Category not found");
      return;
    }

    if (window.confirm(`Are you sure you want to delete "${category.name}"?`)) {
      try {
        setLoading(true);
        const result = await deleteCategory(id);

        if (result.success) {
          toast.success("Category deleted successfully");
          // Refresh data
          if (fetchCategories) {
            await fetchCategories();
          }
          // Adjust pagination if needed
          const newTotalCount = categories.length - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete category");
        }
      } catch (err) {
        console.error("Error deleting category:", err);
        toast.error("Failed to delete category");
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleActive = async (id) => {
    const category = categories.find((cat) => cat.id === id);
    if (!category) {
      toast.error("Category not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !category.isActive;
      const updatedData = {
        ...category,
        isActive: newStatus,
        status: newStatus ? "active" : "inactive",
      };

      const result = await toggleStatus(id);

      if (result.success) {
        toast.success(
          `Category ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh data
        if (fetchCategories) {
          await fetchCategories();
        }
      } else {
        toast.error(result.error || "Failed to update category status");
      }
    } catch (err) {
      console.error("Error toggling category status:", err);
      toast.error("Failed to update category status");
    } finally {
      setLoading(false);
    }
  };

  // Image upload with enhanced validation
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, WebP)");
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      return;
    }

    setImageFile(file);
    const imageUrl = URL.createObjectURL(file);
    setModalData((prev) => ({ ...prev, image: imageUrl }));
    toast.success("Image uploaded successfully");
  };

  // Enhanced modal data update with validation
  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Pagination helpers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () =>
    setCurrentPage(Math.min(totalPages, currentPage + 1));

  // Search and filter helpers
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingCategory,
    modalData,
    loading,
    error,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // Computed values
    filteredCategories,
    totalCount,

    activeCount,
    inactiveCount,
    allCategories: categories,

    // State setters
    setActiveTab,
    setSearchTerm,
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
    updateModalData,
    handleImageUpload,

    // Pagination helpers
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,

    // Utility functions
    clearSearch,
    resetFilters,
    fetchCategories,
  };
};

export default useMainCategories;
