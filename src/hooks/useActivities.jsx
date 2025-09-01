import { useState, useMemo, useEffect } from "react";
import { GetActivityCtx } from "../contexts/ActivityContext";
import { GetCtx } from "../contexts/CategoryContext"; // Import category context for categories and subcategories
import { toast } from "react-hot-toast"; // Make sure you have react-hot-toast installed
import { authApi } from "../api/axiosConfig";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const useActivities = () => {
  const activityCtx = GetActivityCtx();

  const {
    data: activityData,
    loading,
    error,
    setLoading,
    setError,
    addActivity,
    updateActivity,
    deleteActivity,
    fetchActivities,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    toggleStatus,
    total,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading, //
  } = GetActivityCtx();

  // Get categories and subcategories from CategoryContext
  const { data: categoryData } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedModalCategory, setSelectedModalCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageKey, setUploadedImageKey] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [categories, setCategories] = useState([]);
  const [subCategoriesdropdown, setSubCategoriesdropdown] = useState([]);
  console.log({ selectedModalCategory });

  // Pagination state
  const [modalData, setModalData] = useState({
    activityName: "",
    category: "",
    subcategory: "",
    color: "#6B7280",
    image: "/api/placeholder/40/40",
    isActive: true,
  });

  // Fetch activities on component mount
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
    fetchActivities();
  }, []);

  // useEffect(() => {
  //   if (!selectedCategory) {
  //     setSubCategoriesdropdown([]); // reset when category is cleared
  //     setSelectedSubCategory("");
  //     return;
  //   }

  //   const fetchSubCategoriesByCategory = async () => {
  //     try {
  //       let res;
  //       if (selectedModalCategory) {
  //         console.log({ selectedModalCategory });

  //         res = await authApi.get(
  //           `common/subCategory/${selectedModalCategory}`
  //         );
  //       } else {
  //         res = await authApi.get(`common/subCategory/${selectedCategory}`);
  //       }
  //       if (res.success) {
  //         setSubCategoriesdropdown(
  //           res.data.map((item) => ({
  //             id: item._id,
  //             name: item.name,
  //           }))
  //         );
  //       } else {
  //         toast.error(res.data.message || "Failed to fetch subcategories");
  //       }
  //     } catch (err) {
  //       console.error("Error fetching subcategories:", err);
  //       toast.error("Error fetching subcategories");
  //     }
  //   };

  //   fetchSubCategoriesByCategory();
  // }, [selectedCategory, selectedModalCategory]);

  useEffect(() => {
    if (!selectedCategory) {
      setSubCategoriesdropdown([]); // reset when category is cleared
      setSelectedSubCategory("");
      return;
    }

    const fetchSubCategoriesByCategory = async () => {
      try {
        const res = await authApi.get(`common/subCategory/${selectedCategory}`);

        if (res.success) {
          setSubCategoriesdropdown(
            res.data.map((item) => ({
              id: item._id,
              name: item.name,
            }))
          );
        } else {
          toast.error(res.data.message || "Failed to fetch subcategories");
        }
      } catch (err) {
        console.error("Error fetching subcategories:", err);
        toast.error("Error fetching subcategories");
      }
    };

    fetchSubCategoriesByCategory();
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedModalCategory) return;

    const fetchSubCategoriesByModalCategory = async () => {
      try {
        console.log({ selectedModalCategory });
        const res = await authApi.get(
          `common/subCategory/${selectedModalCategory}`
        );

        if (res.success) {
          setSubCategoriesdropdown(
            res.data.map((item) => ({
              id: item._id,
              name: item.name,
            }))
          );
        } else {
          toast.error(res.data.message || "Failed to fetch subcategories");
        }
      } catch (err) {
        console.error("Error fetching subcategories:", err);
        toast.error("Error fetching subcategories");
      }
    };

    fetchSubCategoriesByModalCategory();
  }, [selectedModalCategory]);

  const handleImageUploadSuccess = (imageKey, file) => {
    setImageFile(file);

    // Create a temporary preview URL
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setModalData((prev) => ({
        ...prev,
        image: previewUrl,
      }));
    }
  };
  const handleUploadStart = () => {
    setImageUploading(true);
  };
  const handleImageUploadError = (error) => {
    toast.error(error);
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

  // Extract categories for dropdown (main categories)
  // const categories = useMemo(() => {
  //   return (categoryData?.categories || []).map((item) => ({
  //     id: item._id || item.id,
  //     name: item.name,
  //   }));
  // }, [categoryData?.categories]);

  // Extract subcategories based on selected category
  const subCategories = useMemo(() => {
    const allSubCategories = categoryData?.subCategories || [];

    if (selectedCategory) {
      return allSubCategories
        .filter((subCat) => {
          const subCatCategoryId =
            subCat.categoryId?._id ||
            subCat.categoryId?.id ||
            subCat.categoryId;
          return subCatCategoryId === selectedCategory;
        })
        .map((item) => ({
          id: item._id || item.id,
          name: item.name,
        }));
    }

    return allSubCategories.map((item) => ({
      id: item._id || item.id,
      name: item.name,
      categoryId:
        item.categoryId?._id || item.categoryId?.id || item.categoryId,
    }));
  }, [categoryData?.subCategories, selectedCategory]);
  console.log({ activityData });

  // Mapped Activities (UI shape) with proper status handling
  const activities = useMemo(() => {
    return (activityData?.activities || []).map((item) => ({
      id: item._id || item.id,
      activityName: item.activityName,
      categoryId: item.category?._id || item.category?.id || item.category,
      categoryName: item.category?.name || "Unknown",
      subcategoryId:
        item.subcategory?._id || item.subcategory?.id || item.subcategory,
      subcategoryName: item.subcategory?.name || "N/A",
      defects: item.defects.length,
      image:
        item.image ||
        "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
      color: item.color || "#6B7280",
      // Proper status mapping - handle both status field and isActive boolean
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [activityData?.activities]);
  console.log("activites in ", activities);
  // Enhanced filtering with proper status handling
  // const filteredActivities = useMemo(() => {
  //   return activities.filter((activity) => {
  //     const matchesTab =
  //       activeTab === "Active" ? activity.isActive : !activity.isActive;
  //     const matchesSearch = activity.activityName
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     const matchesCategory = selectedCategory
  //       ? activity.categoryId === selectedCategory
  //       : true;
  //     const matchesSubCategory = selectedSubCategory
  //       ? activity.subcategoryId === selectedSubCategory
  //       : true;
  //     return (
  //       matchesTab && matchesSearch && matchesCategory && matchesSubCategory
  //     );
  //   });
  // }, [
  //   activities,
  //   activeTab,
  //   searchTerm,
  //   selectedCategory,
  //   selectedSubCategory,
  // ]);

  const filteredActivities = activities;

  // Pagination calculations
  const totalCount = filteredActivities.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedActivities = filteredActivities.slice(startIndex, endIndex);
  // console.log("paginatied activites", paginatedActivities);
  // console.log("filtered activies in hook", filteredActivities);

  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [
  //   activeTab,
  //   searchTerm,
  //   selectedCategory,
  //   selectedSubCategory,
  //   itemsPerPage,
  // ]);
  //
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Calculate active/inactive counts
  const activeCount = activities.filter((activity) => activity.isActive).length;
  const inactiveCount = activities.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingActivity(null);
    setImageFile(null);
    setModalData({
      activityName: "",
      category: selectedCategory || "",
      subcategory: selectedSubCategory || "",
      color: "#6B7280",
      image: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (activity) => {
    setEditingActivity(activity);
    setImageFile(null);
    setModalData({
      activityName: activity.activityName,
      category: activity.categoryId,
      subcategory: activity.subcategoryId,
      color: activity.color,
      image: activity.image,
      isActive: activity.isActive,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingActivity(null);
    setImageFile(null);
    setUploadedImageKey("");
    setPreviewUrl("");

    setModalData({
      activityName: "",
      category: "",
      subcategory: "",
      color: "#6B7280",
      image: "",
      isActive: true,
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
    if (!modalData.category) {
      toast.error("Please select a category");
      return;
    }
    const url = await handleUpload();
    console.log("url", url);

    if (!modalData.activityName.trim()) {
      toast.error("Activity name is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // If there's a new image file selected, upload it first
      let imageUrl = url || modalData.image;
      const activityData = {
        activityName: modalData.activityName.trim(),
        category: modalData.category,
        subcategory: modalData.subcategory,
        color: modalData.color,
        status: modalData.isActive ? "active" : "inactive",
        image: imageUrl,
      };
      // Check if we have a new image file to upload (not a base64 string or existing URL)
      if (imageFile && typeof imageFile === "object" && !uploadedImageKey) {
        try {
          setImageUploading(true);

          // Create a FormData object for the upload
          const formData = new FormData();
          formData.append("image", imageFile);

          // Upload the image to your server endpoint that handles S3 uploads
          const uploadResponse = await authApi.post(
            "upload/image",
            activityData
          );

          if (uploadResponse.success) {
            imageUrl = uploadResponse.data.imageUrl; // Or the key if you prefer to store just the key
          } else {
            toast.error("Failed to upload image");
            setLoading(false);
            setImageUploading(false);
            return;
          }
        } catch (uploadError) {
          console.error("Error uploading image:", uploadError);
          toast.error("Failed to upload image");
          setLoading(false);
          setImageUploading(false);
          return;
        } finally {
          setImageUploading(false);
        }
      } else if (uploadedImageKey) {
        // If we already have an uploaded image key, use it to construct the URL
        imageUrl = `${import.meta.env.VITE_ENDPOINT}/${
          import.meta.env.VITE_BUCKET_NAME
        }/${uploadedImageKey}`;
      }

      const result = editingActivity
        ? await updateActivity(editingActivity.id, activityData)
        : await addActivity(activityData);

      if (result.success) {
        closeModal();
        toast.success(
          editingActivity
            ? "Activity updated successfully"
            : "Activity added successfully"
        );
        // Refresh activities
        await fetchActivities();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving activity:", err);
      toast.error("Failed to save activity");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const activity = activities.find((act) => act.id === id);
    if (!activity) {
      toast.error("Activity not found");
      return;
    }

    // if (
    //   window.confirm(
    //     `Are you sure you want to delete "${activity.activityName}"?`
    //   )
    // ) {
    try {
      setLoading(true);
      const result = await deleteActivity(id);

      if (result.success) {
        toast.success("Activity deleted successfully");
        // Refresh activities
        await fetchActivities();
        // Adjust pagination if needed
        const newTotalCount = activities.length - 1;
        const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error(result.error || "Failed to delete activity");
      }
    } catch (err) {
      console.error("Error deleting activity:", err);
      toast.error("Failed to delete activity");
    } finally {
      setLoading(false);
    }
    // }
  };

  const toggleActive = async (id) => {
    const activity = activities.find((act) => act.id === id);
    if (!activity) {
      toast.error("Activity not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !activity.isActive;
      const updatedData = {
        activityName: activity.activityName,
        category: activity.categoryId,
        subcategory: activity.subcategoryId,
        color: activity.color,
        isActive: newStatus,
        status: newStatus ? "active" : "inactive",
        // Don't send image if it's not being updated
        ...(activity.image instanceof File && { image: activity.image }),
      };

      const result = await toggleStatus(id);

      if (result.success) {
        toast.success(
          `Activity ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh activities
        await fetchActivities();
      } else {
        toast.error(result.error || "Failed to update activity status");
      }
    } catch (err) {
      console.error("Error toggling activity status:", err);
      toast.error("Failed to update activity status");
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

    // If category changes, reset subcategory
    if (field === "category") {
      setModalData((prev) => ({ ...prev, subcategory: "" }));
    }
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
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm,
    selectedCategory,
    selectedSubCategory,
    isModalOpen,
    editingActivity,
    modalData,
    loading,
    error,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    // Computed values
    filteredActivities,
    totalCount,
    totalPages,
    total,
    activeCount,
    inactiveCount,
    categories,
    subCategories,
    subCategoriesdropdown,
    allActivities: activities,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
    setSelectedModalCategory,
    setSelectedSubCategory,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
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
    uploadedImageKey,
    handleImageUploadSuccess,
    handleUploadStart,
    handleImageUploadError,
    // Pagination helpers
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,

    // Utility functions
    clearSearch,
    resetFilters,
    searchTerm,
    searchLoading,
    setSearchTerm,
  };
};

export default useActivities;
