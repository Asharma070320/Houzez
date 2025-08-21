import { useState, useEffect } from "react";

import { useDefectContext } from "../contexts/DefectsContext";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";

const useDefect = () => {
  const ctx = useDefectContext();
  const currentPage = ctx.currentPage;
  const itemsPerPage = ctx.itemsPerPage;
  const setItemsPerPage = ctx.setItemsPerPage;

  const totalPages = ctx.totalPages;
  const setCurrentPage = ctx.setCurrentPage;
  // Use context data instead of dummy data
  const [defects, setDefects] = useState([]);
  const [activity, setActivity] = useState([]);

  const [activityId, setActivityId] = useState([]);

  const [activityName, setActivityName] = useState([]);
  const [rootCause, setRootCause] = useState([]);
  const [preventiveAction, setPreventiveAction] = useState([]);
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
        console.error("Error fetching activity:", err);
        toast.error("Failed to load activity");
      }
    };
    const getPreventiveAction = async () => {
      try {
        const response = await authApi.get(`preventiveAction/index`);
        console.log("getPreventiveAction", { response });

        setPreventiveAction(response.data);
      } catch (err) {
        console.error("Error fetching activity:", err);
        toast.error("Failed to load activity");
      }
    };

    getActivity();
    getRootCause();
    getPreventiveAction();
  }, []);

  console.log({ activity });

  // Update defects when context data changes
  useEffect(() => {
    if (ctx && ctx.data && Array.isArray(ctx.data)) {
      // Map context data to expected format for UI
      const mappedDefects = ctx.data.map((item) => ({
        id: item._id || item.id,
        _id: item._id,
        image:
          item.image ||
          "https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
        name: item.name,
        videoLink: item.videoLink || "",
        issueType: item.issueType || "",
        severity: item.severity || "",
        activityId: item._id,
        activityName: item.activityName,
        rootCauseId: item.rootCauseId,
        preventiveActionId: item.preventiveActionId,
        isActive: item.status === "active" ? true : false,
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
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDefect, setEditingDefect] = useState(null);
  const [modalData, setModalData] = useState({
    name: "",
    videoLink: "",
    activityId: "",
    issueType: [],
    severity: "Major",
    rootCauseId: "",
    preventiveActionId: "",
    image: "",
    // isActive: true,
  });

  console.log({ defects, activeTab }, "kkdutkkkdiiek");
  // Computed values
  const filteredDefects = defects.filter((defect) => {
    const matchesTab =
      activeTab === "Active" ? defect.isActive : !defect.isActive;
    const matchesSearch = defect.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    console.log({ matchesTab, matchesSearch }, "jjfjfjjfkfk");
    return matchesTab && matchesSearch;
  });

  // Pagination
  const totalCount = filteredDefects.length;
  // const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedDefects = filteredDefects.slice(startIndex, endIndex);

  const activeCount = defects.filter((defect) => defect.isActive).length;
  const inactiveCount = defects.filter((defect) => !defect.isActive).length;

  // Modal operations
  const openAddModal = () => {
    setEditingDefect(null);
    setModalData({
      name: "",
      videoLink: "",
      activityId: "",
      issueType: [],
      severity: "Major",
      rootCauseId: "",
      preventiveActionId: "",
      image: "",
      // isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = async (defect) => {
    setEditingDefect(defect);

    // Fetch complete defect data for editing
    const result = await ctx.getDefect(defect._id || defect.id);
    if (result.success) {
      const defectData = result.data;
      setModalData({
        name: defectData?.name || "",
        videoLink: defectData?.videoLink || "",
        activityId: defectData?.activityId || "",
        issueType: Array.isArray(defectData?.issueType)
          ? defectData?.issueType
          : [defectData?.issueType].filter(Boolean),
        severity: defectData?.severity || "Major",
        rootCauseId: defectData?.rootCauseId || "",
        preventiveActionId: defectData?.preventiveActionId || "",
        image: defectData?.image || "",
        // isActive: defectData?.isActive,
      });
    } else {
      // Fallback to current defect data
      setModalData({
        name: defect.name || "",
        videoLink: defect.videoLink || "",
        activityId: defect.activityId || "",
        issueType: Array.isArray(defect.issueType)
          ? defect.issueType
          : [defect.issueType].filter(Boolean),
        severity: defect.severity || "Major",
        rootCauseId: defect.rootCauseId || "",
        preventiveActionId: defect.preventiveActionId || "",
        image: defect.image || "",
        // isActive: defect.isActive,
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDefect(null);
  };

  // CRUD operations using context
  const handleSave = async () => {
    if (!modalData.name.trim()) {
      return;
    }

    // Prepare data for API
    const defectData = {
      ...modalData,
      issueType: Array.isArray(modalData.issueType)
        ? modalData.issueType.join(", ")
        : modalData.issueType,
    };

    let result;
    if (editingDefect) {
      // Update existing defect
      result = await ctx.updateDefect(
        editingDefect._id || editingDefect.id,
        defectData
      );
    } else {
      // Add new defect
      result = await ctx.addDefect(defectData);
    }

    if (result.success) {
      closeModal();
    }
    // Error handling is done in context
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this defect?")) {
      await ctx.deleteDefect(id);
    }
  };

  // const toggleActive = async (defect) => {
  //   const updatedData = {
  //     ...defect,
  //     isActive: !defect.isActive,
  //     status: !defect.isActive ? "active" : "inactive",
  //   };
  //   await ctx.updateDefect(defect._id || defect.id, updatedData);
  // };

  // Modal data handlers
  console.log("defects", defects);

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
    defects: paginatedDefects,
    allDefects: defects,
    activeTab,
    searchTerm,
    isModalOpen,
    editingDefect,
    modalData,
    currentPage,
    itemsPerPage,
    activity,
    preventiveAction,
    rootCause,

    // Context state
    loading: ctx?.loading || false,
    error: ctx?.error || null,

    // Computed values
    filteredCategories: paginatedDefects, // For backward compatibility with existing UI
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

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
    handleModalDataChange,
    handleImageUpload,
    handleIssueTypeChange,
    setModalData,

    // Context functions
    retryFetch: ctx?.retryFetch,
    clearError: ctx?.clearError,
  };
};

export default useDefect;
