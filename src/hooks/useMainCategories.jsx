import { useState, useMemo, useEffect, useCallback } from "react";
import { GetCtx } from "../contexts/CategoryContext";
import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ImageOff } from "lucide-react";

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
    categoryCurrentPage,
    currentPage,
    fetchCategories,
    totalPages,
    setCategoryCurrentPage,
    CategoryContext,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    toggleStatus,
    total,
    searchTerm, // Get from context
    setSearchTerm, // Get from context
    statusFilter, // Get from context
    setStatusFilter, // Get from context
    searchLoading, // Get from context
  } = GetCtx();
  console.log({ totalPages });

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  // Pagination state
  // const [categoryCurrentPage, setCurrentPage] = useState(1);
  // const [itemsPerPage, setItemsPerPage] = useState(10);

  const [modalData, setModalData] = useState({
    name: "",
    color: "#6B7280",
    description: "",
    image: "",
    isActive: true,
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
      setSearchTerm(value);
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
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Mapped Categories (UI shape) with proper status handling
  const categories = useMemo(() => {
    const categoriesArray = data?.categories || data || [];
    return categoriesArray.map((item) => ({
      id: item._id || item.id,
      image: item.image,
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
      totalSubCategories: item.subCategoryCount,
      totalActivities: item.activityCount,
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data]);

  // Enhanced filtering with proper status handling
  const filteredCategories = categories;
  // const filteredCategories = useMemo(() => {
  //   return categories.filter((category) => {
  //     const matchesTab =
  //       activeTab === "Active" ? category.isActive : !category.isActive;
  //     const matchesSearch = category.name
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [categories, activeTab, searchTerm]);
  const handleUploadSuccess = (imageUrl, file) => {
    console.log({ imageUrl });
    const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageUrl}`;
    setUploadedImageUrl(imageUrl);
    setImageFile(file);
    setImageUploading(false);
    setModalData((prev) => ({ ...prev, image: fullUrl }));
  };

  const handleUploadError = (errorMessage) => {
    setImageUploading(false);
    toast.error(errorMessage);
  };

  const handleUploadStart = () => {
    setImageUploading(true);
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
        // setUploadedKey(key);
        setPreviewUrl(modalData.image); // Keep full URL for preview
      } else {
        // If it's already just a key, construct preview URL
        // setUploadedKey(initialImage);
        setPreviewUrl(`${modalData.image}`);
      }
    }
  }, [modalData.image]);

  const handleDelete = async (id) => {
    const category = categories.find((cat) => cat.id === id);
    if (!category) {
      toast.error("Category not found");
      return;
    }

    // if (window.confirm(`Are you sure you want to delete "${category.name}"?`)) {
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
        if (categoryCurrentPage > newTotalPages && newTotalPages > 0) {
          setCategoryCurrentPage(newTotalPages);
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
    // }
  };
  // ---------Pagination calculations -------------
  const totalCount = filteredCategories.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (categoryCurrentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCategories = filteredCategories.slice(startIndex, endIndex);

  // console.log({totalCount,totalPages,startIndex,endIndex});

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  // Calculate active/inactive counts
  // const activeCount = categories.filter((cat) => cat.isActive).length;
  // const inactiveCount = categories.length - activeCount;

  const activeCount = useMemo(() => {
    return categories.filter((dict) => dict.status === "active").length;
  }, [categories]);

  const inactiveCount = useMemo(() => {
    return categories.filter((dict) => dict.status !== "active").length;
  }, [categories]);
  // Modal operations
  const openAddModal = () => {
    setEditingCategory(null);
    setImageFile(null);
    setUploadedImageUrl("");
    setModalData({
      name: "",
      color: "#6B7280",
      description: "",
      image: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setImageFile(null);
    setUploadedImageUrl("");
    setModalData({
      name: category.name.trim(),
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
    setImageFile("");
    setUploadedImageUrl("");
    setImageUploading(false);
    setPreviewUrl("");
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

    // setLoading(true);
    // setUploadProgress(0);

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

      // Set only the unique key (not the full URL)
      // setUploadedKey(uniqueName);
      // setUploadProgress(100);

      // Construct full URL for preview (but pass only the key to parent)
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;
      setPreviewUrl(fullUrl);

      // if (onUploadSuccess) {
      //   onUploadSuccess(uniqueName, fileToUpload); // Pass only the key to parent
      // }

      return fullUrl;
    } catch (err) {
      console.error("Upload error:", err);
      // if (onUploadError) onUploadError("Upload failed: " + err.message);
    } finally {
      // setLoading(false);
    }
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleSave = async () => {
    if (!modalData.name.trim()) {
      toast.error("Category name is required");
      return;
    }
    const url = await handleUpload();
    console.log("url", url);

    try {
      setLoading(true);
      setError(null);
      const finalImageUrl = url || modalData.image;

      // Prepare the category data as JSON
      const categoryData = {
        name: modalData.name.trim(),
        description: modalData.description.trim(),
        color: modalData.color,
        // isActive: modalData.isActive,
        status: modalData.isActive ? "active" : "inactive",
        image: finalImageUrl, // Use uploaded image URL if available
      };

      console.log("Sending category data:", categoryData);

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

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        // 🔹 Resize dimensions (reduce width if too big)
        const MAX_WIDTH = 800; // adjust as needed
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height *= MAX_WIDTH / width));
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width *= MAX_HEIGHT / height));
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        // 🔹 Compress image to ~60% quality
        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);

        // Store compressed image
        setModalData((prev) => ({
          ...prev,
          image: compressedBase64, // much smaller base64 string
          // imagePreview: URL.createObjectURL(file), // preview (optional)
        }));
      };
    };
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
  const goToPreviousPage = () =>
    setCurrentPage(Math.max(1, categoryCurrentPage - 1));
  const goToNextPage = () =>
    setCurrentPage(Math.min(totalPages, categoryCurrentPage + 1));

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
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    categoryCurrentPage,
    setCategoryCurrentPage,
    CategoryContext,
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

    //search
    searchLoading,
    localSearchTerm,
    handleSearchChange,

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
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    imageUploading,
    uploadedImageUrl,
    categoryCurrentPage,
    setCategoryCurrentPage,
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
    total,
  };
};

export default useMainCategories;
