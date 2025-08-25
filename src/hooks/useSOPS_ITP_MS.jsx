import { useState, useMemo, useEffect } from "react";
import { useSopsItpMsContext } from "../contexts/SopsItpMsContext";
import { toast } from "react-hot-toast";
import { GetActivityCtx } from "../contexts/ActivityContext";

const useSOPS_ITP_MS = () => {
  const {
    sopsData,
    categories,
    subCategories,
    activities,
    checklists,
    loading,
    error,
    setLoading,
    setError,
    addWMS,
    updateWMS,
    deleteWMS,
    toggleWMSStatus,
    fetchSopsData,
    fetchSubCategories, // Now takes categoryId parameter
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    total,
    wmsId,
    wmsid,
  } = useSopsItpMsContext();
  console.log({wmsId});
  
  const {data} = GetActivityCtx();
  console.log(sopsData,"gggg");

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [selectedDocType, setSelectedDocType] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWMS, setEditingWMS] = useState(null);

  const [modalData, setModalData] = useState({
    docType: "SOP",
    wmsId: "",
    revisionNo: "Rev-0",
    categoryId: "",
    subcategoryId: "",
    activityId: "",
    activityTitle: "",
    description: "",
    sequence: "",
    equipmentUsed: "",
    materialUsed: "",
    manPowerUsed: "",
    qaMeasures: "",
    safetyMeasures: "",
    reference: "",
    checklistIds: [],
    videoLink: "",
    emergencyProcedure: "",
    status: "under_review"
  });

  // Fetch data on component mount
  useEffect(() => {
    fetchSopsData();
  }, []);

  // Fetch subcategories when category filter changes
  useEffect(() => {
    if (selectedCategory) {
      fetchSubCategories(selectedCategory);
    } else {
      // Clear subcategories if no category is selected
      setSelectedSubCategory("");
    }
  }, [selectedCategory]);

  // Fetch subcategories when modal category changes
  useEffect(() => {
    if (modalData.categoryId) {
      fetchSubCategories(modalData.categoryId);
    }
  }, [modalData.categoryId]);

  // Transform categories for dropdown
  const categoriesOptions = useMemo(() => {
    return (categories || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [categories]);

  // Transform subcategories for dropdown - no longer filtered here
  const subCategoriesOptions = useMemo(() => {
    return (subCategories || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
      categoryId: item.categoryId?._id || item.categoryId?.id || item.categoryId,
    }));
  }, [subCategories]);

  // Transform checklists for dropdown
  const checklistsOptions = useMemo(() => {
    return (checklists || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [checklists]);

  // Document type options
  const docTypeOptions = [
    { value: "SOP", label: "SOP" },
    { value: "ITP", label: "ITP" },
    { value: "MS", label: "Method Statement" },
    { value: "OTHER", label: "Other"}
  ];

  // Status options
  const statusOptions = [
    { value: "approved", label: "Approved" },
    { value: "under_review", label: "Under Review" },
    { value: "draft", label: "Draft" },
    { value: "rejected", label: "Rejected" }
  ];

  // Mapped WMS data
//   const wmsData = useMemo(() => {
//     return (sopsData || []).map((item) => ({
//       id: item._id || item.id,
//       docType: item.docType || "SOP",
//       wmsId: item.wmsId || "",
//       creationDate: item.creationDate,
//       revisionNo: item.revisionNo || "Rev-0",
//       categoryId: item.categoryId?._id || item.categoryId?.id || item.categoryId,
//       categoryName: item.categoryId?.name || "Unknown Category",
//       subcategoryId: item.subcategoryId?._id || item.subcategoryId?.id || item.subcategoryId,
//       subcategoryName: item.subcategoryId?.name || "Unknown Subcategory",
//       activityId: item.activityId?._id || item.activityId?.id || item.activityId,
//       activityName: item.activityId?.name || "Unknown Activity",
//       activityTitle: item.activityTitle || "",
//       description: item.description || "",
//       sequence: item.sequence || "",
//       equipmentUsed: item.equipmentUsed || "",
//       materialUsed: item.materialUsed || "",
//       manPowerUsed: item.manPowerUsed || "",
//       qaMeasures: item.qaMeasures || "",
//       safetyMeasures: item.safetyMeasures || "",
//       reference: item.reference || "",
//       referenceDocs: item.referenceDocs || [],
//       checklistIds: item.checklistIds || [],
//       checklistNames: (item.checklistIds || []).map(id => {
//         const checklist = checklists.find(c => (c._id || c.id) === id);
//         return checklist ? checklist.name : "";
//       }).filter(name => name),
//       otherDocs: item.otherDocs || [],
//       videoLink: item.videoLink || "",
//       emergencyProcedure: item.emergencyProcedure || "",
//       status: item.status || "under_review",
//       isActive: !item.deletedAt,
//       createdAt: item.createdAt,
//       updatedAt: item.updatedAt,
//     }));
//   }, [sopsData, checklists]);

// In useSOPS_ITP_MS.js, replace the wmsData useMemo with this:

const wmsData = useMemo(() => {
  return (sopsData || []).map((item) => ({
    id: item._id || item.id,
    docType: item.docType || "SOP",
    wmsId: item.wmsId || "",
    creationDate: item.creationDate,
    revisionNo: item.revisionNo || "Rev-0",
    
    // Fixed: Handle both nested object structure and direct ID structure
    categoryId: item.categoryId?._id || item.categoryId?.id || item.categoryId || item.category?._id || item.category?.id,
    categoryName: item.categoryId?.name || item.category?.name || "Unknown Category",
    
    subcategoryId: item.subcategoryId?._id || item.subcategoryId?.id || item.subcategoryId || item.subcategory?._id || item.subcategory?.id,
    subcategoryName: item.subcategoryId?.name || item.subcategory?.name || "Unknown Subcategory",
    
    activityId: item.activityId?._id || item.activityId?.id || item.activityId,
    activityName: item.activityId?.name || item.activityId?.activityName || "Unknown Activity",
    activityTitle: item.activityTitle || "",
    description: item.description || "",
    sequence: item.sequence || "",
    equipmentUsed: item.equipmentUsed || "",
    materialUsed: item.materialUsed || "",
    manPowerUsed: item.manPowerUsed || "",
    qaMeasures: item.qaMeasures || "",
    safetyMeasures: item.safetyMeasures || "",
    reference: item.reference || "",
    referenceDocs: item.referenceDocs || [],
    checklistIds: item.checklistIds || [],
    checklistNames: (item.checklistIds || []).map(id => {
      const checklist = checklists.find(c => (c._id || c.id) === id);
      return checklist ? checklist.name : "";
    }).filter(name => name),
    otherDocs: item.otherDocs || [],
    videoLink: item.videoLink || "",
    emergencyProcedure: item.emergencyProcedure || "",
    status: item.status || "under_review",
    isActive: !item.deletedAt,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  }));
}, [sopsData, checklists]);

  // Enhanced filtering
  const filteredWMSData = useMemo(() => {
    return wmsData.filter((wms) => {
      const matchesTab = activeTab === "Active" ? wms.isActive : !wms.isActive;
      const matchesSearch = 
        wms.wmsId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wms.activityTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wms.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory ? wms.categoryId === selectedCategory : true;
      const matchesSubCategory = selectedSubCategory ? wms.subcategoryId === selectedSubCategory : true;
      const matchesActivity = selectedActivity ? wms.activityId === selectedActivity : true;
      const matchesDocType = selectedDocType ? wms.docType === selectedDocType : true;
      const matchesStatus = selectedStatus ? wms.status === selectedStatus : true;

      return (
        matchesTab && matchesSearch && matchesCategory && matchesSubCategory && 
        matchesActivity && matchesDocType && matchesStatus
      );
    });
  }, [
    wmsData,
    activeTab,
    searchTerm,
    selectedCategory,
    selectedSubCategory,
    selectedActivity,
    selectedDocType,
    selectedStatus
  ]);

  // Pagination calculations
  const totalCount = filteredWMSData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedWMSData = filteredWMSData.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    activeTab,
    searchTerm,
    selectedCategory,
    selectedSubCategory,
    selectedActivity,
    selectedDocType,
    selectedStatus,
    itemsPerPage,
  ]);

  // Calculate active/inactive counts
  const activeCount = wmsData.filter((wms) => wms.isActive).length;
  const inactiveCount = wmsData.length - activeCount;

  // Filter subcategories when category changes in modal
  const availableSubCategories = useMemo(() => {
    return subCategoriesOptions; // No filtering needed as API returns category-specific data
  }, [subCategoriesOptions]);

  // Modal operations
