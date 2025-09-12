import { useState, useEffect, useMemo } from "react";
import { useDefectContext } from "../contexts/DefectsContext";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const useDefect = () => {
  const ctx = useDefectContext();
  const currentPage = ctx.currentPage;
  const itemsPerPage = ctx.itemsPerPage;
  const totalPages = ctx.totalPages;
  const setTotalPages = ctx.setTotalPages;
  const setCurrentPage = ctx.setCurrentPage;
  const setItemsPerPage = ctx.setItemsPerPage;
  const total = ctx.total;
  const searchTerm = ctx.searchTerm;
  const setSearchTerm = ctx.setSearchTerm;
  const statusFilter = ctx.statusFilter;
  const setStatusFilter = ctx.setStatusFilter;
  const searchLoading = ctx.searchLoading;
  const activitiesData = ctx.activitiesData;
  const setSelectedActivity = ctx.setSelectedActivity;
  const selectedActivity = ctx.selectedActivity;

  console.log("AS----->>", { searchTerm, statusFilter, searchLoading });

  const [modalData, setModalData] = useState({
    name: "",
    videoLink: "",
    activityId: "",
    issueType: "",
    severity: "",
    rootCauseId: "",
    preventiveActionId: "",
    image: "",
    isActive: true,
  });

  console.log({ modalData });

  // Local pagination state (separate from context for client-side pagination)

  // Use context data instead of dummy data
  const [defects, setDefects] = useState([]);

  const [file, setFile] = useState(null);
  const [activity, setActivity] = useState([]);

  const [activityId, setActivityId] = useState([]);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  console.log({ previewUrl });

  const [activityName, setActivityName] = useState([]);
  const [rootCause, setRootCause] = useState([]);
  const [preventiveAction, setPreventiveAction] = useState([]);
  const handleUploadSuccess = (imageKey, file) => {
    setUploadedImageUrl(imageKey);

    setImageFile(file);
    setImageUploading(false);
    setModalData((prev) => ({ ...prev, image: imageKey }));
    // toast.success("Image uploaded successfully to S3");
  };

  const handleUploadError = (errorMessage) => {
    setImageUploading(false);
    toast.error(errorMessage);
  };

  const handleUploadStart = () => {
    setImageUploading(true);
  };

  const activities = useMemo(() => {
    return (activitiesData || []).map((item) => ({
      id: item._id || item.id,
      name: item.activityName,
    }));
  }, [activitiesData]);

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

  useEffect(() => {
    const getActivity = async () => {
      try {
        const response = await authApi.get(`activity/index`);
        console.log({ response });
        setActivity(response.data);
      } catch (err) {
        console.error("Error fetching activity:", err);
        toast.error("Failed to load activity");
      }
    };
    console.log("activityactivity", { activity });

    console.log("activityId", activityId);
    console.log("activityName", activityName);

    const getRootCause = async () => {
      try {
        const response = await authApi.get(`rootCause/index`);
        console.log("getRootCause", { response });
        setRootCause(response.data);
      } catch (err) {
        console.error("Error fetching rootCause:", err);
        toast.error("Failed to load root cause");
      }
    };

    const getPreventiveAction = async () => {
      try {
        const response = await authApi.get(`preventiveAction/index`);
        console.log("getPreventiveAction", { response });
        setPreventiveAction(response.data);
      } catch (err) {
        console.error("Error fetching preventiveAction:", err);
        toast.error("Failed to load preventive action");
      }
    };

    getActivity();
    getRootCause();
    getPreventiveAction();
  }, []);

  // Update defects when context data changes
  useEffect(() => {
    if (ctx && ctx.data && Array.isArray(ctx.data)) {
      // Map context data to expected format for UI
      const mappedDefects = ctx.data.map((item) => ({
        id: item._id || item.id,
        _id: item._id,
        image: item.image || null,
        name: item.name,
        videoLink: item.videoLink || "",
        issueType: item.issueType || "",
        severity: item.severity || "",
        // extract only IDs or names
        activityId: item.activityId?._id || item.activityId,
        activityName: item.activityId?.activityName || "",
        rootCauseId: item.rootCauseId?._id || item.rootCauseId,
        rootCauseName: item.rootCauseId?.rootCauseName || "",
        preventiveActionId:
          item.preventiveActionId?._id || item.preventiveActionId,
        preventiveActionName:
          item.preventiveActionId?.preventiveActionName || "",
        isActive: item.status === "active",
        status: item.status || (item.isActive ? "active" : "inactive"),
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        __v: item.__v,
      }));

      console.log("ctx.data", ctx.data);
      setDefects(mappedDefects);
    }
  }, [ctx?.data]);

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  // const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDefect, setEditingDefect] = useState(null);

  // Computed values - Apply filtering first
  // const filteredDefects = defects.filter((defect) => {
  //   const matchesTab =
  //     activeTab === "Active" ? defect.isActive : !defect.isActive;
  //   const matchesSearch = defect.name
  //     .toLowerCase()
  //     .includes(searchTerm.toLowerCase());
  //   return matchesTab && matchesSearch;
  // });

  const filteredDefects = defects;

  // Calculate pagination based on filtered results
  const totalCount = filteredDefects.length;

  //
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Apply pagination to filtered results

  // const paginatedDefects = filteredDefects.slice(startIndex, endIndex);

  const activeCount = defects.filter((defect) => defect.isActive).length;
  const inactiveCount = defects.filter((defect) => !defect.isActive).length;

  // Modal operations
  const openAddModal = () => {
    setEditingDefect(null);
    setImageFile();
    setUploadedImageUrl("");
    setModalData({
      name: "",
      videoLink: "",
      activityId: "",
      issueType: "",
      severity: "",
      rootCauseId: "",
      preventiveActionId: "",
      image: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };
  const openEditModal = async (defect) => {
    console.log({ defect });

    setEditingDefect(defect);
    setImageFile(null);
    setUploadedImageUrl("");

    // Fetch complete defect data for editing
    const result = await ctx.getDefect(defect._id || defect.id);
    console.log({ result });

    if (result.success) {
      const defectData = result.data;
      console.log("defectData", defectData.issueType);

      // Handle issueType conversion - if it's a string, split it into array
      let issueTypeArray = [];
      if (typeof defectData.issueType === "string") {
        // Split by comma and trim each value
        issueTypeArray = defectData.issueType
          .split(",")
          .map((item) => item.trim());
      } else if (Array.isArray(defectData.issueType)) {
        issueTypeArray = defectData.issueType;
      }

      setModalData({
        name: defectData.name || "",
        videoLink: defectData.videoLink || "",
        activityId: defectData.activityId?._id || "",
        issueType: defectData.issueType,
        severity: defectData.severity || "Major",
        rootCauseId: defectData.rootCauseId?._id || "",
        preventiveActionId: defectData.preventiveActionId?._id || "",
        image: defectData.image || "",
        isActive: defectData.isActive,
      });
    } else {
      // Fallback to current defect data - also handle string conversion
      let issueTypeArray = [];
      if (typeof defect.issueType === "string") {
        issueTypeArray = defect.issueType.split(",").map((item) => item.trim());
      } else if (Array.isArray(defect.issueType)) {
        issueTypeArray = defect.issueType;
      }

      setModalData({
        name: defect.name || "",
        videoLink: defect.videoLink || "",
        activityId: defect.activityId || "",
        issueType: defect.issueType || "",
        severity: defect.severity || "Major",
        rootCauseId: defect.rootCauseId || "",
        preventiveActionId: defect.preventiveActionId || "",
        image: defect.image || "",
        isActive: defect.isActive,
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDefect(null);
    setImageFile("");
    setUploadedImageUrl("");
    setImageUploading(false);
    setPreviewUrl("");
    setModalData({
      name: "",
      videoLink: "",
      activityId: "",
      issueType: "",
      severity: "",
      rootCauseId: "",
      preventiveActionId: "",
      image: "",
      isActive: true,
    });
    setIsModalOpen(false);
  };

  // CRUD operations using context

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

  const handleSave = async () => {
    if (!modalData.name.trim()) {
      toast.error("Defect name is required");
      return;
    }

    const url = await handleUpload();
    console.log("url", url);

    // Use uploaded image key if available, otherwise use existing image
    const finalImage = url || modalData.image;

    // Prepare data for API
    const defectData = {
      ...modalData,
      image: finalImage,
      issueType: Array.isArray(modalData.issueType)
        ? modalData.issueType.join(", ")
        : modalData.issueType,
    };

    let result;
    if (editingDefect) {
      // Update existing defect
      console.log({ editingDefect });

      result = await ctx.updateDefect(
        editingDefect._id || editingDefect.id,
        defectData
      );
    } else {
      // Add new defect
      result = await ctx.addDefect(defectData);
    }

    if (result.success) {
      // toast.success("Defect Added");
      closeModal();
      toast.success(
        editingDefect
          ? "Defect updated successfully"
          : "Defect added successfully"
      );
    }
  };

  const handleDelete = async (id) => {
    // if (window.confirm("Are you sure you want to delete this defect?")) {
    // }
    await ctx.deleteDefect(id);
    toast.success("Delete Successfully");
  };

  const toggleActive = async (id) => {
    const defect = defects.find((item) => item.id === id);
    console.log("defects", defect);

    if (!defect) {
      toast.error("Defect not found");
      return;
    }

    try {
      ctx.setLoading?.(true);
      const newStatus = !defect.isActive;

      const updatedData = {
        ...defect,
        status: newStatus ? "active" : "inactive",
        isActive: newStatus,
      };

      // Assuming you have ctx.toggleStatus like in checklist
      const result = await ctx.toggleStatus(id);
      console.log({ updatedData });
      if (result.success) {
        toast.success(
          `Defect ${newStatus ? "activated" : "deactivated"} successfully`
        );

        // Refresh list if context provides fetch function
        if (ctx.fetchDefects) {
          await ctx.fetchDefects();
        }
      } else {
        toast.error(result.error || "Failed to update defect status");
      }
    } catch (err) {
      console.error("Error toggling defect status:", err);
      toast.error("Failed to update defect status");
    } finally {
      ctx.setLoading?.(false);
    }
  };

  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  const handleModalDataChange = (updates) => {
    setModalData((prev) => ({ ...prev, ...updates }));
  };

  // Image upload handler
  // const handleImageUpload = (event) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     // Validate file type
  //     const validTypes = [
  //       "image/jpeg",
  //       "image/jpg",
  //       "image/png",
  //       "image/gif",
  //       "image/webp",
  //     ];
  //     if (!validTypes.includes(file.type)) {
  //       alert("Please select a valid image file (JPEG, PNG, GIF, WebP)");
  //       return;
  //     }

  //     // Validate file size (max 5MB)
  //     const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  //     if (file.size > maxSize) {
  //       alert("Please select an image smaller than 5MB");
  //       return;
  //     }

  //     // Store the actual file for upload and create URL for preview
  //     setModalData((prev) => ({
  //       ...prev,
  //       image: file,
  //       imagePreview: URL.createObjectURL(file),
  //     }));
  //   }
  // };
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

      // Store the actual file for upload and create URL for preview
      setModalData((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
      }));
    }
  };

  // Handle issue type checkboxes
  const handleIssueTypeChange = (type, checked) => {
    setModalData((prev) => {
      const currentTypes = Array.isArray(prev.issueType) ? prev.issueType : [];
      if (checked) {
        return {
          ...prev,
          issueType: [...currentTypes.filter((t) => t !== type), type],
        };
      } else {
        return {
          ...prev,
          issueType: currentTypes.filter((t) => t !== type),
        };
      }
    });
  };

  return {
    // State
    defects,
    allDefects: defects,
    activeTab,
    searchTerm,
    isModalOpen,
    editingDefect,
    modalData,
    total,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    activity,
    preventiveAction,
    rootCause,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,

    // Context state
    loading: ctx?.loading || false,
    error: ctx?.error || null,

    // Computed values
    filteredCategories: filteredDefects, // For backward compatibility with existing UI
    totalCount,
    activeCount,
    inactiveCount,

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
    handleIssueTypeChange,
    setModalData,
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    imageUploading,
    uploadedImageUrl,
    // Context functions
    retryFetch: ctx?.retryFetch,
    clearError: ctx?.clearError,

    //
    searchTerm,
    searchLoading,
    setSearchTerm,
    activities,
    setSelectedActivity,
    selectedActivity,
  };
};

export default useDefect;
