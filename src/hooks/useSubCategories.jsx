// import { useState, useMemo, useEffect, useCallback } from "react";
// import { GetCtx } from "../contexts/CategoryContext";
// import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed
// import { authApi } from "../api/axiosConfig";
// import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// const useSubCategories = () => {
//   const {
//     data,
//     loading,
//     error,
//     setLoading,
//     setError,
//     addSubCategory,
//     updateSubCategory,
//     deleteSubCategory,
//     fetchSubCategories,
//     toggleSubStatus,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     subTotal,
//     searchSubTerm,
//     searchSubLoading,
//     setSearchSubTerm,
//     statusSubFilter,
//     setStatusSubFilter, // Get from context
//   } = GetCtx();

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   //const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingSubCategory, setEditingSubCategory] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [file, setFile] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [previewUrl, setPreviewUrl] = useState("");

//   const [localSearchTerm, setLocalSearchTerm] = useState(searchSubTerm);
//   console.log({ previewUrl });

//   const [modalData, setModalData] = useState({
//     categoryId: "",
//     name: "",
//     color: "#6B7280",
//     description: "",
//     image: "/api/placeholder/40/40",
//     // isActive: true,
//   });

//   const debounce = (func, delay) => {
//     let timer;
//     return (...args) => {
//       clearTimeout(timer);
//       timer = setTimeout(() => func.apply(this, args), delay);
//     };
//   };

//   const debouncedSearch = useCallback(
//     debounce((value) => {
//       setSearchSubTerm(value);
//       setCurrentPage(1);
//     }, 500),
//     []
//   );

//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setLocalSearchTerm(value);
//     debouncedSearch(value);
//   };

//   useEffect(() => {
//     setLocalSearchTerm(searchSubTerm);
//   }, [searchSubTerm]);

//   useEffect(() => {
//     setStatusSubFilter(activeTab === "Active" ? "active" : "inactive");
//   }, [activeTab, setStatusSubFilter]);

//   // Fetch subcategories on component mount
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await authApi.get("common/category");
//         console.log({ res });

//         if (res.success) {
//           setCategories(
//             res.data.map((item) => ({
//               id: item._id,
//               name: item.name,
//             }))
//           );
//         } else {
//           toast.error(res.data.message || "Failed to fetch categories");
//         }
//       } catch (err) {
//         console.error("Error fetching categories:", err);
//         toast.error("Error fetching categories");
//       }
//     };

//     fetchCategories();
//     fetchSubCategories();
//   }, []);

//   // Extract categories for dropdown (main categories)
//   // const categories = useMemo(() => {
//   //   return (data?.categories || []).map((item) => ({
//   //     id: item._id || item.id,
//   //     name: item.name,
//   //   }));
//   // }, [data?.categories]);

//   // Mapped SubCategories (UI shape) with proper status handling
//   const subCategories = useMemo(() => {
//     return (data?.subCategories || []).map((item) => ({
//       id: item._id || item.id,
//       categoryId:
//         item.categoryId?._id || item.categoryId?.id || item.categoryId,
//       categoryName: item.categoryId?.name || item.category?.name || "Unknown",
//       image:
//         item.image ||
//         "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
//       name: item.name,
//       totalChecklist: item.totalChecklist || 1,
//       color: item.color || "#6B7280",
//       description: item.description || "",
//       // Proper status mapping - handle both status field and isActive boolean
//       isActive:
//         item.status === "active" ||
//         item.isActive === true ||
//         (item.status !== "inactive" && item.isActive !== false),
//       totalActivities: item.activityCount,
//       status: item.status || (item.isActive ? "active" : "inactive"),
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [data?.subCategories]);

//   // Enhanced filtering with proper status handling
//   // const filteredSubCategories = useMemo(() => {
//   //   return subCategories.filter((subCategory) => {
//   //     const matchesTab =
//   //       activeTab === "Active" ? subCategory.isActive : !subCategory.isActive;
//   //     const matchesSearch = subCategory.name
//   //       .toLowerCase()
//   //       .includes(searchTerm.toLowerCase());
//   //     const matchesCategory = selectedCategory
//   //       ? subCategory.categoryId === selectedCategory
//   //       : true;
//   //     return matchesTab && matchesSearch && matchesCategory;
//   //   });
//   // }, [subCategories, activeTab, searchTerm, selectedCategory]);
//   const filteredSubCategories = subCategories;

//   // Pagination calculations
//   const totalCount = filteredSubCategories.length;
//   // const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const paginatedSubCategories = filteredSubCategories.slice(
//     startIndex,
//     endIndex
//   );