//   const openAddModal = () => {
//     setEditingWMS(null);
//     setModalData({
//       docType: "SOP",
//       wmsId: wmsid,
//       revisionNo: "Rev-0",
//       categoryId: selectedCategory || "",
//       subcategoryId: "",
//       activityId: "",
//       activityTitle: "",
//       description: "",
//       sequence: "",
//       equipmentUsed: "",
//       materialUsed: "",
//       manPowerUsed: "",
//       qaMeasures: "",
//       safetyMeasures: "",
//       reference: "",
//       checklistIds: [],
//       videoLink: "",
//       emergencyProcedure: "",
//       status: "under_review"
//     });
//     setIsModalOpen(true);
//   };

  // In useSOPS_ITP_MS.js, update the openAddModal function:

const openAddModal = async () => {
  setEditingWMS(null);
  
  // Fetch new WMS ID when opening add modal
  try {
    const response = await authApi.get("wms/id");
    const newWmsId = response.data || "";
    
    setModalData({
      docType: "SOP",
      wmsId: newWmsId, // Auto-generated ID
      revisionNo: "Rev-0",
      categoryId: selectedCategory || "",
      subcategoryId: "",
      activityId: "",
      activityTitle: "",
      description: "",
      sequence: "",
      equipmentUsed: "",
      materialUsed: "",
      manPowerUsed: "",
      qaMeasures: "",
      safetyMeasures: "",
      reference: "",
      checklistIds: [],
      videoLink: "",
      emergencyProcedure: "",
      status: "under_review"
    });
  } catch (error) {
    console.error("Error fetching WMS ID:", error);
    // Fallback to empty or use existing wmsid from context
    setModalData({
      docType: "SOP",
      wmsId: wmsid || "",
      revisionNo: "Rev-0",
      categoryId: selectedCategory || "",
      subcategoryId: "",
      activityId: "",
      activityTitle: "",
      description: "",
      sequence: "",
      equipmentUsed: "",
      materialUsed: "",
      manPowerUsed: "",
      qaMeasures: "",
      safetyMeasures: "",
      reference: "",
      checklistIds: [],
      videoLink: "",
      emergencyProcedure: "",
      status: "under_review"
    });
  }
  
  setIsModalOpen(true);
};

  const openEditModal = async (wms) => {
    console.log({wms},"amans");
    
    setEditingWMS(wms);
    
    // Fetch subcategories for the selected category first
    if (wms.categoryId) {
      await fetchSubCategories(wms.categoryId);
    }
    
    setModalData({
      docType: wms.docType,
      wmsId: wms.wmsId,
      revisionNo: wms.revisionNo,
      categoryId: wms.categoryId,
      subcategoryId: wms.subcategoryId,
      activityId: wms.activityId,
      activityTitle: wms.activityTitle,
      description: wms.description,
      sequence: wms.sequence,
      equipmentUsed: wms.equipmentUsed,
      materialUsed: wms.materialUsed,
      manPowerUsed: wms.manPowerUsed,
      qaMeasures: wms.qaMeasures,
      safetyMeasures: wms.safetyMeasures,
      reference: wms.reference,
      checklistIds: wms.checklistIds,
      videoLink: wms.videoLink,
      emergencyProcedure: wms.emergencyProcedure,
      status: wms.status
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingWMS(null);
    setModalData({
      docType: "SOP",
      wmsId: "",
      revisionNo: "Rev-0",
      categoryId: "",
      subcategoryId: "",
      activityId: "",
      activityTitle: "",
      description: "",
      sequence: "",
      equipmentUsed: "",
      materialUsed: "",
      manPowerUsed: "",
      qaMeasures: "",
      safetyMeasures: "",
      reference: "",
      checklistIds: [],
      videoLink: "",
      emergencyProcedure: "",
      status: "under_review"
    });
  };
  console.log({modalData});
  

  // Enhanced CRUD operations
  const handleSave = async () => {
    if (!modalData.categoryId) {
      toast.error("Please select a category");
      return;
    }

    if (!modalData.subcategoryId) {
      toast.error("Please select a subcategory");
      return;
    }

    if (!modalData.activityId) {
      toast.error("Please select an activity");
      return;
    }

    if (!modalData.activityTitle.trim()) {
      toast.error("Activity title is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = editingWMS
        ? await updateWMS(editingWMS.id, modalData)
        : await addWMS(modalData);

      if (result.success) {
        closeModal();
        toast.success(
          editingWMS
            ? "WMS updated successfully"
            : "WMS added successfully"
        );
        await fetchSopsData();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error saving WMS:", err);
      toast.error("Failed to save WMS");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const wms = wmsData.find((w) => w.id === id);
    if (!wms) {
      toast.error("WMS not found");
      return;
    }

    if (window.confirm(`Are you sure you want to delete "${wms.wmsId}"?`)) {
      try {
        setLoading(true);
        const result = await deleteWMS(id);

        if (result.success) {
          toast.success("WMS deleted successfully");
          await fetchSopsData();
          const newTotalCount = wmsData.length - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete WMS");
        }
      } catch (err) {
        console.error("Error deleting WMS:", err);
        toast.error("Failed to delete WMS");
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleActive = async (id) => {
    const wms = wmsData.find((w) => w.id === id);
    if (!wms) {
      toast.error("WMS not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !wms.isActive;

      const result = await toggleWMSStatus(id);

      if (result.success) {
        toast.success(
          `WMS ${newStatus ? "activated" : "deactivated"} successfully`
        );
        await fetchSopsData();
      } else {
        toast.error(result.error || "Failed to update WMS status");
      }
    } catch (err) {
      console.error("Error toggling WMS status:", err);
      toast.error("Failed to update WMS status");
    } finally {
      setLoading(false);
    }
  };

  // Enhanced modal data update
  const updateModalData = (field, value) => {
    console.log(field, value,'field, value')
    setModalData((prev) => {
      const newData = { ...prev, [field]: value };

      console.log({newData})
      // Reset subcategory when category changes and fetch new subcategories
      if (field === "categoryId" && value !== prev.categoryId) {
        newData.subcategoryId = "";
        // Subcategories will be fetched by the useEffect watching modalData.categoryId
      }

      return newData;
    });
  };

  // Filter handlers
  const handleCategoryFilterChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedSubCategory("");
    // Subcategories will be fetched by the useEffect watching selectedCategory
  };

  // Utility functions
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedSubCategory("");
    setSelectedActivity("");
    setSelectedDocType("");
    setSelectedStatus("");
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
    selectedActivity,
    selectedDocType,
    selectedStatus,
    isModalOpen,
    editingWMS,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,

    // Computed values
    filteredWMSData,
    paginatedWMSData,
    total,
    totalCount,
    activeCount,
    inactiveCount,
    categoriesOptions,
    subCategoriesOptions,
    activities,
    checklistsOptions,
    docTypeOptions,
    statusOptions,
    availableSubCategories,
    allWMSData: wmsData,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory: handleCategoryFilterChange,
    setSelectedSubCategory,
    setSelectedActivity,
    setSelectedDocType,
    setSelectedStatus,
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

    // Utility functions
    clearSearch,
    resetFilters,
    activitiess: data
  };
};

export default useSOPS_ITP_MS;