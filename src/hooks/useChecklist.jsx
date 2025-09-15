import { useState, useMemo, useEffect } from "react";
import { useChecklistContext } from "../contexts/ChecklistContext";
import { toast } from "react-hot-toast";
import { authApi } from "../api/axiosConfig";

const useChecklists = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addChecklist,
    updateChecklist,
    deleteChecklist,
    getChecklist,
    fetchChecklists,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    toggleStatus,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,
  } = useChecklistContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState(null);

  // Centralized category/subcategory state
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [modalData, setModalData] = useState({
    name: "",
    category: "",
    subcategory: "",
    sections: [],
  });

  // Centralized category fetching
  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const response = await authApi.get("/common/category");
      console.log({ response });
      setCategories(response.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      toast.error("Failed to load categories");
      setCategories([]);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Centralized subcategory fetching
  const fetchSubCategories = async (categoryId) => {
    if (!categoryId) {
      setSubCategories([]);
      return;
    }

    try {
      setLoadingCategories(true);
      const response = await authApi.get(`/common/subCategory/${categoryId}`);
      setSubCategories(response.data || []);
    } catch (err) {
      console.error("Error fetching subcategories:", err);
      toast.error("Failed to load subcategories");
      setSubCategories([]);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Fetch categories when component mounts
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch subcategories when selectedCategory changes
  useEffect(() => {
    fetchSubCategories(selectedCategory);
  }, [selectedCategory]);

  // Mapped Checklists (UI shape) with proper status handling
  const checklists = useMemo(() => {
    const checklistsArray = Array.isArray(data) ? data : data?.checklists || [];
    console.log("checklistsArraychecklistsArray", checklistsArray);

    return checklistsArray.map((item) => ({
      id: item._id || item.id,
      name: item.name || "Unnamed Checklist",
      category: item.category,
      subcategory: item.subcategory,
      categoryName: item.categoryName || item.category?.name || "No Category",
      subcategoryName:
        item.subcategoryName || item.subcategory?.name || "No Subcategory",
      qmsType: item.qmsType || "socm",
      itemsCount: item.itemsCount || item.items?.length || 0,
      items: item.items || [],
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: item.updatedAt || new Date().toISOString(),
    }));
  }, [data]);

  const filteredChecklists = checklists;
  console.log("filteredChecklistsfilteredChecklists", { filteredChecklists });

  // Reset to first page when filters change and set status filter based on active tab
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Calculate active/inactive counts
  const activeCount = checklists.filter(
    (checklist) => checklist.isActive
  ).length;
  const inactiveCount = checklists.length - activeCount;

  // Modal operations - REMOVED category/subcategory fetching
  const openAddModal = () => {
    setEditingChecklist(null);
    setSelectedCategory(""); // Reset selected category
    setModalData({
      name: "",
      category: "",
      subcategory: "",
      qmsType: "socm",
      status: "active",
      isActive: true,
      items: [],
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (checklist, editCategoriesOnly = false) => {
    try {
      setLoading(true);

      // Only fetch checklist data, not categories/subcategories
      const checklistRes = await getChecklist(checklist.id);
      console.log("checklistRes", checklistRes);

      if (checklistRes.success) {
        const categoryId =
          checklistRes.data.category?._id ||
          checklistRes.data.category ||
          checklist.category?._id;

        // Set selected category to trigger subcategory fetch
        setSelectedCategory(categoryId || "");

        setEditingChecklist(checklist);
        setModalData({
          name: editCategoriesOnly ? checklist.name : checklistRes.data.name,
          category: categoryId || "",
          subcategory:
            checklistRes.data.subcategory?._id ||
            checklistRes.data.subcategory ||
            checklist.subcategory?._id ||
            "",
          qmsType: checklistRes.data.qmsType || "socm",
          status: checklistRes.data.status || "active",
          isActive:
            checklistRes.data.isActive !== undefined
              ? checklistRes.data.isActive
              : checklistRes.data.status === "active",
          items: checklistRes.data.items || [],
          editCategoriesOnly,
        });
        setIsModalOpen(true);
      } else {
        toast.error(checklistRes.error || "Failed to fetch checklist data");
      }
    } catch (err) {
      console.error("Error opening edit modal:", err);
      toast.error("Failed to load checklist data");
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingChecklist(null);
    setSelectedCategory(""); // Reset selected category
    setSubCategories([]); // Clear subcategories
    setModalData({
      name: "",
      category: "",
      subcategory: "",
      qmsType: "socm",
      status: "active",
      isActive: true,
      items: [],
    });
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.editCategoriesOnly && !modalData.name.trim()) {
      toast.error("Checklist name is required");
      return;
    }

    if (!modalData.category) {
      toast.error("Category is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      console.log({ modalData });

      // Clean items data - remove _id and other database fields that API doesn't expect
      const cleanedItems =
        modalData.items?.map((item) => {
          if (typeof item === "object" && item !== null) {
            const { _id, __v, createdAt, updatedAt, ...cleanItem } = item;
            return cleanItem;
          }
          return item;
        }) || [];

      const checklistData = {
        name: modalData.name.trim(),
        category: modalData.category,
        subcategory: modalData.subcategory || null,
        qmsType: modalData.qmsType,
        isActive: modalData.isActive,
        status: modalData.isActive ? "active" : "inactive",
        sections: modalData.sections || [], // Add this line
        items: cleanedItems,
      };

      const result = editingChecklist
        ? await updateChecklist(editingChecklist.id, checklistData)
        : await addChecklist(checklistData);

      if (result.success) {
        closeModal();
        toast.success(
          editingChecklist
            ? "Checklist updated successfully"
            : "Checklist added successfully"
        );
        await fetchChecklists();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving checklist:", err);
      toast.error("Failed to save checklist");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const checklist = checklists.find((item) => item.id === id);
    if (!checklist) {
      toast.error("Checklist not found");
      return;
    }

    try {
      setLoading(true);
      const result = await deleteChecklist(id);

      if (result.success) {
        toast.success("Checklist deleted successfully");
        if (fetchChecklists) {
          await fetchChecklists();
        }
        const newTotalCount = checklists.length - 1;
        const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error(result.error || "Failed to delete checklist");
      }
    } catch (err) {
      console.error("Error deleting checklist:", err);
      toast.error("Failed to delete checklist");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    const checklist = checklists.find((item) => item.id === id);
    console.log("checklistchecklist", checklist);

    if (!checklist) {
      toast.error("Checklist not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !checklist.isActive;

      const updatedData = {
        ...checklist,
        status: newStatus ? "active" : "inactive",
        isActive: newStatus,
      };

      console.log("updatedData", updatedData);
      const result = await toggleStatus(id);

      if (result.success) {
        toast.success(
          `Checklist ${newStatus ? "activated" : "deactivated"} successfully`
        );

        if (fetchChecklists) {
          await fetchChecklists();
        }
      } else {
        toast.error(result.error || "Failed to update checklist status");
      }
    } catch (err) {
      console.error("Error toggling checklist status:", err);
      toast.error("Failed to update checklist status");
    } finally {
      setLoading(false);
    }
  };

  // Enhanced modal data update with validation
  const updateModalData = (field, value) => {
    if (field === "category") {
      setSelectedCategory(value);
    }

    setModalData((prev) => {
      // Special handling for category changes
      if (field === "category") {
        return {
          ...prev,
          category: value,
          subcategory: "", // Reset subcategory when category changes
        };
      }
      return { ...prev, [field]: value };
    });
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
    searchLoading,
    isModalOpen,
    editingChecklist,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    categories,
    subCategories,
    loadingCategories,
    selectedCategory,
    setSelectedCategory, // Updated to use consistent naming

    // Computed values
    filteredChecklists,
    totalCount: filteredChecklists.length,
    totalPages,
    activeCount,
    inactiveCount,
    allChecklists: checklists,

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

    // Category/Subcategory operations
    fetchCategories,
    fetchSubCategories,

    // Pagination helpers
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,

    // Utility functions
    clearSearch,
    resetFilters,
  };
};

export default useChecklists;
