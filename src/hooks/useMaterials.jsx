import { useState, useMemo, useEffect } from "react";
// import { useMaterialContext } from "../contexts/MaterialContext";
import { useMaterialContext } from "../contexts/MaterialContext";
import { toast } from "react-hot-toast";

const useMaterials = () => {
  const {
    materials,
    categories,
    subCategories,
    checklists,
    loading,
    error,
    setLoading,
    setError,
    addMaterial,
    updateMaterial,
    deleteMaterial,
    fetchMaterials,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
  } = useMaterialContext();

  // UI State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [materialType, setMaterialType] = useState("");

  //   console.log("sub in hook",subCategories);

  // Pagination state

  const [modalData, setModalData] = useState({
    materialsAndType: "",
    categoryId: "",
    subcategoryId: "",
    name: "",
    description: "",
    checklistId: "",
  });

  // Fetch materials on component mount
  useEffect(() => {
    fetchMaterials();
  }, []);

  // Transform categories for dropdown
  const categoriesOptions = useMemo(() => {
    return (categories || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [categories]);

  // Transform subcategories for dropdown - filtered by selected category
  const subCategoriesOptions = useMemo(() => {
    const allSubCategories = (subCategories || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
      categoryId:
        item.categoryId?._id || item.categoryId?.id || item.categoryId,
    }));

    // Filter by selected category if one is selected
    if (selectedCategory) {
      return allSubCategories.filter(
        (subCat) => subCat.categoryId === selectedCategory
      );
    }

    return allSubCategories;
  }, [subCategories, selectedCategory]);

  // Transform checklists for dropdown
  const checklistsOptions = useMemo(() => {
    return (checklists || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [checklists]);

  // Mapped Materials with proper structure
  const materialsData = useMemo(() => {
    return (materials || []).map((item) => ({
      id: item._id || item.id,
      materialsAndType: item.materialsAndType || "",
      categoryId:
        item.categoryId?._id || item.categoryId?.id || item.categoryId,
      categoryName: item.categoryId?.name || "Unknown Category",
      subcategoryId:
        item.subcategoryId?._id || item.subcategoryId?.id || item.subcategoryId,
      subcategoryName: item.subcategoryId?.name || "Unknown Subcategory",
      checklistId:
        item.checklistId?._id || item.checklistId?.id || item.checklistId,
      checklistName: item.checklistId?.name || "Unknown Checklist",
      name: item.name,
      description: item.description || "",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [materials]);

  // Enhanced filtering
  const filteredMaterials = useMemo(() => {
    return materialsData.filter((material) => {
      const matchesSearch = material.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory
        ? material.categoryId === selectedCategory
        : true;
      const matchesSubCategory = selectedSubCategory
        ? material.subcategoryId === selectedSubCategory
        : true;

      return matchesSearch && matchesCategory && matchesSubCategory;
    });
  }, [materialsData, searchTerm, selectedCategory, selectedSubCategory]);

  // Pagination calculations
  const totalCount = filteredMaterials.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMaterials = filteredMaterials.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedSubCategory, itemsPerPage]);

  // Filter subcategories when category changes in modal
  const availableSubCategories = useMemo(() => {
    if (!modalData.categoryId) return [];
    return subCategoriesOptions.filter(
      (subCat) => subCat.categoryId === modalData.categoryId
    );
  }, [subCategoriesOptions, modalData.categoryId]);

  //   console.log("available", availableSubCategories);

  // Modal operations
  const openAddModal = () => {
    setEditingMaterial(null);
    setModalData({
      materialsAndType: "",
      categoryId: selectedCategory || "",
      subcategoryId: "",
      name: "",
      description: "",
      checklistId: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (material) => {
    setEditingMaterial(material);
    setModalData({
      materialsAndType: material.materialsAndType || "",
      categoryId: material.categoryId,
      subcategoryId: material.subcategoryId,
      name: material.name,
      description: material.description,
      checklistId: material.checklistId,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMaterial(null);
    setMaterialType("");
    setModalData({
      categoryId: "",
      subcategoryId: "",
      name: "",
      description: "",
      checklistId: "",
    });
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.categoryId) {
      toast.error("Please select a category");
      return;
    }

    if (!modalData.subcategoryId) {
      toast.error("Please select a subcategory");
      return;
    }

    if (!modalData.name.trim()) {
      toast.error("Material name is required");
      return;
    }

    if (!modalData.checklistId) {
      toast.error("Please select a checklist");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const materialData = {
        categoryId: modalData.categoryId,
        subcategoryId: modalData.subcategoryId,
        name: modalData.name.trim(),
        description: modalData.description.trim(),
        checklistId: modalData.checklistId,
        materialsAndType: modalData.materialsAndType || "",
      };

      const result = editingMaterial
        ? await updateMaterial(editingMaterial.id, materialData)
        : await addMaterial(materialData);

      if (result.success) {
        closeModal();
        toast.success(
          editingMaterial
            ? "Material updated successfully"
            : "Material added successfully"
        );
        // Refresh materials
        await fetchMaterials();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving material:", err);
      toast.error("Failed to save material");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const material = materialsData.find((mat) => mat.id === id);
    if (!material) {
      toast.error("Material not found");
      return;
    }

    if (window.confirm(`Are you sure you want to delete "${material.name}"?`)) {
      try {
        setLoading(true);
        const result = await deleteMaterial(id);

        if (result.success) {
          toast.success("Material deleted successfully");
          // Refresh materials
          await fetchMaterials();
          // Adjust pagination if needed
          const newTotalCount = materialsData.length - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete material");
        }
      } catch (err) {
        console.error("Error deleting material:", err);
        toast.error("Failed to delete material");
      } finally {
        setLoading(false);
      }
    }
  };

  // Enhanced modal data update with validation
  const updateModalData = (field, value) => {
    setModalData((prev) => {
      const newData = { ...prev, [field]: value };

      // Reset subcategory when category changes
      if (field === "categoryId" && value !== prev.categoryId) {
        newData.subcategoryId = "";
      }

      return newData;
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
    setSelectedCategory("");
    setSelectedSubCategory("");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  // Handle category filter change
  const handleCategoryFilterChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedSubCategory(""); // Reset subcategory when category changes
  };

  return {
    // State
    searchTerm,
    selectedCategory,
    selectedSubCategory,
    isModalOpen,
    editingMaterial,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // Computed values
    filteredMaterials,
    totalCount,
    totalPages,
    categoriesOptions,
    subCategoriesOptions,
    checklistsOptions,
    availableSubCategories,
    allMaterials: materialsData,

    // State setters
    setSearchTerm,
    setSelectedCategory: handleCategoryFilterChange,
    setSelectedSubCategory,
    setCurrentPage,
    setItemsPerPage,
    setMaterialType,
    materialType,
    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,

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

export default useMaterials;