//   // Reset to first page when filters change
//   // useEffect(() => {
//   //   setCurrentPage(1);
//   // }, [activeTab, searchTerm, selectedCategory, itemsPerPage]);

//   // Calculate active/inactive counts
//   // const activeCount = subCategories.filter((subCat) => subCat.isActive).length;
//   // const inactiveCount = subCategories.length - activeCount;

//   const activeCount = useMemo(() => {
//     return subCategories.filter((dict) => dict.status === "active").length;
//   }, [subCategories]);

//   const inactiveCount = useMemo(() => {
//     return subCategories.filter((dict) => dict.status !== "active").length;
//   }, [subCategories]);
//   // Modal operations
//   const openAddModal = () => {
//     setEditingSubCategory(null);
//     setImageFile(null);

//     setModalData({
//       categoryId: selectedCategory || "",
//       name: "",
//       color: "#6B7280",
//       description: "",
//       image: "/api/placeholder/40/40",
//       isActive: true,
//     });
//     setIsModalOpen(true);
//   };

//   const openEditModal = (subCategory) => {
//     setEditingSubCategory(subCategory);
//     setImageFile(null);
//     setModalData({
//       categoryId: subCategory.categoryId,
//       name: subCategory.name,
//       color: subCategory.color,
//       description: subCategory.description,
//       image: subCategory.image,
//       isActive: subCategory.isActive,
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingSubCategory(null);
//     setImageFile(null);
//     setPreviewUrl("");
//     setModalData({
//       categoryId: "",
//       name: "",
//       color: "#6B7280",
//       description: "",
//       image: "",
//       // isActive: true,
//     });
//     setIsModalOpen(false);
//   };
//   const s3 = new S3Client({
//     region: import.meta.env.VITE_REGION,
//     endpoint: import.meta.env.VITE_ENDPOINT,
//     credentials: {
//       accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
//       secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
//     },
//     forcePathStyle: true,
//   });

//   const handleUpload = async (fileToUpload = file) => {
//     if (!fileToUpload) return;

//     // setLoading(true);
//     // setUploadProgress(0);

//     try {
//       // Generate a unique filename
//       const fileExtension = fileToUpload.name.split(".").pop();
//       const uniqueName = `categories/${Date.now()}-${Math.random()
//         .toString(36)
//         .substring(2, 9)}.${fileExtension}`;

//       // Convert File to ArrayBuffer for proper streaming
//       const arrayBuffer = await fileToUpload.arrayBuffer();

//       // Create the command with ArrayBuffer
//       const command = new PutObjectCommand({
//         Bucket: import.meta.env.VITE_BUCKET_NAME,
//         Key: uniqueName,
//         Body: arrayBuffer,
//         ACL: "public-read",
//         ContentType: fileToUpload.type,
//         ContentLength: fileToUpload.size,
//       });

//       // Execute the upload
//       await s3.send(command);

//       // Set only the unique key (not the full URL)
//       // setUploadedKey(uniqueName);
//       // setUploadProgress(100);

//       // Construct full URL for preview (but pass only the key to parent)
//       const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
//         import.meta.env.VITE_BUCKET_NAME
//       }/${uniqueName}`;
//       setPreviewUrl(fullUrl);

//       // if (onUploadSuccess) {
//       //   onUploadSuccess(uniqueName, fileToUpload); // Pass only the key to parent
//       // }

//       return fullUrl;
//     } catch (err) {
//       console.error("Upload error:", err);
//       // if (onUploadError) onUploadError("Upload failed: " + err.message);
//     } finally {
//       // setLoading(false);
//     }
//   };

//   // Enhanced CRUD operations with proper error handling and toast notifications
//   const handleSave = async () => {
//     if (!modalData.categoryId) {
//       toast.error("Please select a category");
//       return;
//     }

//     const finalImage = await handleUpload();
//     const url = finalImage || modalData.image;

//     const subCategoryData = {
//       categoryId: modalData.categoryId,
//       name: modalData.name.trim(),
//       description: modalData.description.trim(),
//       color: modalData.color,
//       status: modalData.isActive ? "active" : "inactive",
//       typeName: "subcategory",
//       image: url, // Send only the key, not the full URL
//     };
//     console.log("url", url);
//     if (!modalData.name.trim()) {
//       toast.error("Sub category name is required");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       // Extract just the key from the image URL if it's a full URL
//       // let imageKey = modalData.image;
//       // if (modalData.image && modalData.image.startsWith("http")) {
//       //   imageKey = url.pathname.replace(
//       //     `/${import.meta.env.VITE_BUCKET_NAME}/`,
//       //     ""
//       //   );
//       // }

