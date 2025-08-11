// import { useState, useEffect } from "react";
// import {
//   GetCtx,
//   addCategory,
//   updateCategory,
//   deleteCategory,
// } from "../contexts/CategoryContext";

// const useMainCategories = () => {
//   const ctx = GetCtx();
//   const { loading, setLoading, error, setError } = ctx;
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     if (ctx && ctx.data && Array.isArray(ctx.data)) {
//       const mappedCategories = ctx.data.map((item) => ({
//         id: item._id || item.id,
//         image:
//           item.image ||
//           "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
//         name: item.name,
//         totalSubCategory: item.totalSubCategory || 0,
//         totalItems: item.totalItems || 0,
//         color: item.color || "#6B7280",
//         description: item.description || "",
//         isActive: item.status === "active" || item.isActive || true,
//         createdAt: item.createdAt,
//         updatedAt: item.updatedAt,
//       }));
//       setCategories(mappedCategories);
//     }
//   }, [ctx]);

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [modalData, setModalData] = useState({
//     name: "",
//     totalSubCategory: 0,
//     totalItems: 0,
//     color: "#6B7280",
//     description: "",
//     image: "/api/placeholder/40/40",
//     // parentCategory: "",
//     // isActive: true,
//   });

//   // Computed values
//   const filteredCategories = categories.filter((category) => {
//     const matchesTab =
//       activeTab === "Active" ? category.isActive : !category.isActive;
//     const matchesSearch = category.name
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase());
//     return matchesTab && matchesSearch;
//   });

//   const activeCount = categories.filter((cat) => cat.isActive).length;
//   const totalCount = categories.length;

//   // Modal operations
//   const openAddModal = () => {
//     setEditingCategory(null);
//     setImageFile(null);
//     setModalData({
//       name: "",
//       //   totalSubCategory: 0,
//       //   totalItems: 0,
//       color: "#6B7280",
//       description: "",
//       image: "/api/placeholder/40/40",
//       //   parentCategory: "",
//       //   isActive: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = (category) => {
//     setEditingCategory(category);
//     setImageFile(null);
//     setModalData({
//       name: category.name,
//       totalSubCategory: category.totalSubCategory,
//       totalItems: category.totalItems,
//       color: category.color,
//       description: category.description,
//       image: category.image,
//       parentCategory: category.parentCategory || "",
//       isActive: category.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingCategory(null);
//     setImageFile(null);
//   };

//   // CRUD operations
//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const categoryData = {
//         name: modalData.name,
//         description: modalData.description,
//         color: modalData.color,
//         isActive: modalData.isActive,
//         image: imageFile, // This will be the File object if a new image is selected
//       };

//       let response;

//       if (editingCategory) {
//         // Update existing category
//         response = await updateCategory(editingCategory.id, categoryData);
//       } else {
//         // Add new category
//         response = await addCategory(categoryData);
//       }

//       if (response.success) {
//         // Reload categories to get the latest data
//         // await loadCategories();
//         closeModal();

//         // Show success message (optional)
//         console.log(
//           editingCategory
//             ? "Category updated successfully!"
//             : "Category added successfully!"
//         );
//       }
//     } catch (err) {
//       setError(err.message);
//       console.error("Failed to save category:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this category?")) {
//       try {
//         setLoading(true);
//         setError(null);

//         const response = await deleteCategory(id);

//         if (response.success) {
//           // Remove from local state immediately for better UX
//           setCategories(categories.filter((cat) => cat.id !== id));
//           console.log("Category deleted successfully!");
//         }
//       } catch (err) {
//         setError(err.message);
//         console.error("Failed to delete category:", err);
//         // Optionally reload categories if delete fails
//         // loadCategories();
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const toggleActive = async (id) => {
//     try {
//       const category = categories.find((cat) => cat.id === id);
//       if (!category) return;

//       const updatedData = {
//         ...category,
//         isActive: !category.isActive,
//       };

//       const response = await updateCategory(id, updatedData);

//       if (response.success) {
//         // Update local state immediately
//         setCategories(
//           categories.map((cat) =>
//             cat.id === id ? { ...cat, isActive: !cat.isActive } : cat
//           )
//         );
//       }
//     } catch (err) {
//       setError(err.message);
//       console.error("Failed to toggle category status:", err);
//     }
//   };

//   // Modal data handlers
//   const updateModalData = (field, value) => {
//     setModalData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleModalDataChange = (updates) => {
//     setModalData((prev) => ({ ...prev, ...updates }));
//   };

//   // Image upload handler
//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       // Validate file type
//       const validTypes = [
//         "image/jpeg",
//         "image/jpg",
//         "image/png",
//         "image/gif",
//         "image/webp",
//       ];
//       if (!validTypes.includes(file.type)) {
//         alert("Please select a valid image file (JPEG, PNG, GIF, WebP)");
//         return;
//       }

//       // Validate file size (max 5MB)
//       const maxSize = 5 * 1024 * 1024; // 5MB in bytes
//       if (file.size > maxSize) {
//         alert("Please select an image smaller than 5MB");
//         return;
//       }

//       // Store the file for API upload
//       setImageFile(file);

//       // Create URL for preview
//       const imageUrl = URL.createObjectURL(file);
//       setModalData((prev) => ({ ...prev, image: imageUrl }));
//     }
//   };

//   return {
//     // State
//     categories,
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingCategory,
//     modalData,
//     loading,
//     error,

//     // Computed values
//     filteredCategories,
//     activeCount,
//     totalCount,

//     // State setters
//     setActiveTab,
//     setSearchTerm,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,

//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,
//     // loadCategories,

//     // Modal data handlers
//     updateModalData,
//     handleModalDataChange,
//     handleImageUpload,
//     setModalData,
//   };
// };

// export default useMainCategories;

// import { useState, useMemo } from "react";
// import { GetCtx } from "../contexts/CategoryContext";

// const useMainCategories = () => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addCategory,
//     updateCategory,
//     deleteCategory,
//   } = GetCtx();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [modalData, setModalData] = useState({
//     name: "",
//     color: "#6B7280",
//     description: "",
//     image: "/api/placeholder/40/40",
//     isActive: true,
//   });

//   // Mapped Categories (UI shape)
//   const categories = useMemo(() => {
//     return (data || []).map((item) => ({
//       id: item._id || item.id,
//       image:
//         item.image ||
//         "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
//       name: item.name,
//       totalSubCategory: item.totalSubCategory || 0,
//       totalItems: item.totalItems || 0,
//       color: item.color || "#6B7280",
//       description: item.description || "",
//       isActive: item.status === "active" || item.isActive || true,
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [data]);

//   // Filtering
//   const filteredCategories = useMemo(() => {
//     return categories.filter((category) => {
//       const matchesTab =
//         activeTab === "Active" ? category.isActive : !category.isActive;
//       const matchesSearch = category.name
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       return matchesTab && matchesSearch;
//     });
//   }, [categories, activeTab, searchTerm]);

//   const activeCount = categories.filter((cat) => cat.isActive).length;
//   const totalCount = categories.length;

//   // Modal operations
//   const openAddModal = () => {
//     setEditingCategory(null);
//     setImageFile(null);
//     setModalData({
//       name: "",
//       color: "#6B7280",
//       description: "",
//       image: "/api/placeholder/40/40",
//       isActive: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = (category) => {
//     setEditingCategory(category);
//     setImageFile(null);
//     setModalData({
//       name: category.name,
//       totalSubCategory: category.totalSubCategory,
//       totalItems: category.totalItems,
//       color: category.color,
//       description: category.description,
//       image: category.image,
//       isActive: category.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingCategory(null);
//     setImageFile(null);
//   };

//   // CRUD
//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const categoryData = {
//         name: modalData.name,
//         description: modalData.description,
//         color: modalData.color,
//         isActive: modalData.isActive,
//         image: imageFile || modalData.image,
//       };
//       const res = editingCategory
//         ? await updateCategory(editingCategory.id, categoryData)
//         : await addCategory(categoryData);

//       if (res.success) closeModal();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this category?")) {
//       await deleteCategory(id);
//     }
//   };

//   const toggleActive = async (id) => {
//     const category = categories.find((cat) => cat.id === id);
//     if (!category) return;
//     await updateCategory(id, { ...category, isActive: !category.isActive });
//   };

//   // Image upload
//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;
//     const validTypes = [
//       "image/jpeg",
//       "image/jpg",
//       "image/png",
//       "image/gif",
//       "image/webp",
//     ];
//     if (!validTypes.includes(file.type)) {
//       alert("Please select a valid image file");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image must be smaller than 5MB");
//       return;
//     }
//     setImageFile(file);
//     setModalData((prev) => ({ ...prev, image: URL.createObjectURL(file) }));
//   };

//   return {
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingCategory,
//     modalData,
//     loading,
//     error,
//     filteredCategories,
//     activeCount,
//     totalCount,
//     setActiveTab,
//     setSearchTerm,
//     openAddModal,
//     openEditModal,
//     closeModal,
//     handleSave,
//     handleDelete,
//     toggleActive,
//     updateModalData: (field, value) =>
//       setModalData((prev) => ({ ...prev, [field]: value })),
//     handleImageUpload,
//   };
// };

// export default useMainCategories;

// UPDATES MADES
import { useState, useMemo, useEffect } from "react";
import { GetCtx } from "../contexts/CategoryContext";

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
  } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [modalData, setModalData] = useState({
    name: "",
    color: "#6B7280",
    description: "",
    image: "/api/placeholder/40/40",
    isActive: true,
  });

  // Mapped Categories (UI shape)
  const categories = useMemo(() => {
    // Handle both old structure (data as array) and new structure (data.categories)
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
      isActive: item.status === "active" || item.isActive || true,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data]);

  // Filtering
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

  // Pagination calculations
  const totalCount = filteredCategories.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCategories = filteredCategories.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, itemsPerPage]);

  const activeCount = categories.filter((cat) => cat.isActive).length;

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
  };

  // CRUD
  const handleSave = async () => {
    try {
      setLoading(true);
      setError(null);
      const categoryData = {
        name: modalData.name,
        description: modalData.description,
        color: modalData.color,
        isActive: modalData.isActive,
        image: imageFile || modalData.image,
      };
      const res = editingCategory
        ? await updateCategory(editingCategory.id, categoryData)
        : await addCategory(categoryData);

      if (res.success) {
        closeModal();
        toast.success("Category Added");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      await deleteCategory(id);
    }
  };

  const toggleActive = async (id) => {
    const category = categories.find((cat) => cat.id === id);
    if (!category) return;
    await updateCategory(id, { ...category, isActive: !category.isActive });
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
    isModalOpen,
    editingCategory,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredCategories: paginatedCategories, // Return paginated results
    totalCount,
    totalPages,
    activeCount,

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
    updateModalData: (field, value) =>
      setModalData((prev) => ({ ...prev, [field]: value })),
    handleImageUpload,
  };
};

export default useMainCategories;
