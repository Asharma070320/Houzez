import { useState, useMemo, useEffect } from "react";
import { GetFloorLayoutCtx } from "../contexts/FloorLayoutContext";
import toast from "react-hot-toast";
import { useChecklistContext } from "../contexts/ChecklistContext";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const useFloorLayouts = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addFloorLayout,
    updateFloorLayout,
    deleteFloorLayout,
    fetchFloorLayouts,
    toggleStatus,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    total,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading, //
  } = GetFloorLayoutCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChecklistModalOpen, setIsChecklistModalOpen] = useState(false);
  const [editingLayout, setEditingLayout] = useState(null);
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // Pagination state

  const [modalData, setModalData] = useState({
    name: "",
    type: "residential",
    description: "",
    checklist_ids: [],
    image: "",
    status: true,
  });

  // Fetch floor layouts on component mount
  useEffect(() => {
    fetchFloorLayouts();
  }, []);

  const { checklists } = useChecklistContext();
  console.log(checklists, "AsCheck");

  // Helper function to normalize checklist IDs
  const normalizeChecklistIds = (checklistIds) => {
    if (!Array.isArray(checklistIds)) return [];
    return checklistIds
      .map((id) => (typeof id === "object" && id._id ? id._id : id))
      .filter((id) => typeof id === "string");
  };
  const handleUploadSuccess = (imageKey, file) => {
    setUploadedImageUrl(imageKey);
    const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageKey}`;
    setImageFile(file);
    setImageUploading(false);
    setModalData((prev) => ({ ...prev, image: fullUrl }));
    // toast.success("Image uploaded successfully to S3");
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
  // Mapped Floor Layouts (UI shape)
  const floorLayouts = useMemo(() => {
    console.log("inside hook floor data", data.floorLayouts);
    return (data?.floorLayouts || []).map((item) => ({
      id: item._id || item.id,
      name: item.name || "",
      type: item.type || "residential",
      description: item.description || "",
      checklist_ids: normalizeChecklistIds(item.checklist_ids || []),
      assignedChecklist: normalizeChecklistIds(item.checklist_ids || []).length,
      isActive: item.status === true || item.status === "active",
      image: item.image || null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data?.floorLayouts]);

  // Filtering

  // const filteredLayouts = useMemo(() => {
  //   return floorLayouts.filter((layout) => {
  //     const matchesTab =
  //       activeTab === "Active" ? layout.isActive : !layout.isActive;
  //     const matchesSearch = layout.name
  //       .toLowerCase()
  //       .includes(searchTerm.toLowerCase());
  //     return matchesTab && matchesSearch;
  //   });
  // }, [floorLayouts, activeTab, searchTerm]);

  const filteredLayouts = floorLayouts;

  // Pagination calculations
  const totalCount = filteredLayouts.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedLayouts = filteredLayouts.slice(startIndex, endIndex);
  // const activeCount = filteredLayouts.filter(
  //   (layout) => layout.isActive
  // ).length;
  // console.log("active count", activeCount);
  // const inactiveCount = filteredLayouts.length - activeCount;

  //
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  const activeCount = floorLayouts.filter((layout) => layout.isActive).length;
  console.log("floorLayouts.length", floorLayouts.length);

  const inactiveCount = floorLayouts.length - activeCount;
  // Reset to first page when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, itemsPerPage]);

  // Modal operations
  const openAddModal = () => {
    setEditingLayout(null);
    setImageFile(null);
    setUploadedImageUrl("");
    setModalData({
      name: "",
      type: "residential",
      description: "",
      checklist_ids: [],
      image: "",
      status: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (layout) => {
    setEditingLayout(layout);
    setImageFile(null);
    setUploadedImageUrl("");

    // Find the original layout data from the context
    const originalLayout = (data?.floorLayouts || []).find(
      (item) => (item._id || item.id) === layout.id
    );

    console.log("Original layout for edit:", originalLayout);

    setModalData({
      name: layout.name,
      type: layout.type,
      description: layout.description,
      // Normalize checklist_ids to ensure they are clean string IDs
      checklist_ids: normalizeChecklistIds(
        originalLayout?.checklist_ids || layout.checklist_ids || []
      ),
      image: layout.image || "",
      status: layout.isActive,
    });
    setIsModalOpen(true);
  };

  // Update the closeModal function

  const openChecklistModal = (layout) => {
    console.log("hook checklist check", layout, data);

    // Find the original layout with checklist data from the API response
    const originalLayout = (data?.floorLayouts || []).find(
      (item) => (item._id || item.id) === layout.id
    );
    console.log("original layout", originalLayout);
    setSelectedLayout(originalLayout || layout);
    setIsChecklistModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingLayout(null);
    setImageFile("");
    setUploadedImageUrl("");
    setImageUploading(false);
    setPreviewUrl("");

    setModalData({
      name: "",
      type: "residential",
      description: "",
      checklist_ids: [],
      image: "",
      status: true,
    });
  };

  const closeChecklistModal = () => {
    setIsChecklistModalOpen(false);
    setSelectedLayout(null);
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

  // CRUD Operations
  const handleSave = async () => {
    try {
      if (!modalData.name.trim()) {
        alert("Please enter a layout name");
        return;
      }
      const url = await handleUpload();
      console.log("url", url);

      console.log("Modal data before save:", modalData);

      // Ensure checklist_ids is properly normalized
      const normalizedChecklistIds = normalizeChecklistIds(
        modalData.checklist_ids
      );

      // Convert boolean status to string format expected by API
      const statusString = modalData.status ? "active" : "inactive";

      // Use uploaded image key if available, otherwise use existing image
      const finalImage = url || modalData.image;

      // Create the layout data object
      const layoutData = {
        name: modalData.name.trim(),
        type: modalData.type,
        description: modalData.description.trim(),
        checklist_ids: normalizedChecklistIds,
        status: statusString, // Use string format
        image: finalImage, // Use the image key
      };

      console.log("Layout data to send:", layoutData);

      const res = editingLayout
        ? await updateFloorLayout(editingLayout.id, layoutData)
        : await addFloorLayout(layoutData);

      if (res.success) {
        closeModal();
        // Show success message if needed
        console.log(res.message || "Operation successful");
        toast.success(
          editingLayout
            ? "Layout updated successfully"
            : "Layout added successfully"
        );
      } else {
        setError(res.error);
        toast.error(res.error || "Operation failed");
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  // Helper function to convert File to base64
  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleDelete = async (id) => {
    // if (window.confirm("Are you sure you want to delete this floor layout?")) {
    const res = await deleteFloorLayout(id);
    if (!res.success) {
      alert(res.error || "Failed to delete floor layout");
    } else {
      toast.success("Deleted Successfully");
    }
    // }
  };

  // const toggleActive = async (id) => {
  //   const layout = floorLayouts.find((layout) => layout.id === id);
  //   if (!layout) return;

  //   const res = await toggleStatus(id);
  //   console.log("res", res);

  //   if (!res.success) {
  //     toast.error(result.error || "Failed to update category status");
  //   } else {
  //     toast.success(`Activated successfully`);
  //   }
  // };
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

  const toggleActive = async (id) => {
    const layout = floorLayouts.find((layout) => layout.id === id);
    if (!layout) {
      toast.error("Layout not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !layout.isActive;
      const statusString = newStatus ? "active" : "inactive"; // Convert to string

      const result = await toggleStatus(id, statusString); // Pass status string

      if (result.success) {
        toast.success(
          `Layout ${newStatus ? "activated" : "deactivated"} successfully`
        );
      } else {
        toast.error(result.error || "Failed to update layout status");
      }
    } catch (err) {
      console.error("Error toggling layout status:", err);
      toast.error("Failed to update layout status");
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get type display name
  const getTypeDisplayName = (type) => {
    const typeMap = {
      residential: "Residential",
      commercial: "Commercial",
      industrial: "Industrial",
      other: "Other",
    };
    return typeMap[type] || type;
  };

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    isChecklistModalOpen,
    editingLayout,
    modalData,
    selectedLayout,
    loading,
    error,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    checklists,
    total,

    // Computed values
    filteredLayouts,
    totalCount,
    // paginatedLayouts,

    // State setters
    setActiveTab,
    setSearchTerm,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    // Modal operations
    openAddModal,
    openEditModal,
    openChecklistModal,
    closeModal,
    closeChecklistModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,
    handleImageUpload,
    // Helper functions
    getTypeDisplayName,
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    imageUploading,
    uploadedImageUrl,
    // Active and inactive counts
    activeCount,
    inactiveCount,

    // Modal data handlers
    updateModalData: (field, value) => {
      setModalData((prev) => {
        const updated = { ...prev, [field]: value };
        console.log("Updated modal data:", updated);
        return updated;
      });
    },
    searchTerm,
    searchLoading,
    setSearchTerm,
  };
};

export default useFloorLayouts;