//       const result = editingSubCategory
//         ? await updateSubCategory(editingSubCategory.id, subCategoryData)
//         : await addSubCategory(subCategoryData);

//       if (result.success) {
//         closeModal();
//         toast.success(
//           editingSubCategory
//             ? "Sub category updated successfully"
//             : "Sub category added successfully"
//         );
//         // Refresh subcategories
//         await fetchSubCategories();
//       } else {
//         toast.error(result.error || "Something went wrong");
//       }
//     } catch (err) {
//       console.error("Error saving sub category:", err);
//       toast.error("Failed to save sub category");
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     const subCategory = subCategories.find((subCat) => subCat.id === id);
//     if (!subCategory) {
//       toast.error("Sub category not found");
//       return;
//     }

//     // if (
//     //   window.confirm(`Are you sure you want to delete "${subCategory.name}"?`)
//     // ) {
//     try {
//       setLoading(true);
//       const result = await deleteSubCategory(id);

//       if (result.success) {
//         toast.success("Sub category deleted successfully");
//         // Refresh subcategories
//         await fetchSubCategories();
//         // Adjust pagination if needed
//         const newTotalCount = subCategories.length - 1;
//         const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
//         if (currentPage > newTotalPages && newTotalPages > 0) {
//           setCurrentPage(newTotalPages);
//         }
//       } else {
//         toast.error(result.error || "Failed to delete sub category");
//       }
//     } catch (err) {
//       console.error("Error deleting sub category:", err);
//       toast.error("Failed to delete sub category");
//     } finally {
//       setLoading(false);
//     }
//     // }
//   };

//   const toggleActive = async (id) => {
//     const subCategory = subCategories.find((subCat) => subCat.id === id);
//     if (!subCategory) {
//       toast.error("Sub category not found");
//       return;
//     }

//     try {
//       setLoading(true);
//       const newStatus = !subCategory.isActive;
//       const updatedData = {
//         categoryId: subCategory.categoryId,
//         name: subCategory.name,
//         description: subCategory.description,
//         color: subCategory.color,
//         isActive: newStatus,
//         status: newStatus ? "active" : "inactive",
//         typeName: "subcategory",
//         // Don't send image if it's not being updated
//         ...(subCategory.image instanceof File && { image: subCategory.image }),
//       };

//       const result = await toggleSubStatus(id);

//       if (result.success) {
//         toast.success(
//           `Sub category ${newStatus ? "activated" : "deactivated"} successfully`
//         );
//         // Refresh subcategories
//         await fetchSubCategories();
//       } else {
//         toast.error(result.error || "Failed to update sub category status");
//       }
//     } catch (err) {
//       console.error("Error toggling sub category status:", err);
//       toast.error("Failed to update sub category status");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (modalData?.image) {
//       // If initialImage is a full URL, extract just the key part
//       if (modalData.image.startsWith("http")) {
//         const url = new URL(modalData.image);
//         const key = url.pathname.replace(
//           `/${import.meta.env.VITE_BUCKET_NAME}/`,
//           ""
//         );
//         // setUploadedKey(key);
//         setPreviewUrl(modalData.image); // Keep full URL for preview
//       } else {
//         // If it's already just a key, construct preview URL
//         // setUploadedKey(initialImage);
//         setPreviewUrl(`${modalData.image}`);
//       }
//     }
//   }, [modalData.image]);

//   // In useSubCategories hook
//   const handleUploadSuccess = (imageKey, file) => {
//     setImageFile(file);
//     // Construct full URL for preview
//     const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
//       import.meta.env.VITE_BUCKET_NAME
//     }/${imageKey}`;
//     setModalData((prev) => ({ ...prev, image: fullUrl }));
//     console.log("Image uploaded in SubCat");
//   };

//   const handleUploadError = (errorMessage) => {
//     toast.error(errorMessage);
//   };

//   const handleUploadStart = () => {
//     // You can show a loading indicator if needed
//   };
//   // Enhanced modal data update with validation
//   const updateModalData = (field, value) => {
//     setModalData((prev) => ({ ...prev, [field]: value }));
//   };

//   // Pagination helpers
//   const goToPage = (page) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//     }
//   };

//   const goToFirstPage = () => setCurrentPage(1);
//   const goToLastPage = () => setCurrentPage(totalPages);
//   const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
//   const goToNextPage = () =>
//     setCurrentPage(Math.min(totalPages, currentPage + 1));

//   // Search and filter helpers
//   const clearSearch = () => {
//     setSearchSubTerm("");
//     setCurrentPage(1);
//   };

