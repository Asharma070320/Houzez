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
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  } = useChecklistContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  // const [totalPages, setTotalPages] = useState();

  // // Pagination state
  // const [currentPage, setCurrentPage] = useState(1);
  // const [itemsPerPage, setItemsPerPage] = useState(10);

  const [modalData, setModalData] = useState({
    name: "",
    category: null,
    subcategory: null,
    qmsType: "socm",
    status: "active",
    isActive: true,
    items: [],
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await authApi.get("/category/index");
        setCategories(response.data?.data || response.data || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
        toast.error("Failed to load categories");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch subcategories when component mounts
  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await authApi.get("/sub-category/index");
        setSubCategories(response.data?.data || response.data || []);
      } catch (err) {
        console.error("Error fetching subcategories:", err);
        toast.error("Failed to load subcategories");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchSubCategories();
  }, []);

  // Mapped Checklists (UI shape) with proper status handling
  const checklists = useMemo(() => {
    // Handle both array and object responses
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
  console.log("Raw data from context:", checklists);

  // Enhanced filtering with proper status handling
  // const filteredChecklists = useMemo(() => {
  //   return checklists.filter((checklist) => {
  //     const matchesTab =
  //       activeTab === "Active" ? checklist.isActive : !checklist.isActive;
  //     const matchesSearch = checklist.name
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [checklists, activeTab, searchTerm]);
  const filteredChecklists = checklists;
  console.log("filteredChecklistsfilteredChecklists", { filteredChecklists });

  // Pagination calculations
  const totalCount = filteredChecklists.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedChecklists = filteredChecklists.slice(startIndex, endIndex);

  // console.log({ paginatedChecklists });

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  //
  useEffect(() => {
      setStatusFilter(activeTab === "Active" ? "active" : "inactive");
    }, [activeTab, setStatusFilter]);

  // Calculate active/inactive counts
  const activeCount = checklists.filter(
    (checklist) => checklist.isActive
  ).length;
  const inactiveCount = checklists.length - activeCount;

  // Modal operations
  const openAddModal = async () => {
    try {
      // Fetch fresh data when modal opens
      const [categoriesRes, subCategoriesRes] = await Promise.all([
        authApi.get("/category/index"),
        authApi.get("/sub-category/index"),
      ]);
      console.log({ categoriesRes });

      setCategories(categoriesRes.data?.data || categoriesRes.data || []);
      setSubCategories(
        subCategoriesRes.data?.data || subCategoriesRes.data || []
      );
      // setTotalPages(categoriesRes.data)
      setEditingChecklist(null);
      setModalData({
        name: "",
        category: null,
        subcategory: null,
        qmsType: "socm",
        status: "active",
        isActive: true,
        items: [],
      });
      setIsModalOpen(true);
    } catch (err) {
      console.error("Error fetching dropdown data:", err);
      toast.error("Failed to load dropdown options");
    }
  };

  const openEditModal = async (checklist, editCategoriesOnly = false) => {
    try {
      setLoading(true);
      // Fetch fresh data when modal opens

      const [categoriesRes, subCategoriesRes, checklistRes] = await Promise.all(
        [
          authApi.get("/category/index"),
          authApi.get("/sub-category/index"),
          getChecklist(checklist.id),
        ]
      );
      console.log("checklistRes", checklistRes);

      setCategories(categoriesRes.data?.data || categoriesRes.data || []);
      setSubCategories(
        subCategoriesRes.data?.data || subCategoriesRes.data || []
      );

      if (checklistRes.success) {
        setEditingChecklist(checklist);
        setModalData({
          name: editCategoriesOnly ? checklist.name : checklistRes.data.name,
          category:
            checklistRes.data.category?._id ||
            checklistRes.data.category ||
            checklist.category?._id ||
            null,
          subcategory:
            checklistRes.data.subcategory?._id ||
            checklistRes.data.subcategory ||
            checklist.subcategory?._id ||
            null,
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
    setModalData({
      name: "",
      category: null,
      subcategory: null,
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
        items: cleanedItems,
      };

      // UNCOMMENT AND FIX: This is the actual save logic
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

    // if (
    //   window.confirm(`Are you sure you want to delete "${checklist.name}"?`)
    // ) {
      try {
        setLoading(true);
        const result = await deleteChecklist(id);

        if (result.success) {
          toast.success("Checklist deleted successfully");
          // Refresh data
          if (fetchChecklists) {
            await fetchChecklists();
          }
          // Adjust pagination if needed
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
    // }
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

        // Refresh data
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
    setModalData((prev) => {
      // Special handling for category changes
      if (field === "category") {
        return {
          ...prev,
          category: value,
          subcategory: null, // Reset subcategory when category changes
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
    searchLoading,//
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

    // Computed values
    filteredChecklists,
    totalCount,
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