//   const resetFilters = () => {
//     setSearchSubTerm("");
//     setSelectedCategory("");
//     setActiveTab("Active");
//     setCurrentPage(1);
//     setItemsPerPage(10);
//   };

//   return {
//     //search
//     searchSubLoading,
//     localSearchTerm,
//     handleSearchChange,

//     // State
//     activeTab,
//     searchSubTerm,
//     selectedCategory,
//     isModalOpen,
//     editingSubCategory,
//     modalData,
//     loading,
//     error,
//     totalPages,
//     currentPage,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     subTotal,
//     // Computed values
//     filteredSubCategories,
//     totalCount,
//     activeCount,
//     inactiveCount,
//     categories,

//     allSubCategories: subCategories,

//     // State setters
//     setActiveTab,
//     setSearchSubTerm,
//     setSelectedCategory,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,
//     file,
//     setFile,
//     previewUrl,
//     setPreviewUrl,
//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Modal data handlers
//     updateModalData,

//     // Pagination helpers
//     goToPage,
//     goToFirstPage,
//     goToLastPage,
//     goToPreviousPage,
//     goToNextPage,

//     // Utility functions
//     clearSearch,
//     resetFilters,
//     fetchSubCategories,
//     handleUploadSuccess,
//     handleUploadError,
//     handleUploadStart,
//   };
// };

// export default useSubCategories;


import { useState, useMemo, useEffect, useCallback } from "react";
import { GetCtx } from "../contexts/CategoryContext";
import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed
import { authApi } from "../api/axiosConfig";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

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
    toggleSubStatus,
    totalSubPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalSubPages,
    subTotal,
    searchSubTerm,
    searchSubLoading,
    setSearchSubTerm,
    statusSubFilter,
    setStatusSubFilter,
    
    // Add category filter from context
    selectedCategoryFilter,
    setSelectedCategoryFilter,
  } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [imageFile, setImageFile] = useState(null);
  const [file, setFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState(null);

  const [localSearchTerm, setLocalSearchTerm] = useState(searchSubTerm);
  console.log({ previewUrl });

  // Use context values for category selection
  const selectedCategory = selectedCategoryFilter;
  const setSelectedCategory = setSelectedCategoryFilter;

  const [modalData, setModalData] = useState({
    categoryId: "",
    name: "",
    color: "#6B7280",
    description: "",
    image: "/api/placeholder/40/40",
  });

  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchSubTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  useEffect(() => {
    setLocalSearchTerm(searchSubTerm);
  }, [searchSubTerm]);

  useEffect(() => {
    setStatusSubFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusSubFilter]);

  // Reset page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, setCurrentPage]);

  // Fetch subcategories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await authApi.get("common/category");
        console.log({ res });

        if (res.success) {
          setCategories(
            res.data.map((item) => ({
              id: item._id,
              name: item.name,
            }))
          );
        } else {
          toast.error(res.data.message || "Failed to fetch categories");
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
        toast.error("Error fetching categories");
      }
    };

    fetchCategories();
    fetchSubCategories();
  }, []);

  // Mapped SubCategories (UI shape) with proper status handling
  const subCategories = useMemo(() => {
    return (data?.subCategories || []).map((item) => ({
      id: item._id || item.id,
      categoryId:
        item.categoryId?._id || item.categoryId?.id || item.categoryId,
      categoryName: item.categoryId?.name || item.category?.name || "Unknown",
      image:
        item.image ||
        "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
      name: item.name,
      totalChecklist: item.totalChecklist || 1,
      color: item.color || "#6B7280",
      description: item.description || "",
      // Proper status mapping - handle both status field and isActive boolean
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      totalActivities: item.activityCount,
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data?.subCategories]);

  // Use filtered subcategories directly from context
  const filteredSubCategories = subCategories;

  // Pagination calculations
  const totalCount = filteredSubCategories.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedSubCategories = filteredSubCategories.slice(
    startIndex,
    endIndex
  );

  // Calculate active/inactive counts
  const activeCount = useMemo(() => {
    return subCategories.filter((dict) => dict.status === "active").length;
  }, [subCategories]);

  const inactiveCount = useMemo(() => {
    return subCategories.filter((dict) => dict.status !== "active").length;
  }, [subCategories]);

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
    setPreviewUrl("");
    setModalData({
      categoryId: "",
      name: "",
      color: "#6B7280",
      description: "",
      image: "",
    });
  };

  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return;

    try {
      // Generate a unique filename
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `categories/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      // Convert File to ArrayBuffer for proper streaming
      const arrayBuffer = await fileToUpload.arrayBuffer();

      // Create the command with ArrayBuffer
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: arrayBuffer,
        ACL: "public-read",
        ContentType: fileToUpload.type,
        ContentLength: fileToUpload.size,
      });

      // Execute the upload
      await s3.send(command);

      // Construct full URL for preview
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;
      setPreviewUrl(fullUrl);

      return fullUrl;
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.categoryId) {
      toast.error("Please select a category");
      return;
    }

    const finalImage = await handleUpload();
    const url = finalImage || modalData.image;

    const subCategoryData = {
      categoryId: modalData.categoryId,
      name: modalData.name.trim(),
      description: modalData.description.trim(),
      color: modalData.color,
      status: modalData.isActive ? "active" : "inactive",
      typeName: "subcategory",
      image: url,
    };
    console.log("url", url);
    
    if (!modalData.name.trim()) {
      toast.error("Sub category name is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = editingSubCategory
        ? await updateSubCategory(editingSubCategory.id, subCategoryData)
        : await addSubCategory(subCategoryData);

      if (result.success) {
        closeModal();
        toast.success(
          editingSubCategory
            ? "Sub category updated successfully"
            : "Sub category added successfully"
        );
        // Refresh subcategories
        await fetchSubCategories();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving sub category:", err);
      toast.error("Failed to save sub category");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const subCategory = subCategories.find((subCat) => subCat.id === id);
    if (!subCategory) {
      toast.error("Sub category not found");
      return;
    }

    try {
      setLoading(true);
      const result = await deleteSubCategory(id);

      if (result.success) {
        toast.success("Sub category deleted successfully");
        // Refresh subcategories
        await fetchSubCategories();
        // Adjust pagination if needed
        const newTotalCount = subCategories.length - 1;
        const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error(result.error || "Failed to delete sub category");
      }
    } catch (err) {
      console.error("Error deleting sub category:", err);
      toast.error("Failed to delete sub category");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    const subCategory = subCategories.find((subCat) => subCat.id === id);
    if (!subCategory) {
      toast.error("Sub category not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !subCategory.isActive;
      const updatedData = {
        categoryId: subCategory.categoryId,
        name: subCategory.name,
        description: subCategory.description,
        color: subCategory.color,
        isActive: newStatus,
        status: newStatus ? "active" : "inactive",
        typeName: "subcategory",
        // Don't send image if it's not being updated
        ...(subCategory.image instanceof File && { image: subCategory.image }),
      };

      const result = await toggleSubStatus(id);

      if (result.success) {
        toast.success(
          `Sub category ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh subcategories
        await fetchSubCategories();
      } else {
        toast.error(result.error || "Failed to update sub category status");
      }
    } catch (err) {
      console.error("Error toggling sub category status:", err);
      toast.error("Failed to update sub category status");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (modalData?.image) {
      // If initialImage is a full URL, extract just the key part
      if (modalData.image.startsWith("http")) {
        const url = new URL(modalData.image);
        const key = url.pathname.replace(
          `/${import.meta.env.VITE_BUCKET_NAME}/`,
          ""
        );
        setPreviewUrl(modalData.image); // Keep full URL for preview
      } else {
        // If it's already just a key, construct preview URL
        setPreviewUrl(`${modalData.image}`);
      }
    }
  }, [modalData.image]);

  // In useSubCategories hook
  const handleUploadSuccess = (imageKey, file) => {
    setImageFile(file);
    // Construct full URL for preview
    const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageKey}`;
    setModalData((prev) => ({ ...prev, image: fullUrl }));
    console.log("Image uploaded in SubCat");
  };

  const handleUploadError = (errorMessage) => {
    toast.error(errorMessage);
  };

  const handleUploadStart = () => {
    // You can show a loading indicator if needed
  };

  // Enhanced modal data update with validation
  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Pagination helpers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalSubPages) {
      setCurrentPage(page);
    }
  };

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalSubPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () =>
    setCurrentPage(Math.min(totalSubPages, currentPage + 1));

  // Search and filter helpers
  const clearSearch = () => {
    setSearchSubTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchSubTerm("");
    setSelectedCategory("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    //search
    searchSubLoading,
    localSearchTerm,
    handleSearchChange,

    // State
    activeTab,
    searchSubTerm,
    selectedCategory,
    isModalOpen,
    editingSubCategory,
    modalData,
    loading,
    error,
    totalSubPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalSubPages,
    subTotal,
    // Computed values
    filteredSubCategories,
    totalCount,
    activeCount,
    inactiveCount,
    categories,

    allSubCategories: subCategories,

    // State setters
    setActiveTab,
    setSearchSubTerm,
    setSelectedCategory,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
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
    fetchSubCategories,
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
  };
};

export default useSubCategories;