import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { authApi } from "../api/axiosConfig";

export const SopsItpMsContext = createContext({});

const SopsItpMsContextProvider = ({ children }) => {
  const [sopsData, setSopsData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [activities, setActivities] = useState([]);
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [wmsid, setWmsid] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);

  //
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch WMS data with enhanced error handling
  const fetchSopsData = async (isSearch = false) => {
    // setLoading(true);
    // setError(null);
    try {
      if (isSearch) {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }

      const params = {
        page: currentPage,
        limit: itemsPerPage,
      };

      // Add search term if provided
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Add status filter if not "all"
      // if (statusFilter !== "all") {
      //   params.status = statusFilter;
      // }

      const res = await authApi.get(`wms/index`, { params });
      setTotalPages(res.pagination.totalPages);
      setTotal(res?.pagination?.total);

      const wmsData = res?.data;
      setSopsData(wmsData);
      console.log({ wmsData });
    } catch (err) {
      console.error("Error fetching WMS data:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch WMS data";
      setError(errorMessage);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };
  //
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  //
  useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all") {
      fetchSopsData(true); // search loader
    } else {
      fetchSopsData(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  // Fetch categories for dropdown
  const fetchCategories = async () => {
    try {
      const res = await authApi.get("common/category");
      const categoriesData = res?.data || [];
      setCategories(categoriesData);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  

  // Fetch subcategories for dropdown - now takes categoryId parameter
  const fetchSubCategories = useCallback(async (categoryId) => {
    if (!categoryId) {
      setSubCategories([]);
      return { success: true, data: [] };
    }

    try {
      const res = await authApi.get(`common/subCategory/${categoryId}`);
      const subCategoriesData = res.data || [];
      setSubCategories(subCategoriesData);
      console.log({ subCategoriesData });
      return { success: true, data: subCategoriesData };
    } catch (err) {
      console.error("Error fetching subcategories:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch subcategories";
      return { success: false, error: errorMessage };
    }
  }, []);

  // Fetch activities for dropdown
  const fetchActivities = async () => {
    try {
      const res = await authApi.get("common/activity");
      const activitiesData = res.data || [];
      setActivities(activitiesData);
    } catch (err) {
      console.error("Error fetching activities:", err);
    }
  };

  // Fetch checklists for dropdown
  const fetchChecklists = async () => {
    try {
      const res = await authApi.get("common/checklist");
      const checklistsData = res.data || [];
      setChecklists(checklistsData);
    } catch (err) {
      console.error("Error fetching checklists:", err);
    }
  };

  useEffect(() => {
    fetchSopsData();
    fetchCategories();
    fetchActivities();
    fetchChecklists();
    fetchWMSID();
    // Remove fetchSubCategories from initial load
  }, [currentPage, itemsPerPage]);

  // Add WMS
  const fetchWMSID = async () => {
    try {
      const response = await authApi.get("wms/id");
      if (response.success) {
        setWmsid(response.data);
      }
    } catch (err) {
      console.error("error in fetching WMSid:", err);
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };
  //   const addWMS = async (wmsData) => {
  //     try {
  //       setError(null);
  //       console.log("wmsData", wmsData);

  //       const payload = {
  //         docType: wmsData.docType,
  //         wmsId: wmsData.wmsId?.trim() || "",
  //         revisionNo: wmsData.revisionNo || "Rev-0",
  //         categoryId: wmsData.categoryId,
  //         subcategoryId: wmsData.subcategoryId,
  //         activityId: wmsData.activityId,
  //         activityTitle: wmsData.activityTitle?.trim() || "",
  //         description: wmsData.description?.trim() || "",
  //         sequence: wmsData.sequence?.trim() || "",
  //         equipmentUsed: wmsData.equipmentUsed?.trim() || "",
  //         materialUsed: wmsData.materialUsed?.trim() || "",
  //         manPowerUsed: wmsData.manPowerUsed?.trim() || "",
  //         qaMeasures: wmsData.qaMeasures?.trim() || "",
  //         safetyMeasures: wmsData.safetyMeasures?.trim() || "",
  //         reference: wmsData.reference?.trim() || "",
  //         checklistIds: wmsData.checklistIds || [],
  //         videoLink: wmsData.videoLink?.trim() || "",
  //         emergencyProcedure: wmsData.emergencyProcedure?.trim() || "",
  //         status: wmsData.status || "under_review"
  //       };

  //       const response = await authApi.post("wms/store", payload);

  //       console.log("WMS added successfully:", response.data);
  //       await fetchSopsData(); // refresh after add
  //       return { success: true, data: response.data };
  //     } catch (err) {
  //       console.error("Error adding WMS:", err);
  //       const errorMessage =
  //         err.response?.data?.message || err.message || "Failed to add WMS";
  //       setError(errorMessage);
  //       return { success: false, error: errorMessage };
  //     }
  //   };

  // Update WMS

  // In SopsItpMsContext.js, update the addWMS function to exclude wmsId from payload:

  const addWMS = async (wmsData) => {
    try {
      setError(null);
      console.log("wmsData", wmsData);

      // Create payload without wmsId - let backend auto-generate it
      const payload = {
        docType: wmsData.docType,
        // wmsId: wmsData.wmsId?.trim() || "", // Remove this line
        revisionNo: wmsData.revisionNo || "Rev-0",
        categoryId: wmsData.categoryId,
        subcategoryId: wmsData.subcategoryId,
        activityId: wmsData.activityId,
        activityTitle: wmsData.activityTitle?.trim() || "",
        description: wmsData.description?.trim() || "",
        sequence: wmsData.sequence?.trim() || "",
        equipmentUsed: wmsData.equipmentUsed?.trim() || "",
        materialUsed: wmsData.materialUsed?.trim() || "",
        manPowerUsed: wmsData.manPowerUsed?.trim() || "",
        qaMeasures: wmsData.qaMeasures?.trim() || "",
        safetyMeasures: wmsData.safetyMeasures?.trim() || "",
        reference: wmsData.reference?.trim() || "",
        checklistIds: wmsData.checklistIds || [],
        videoLink: wmsData.videoLink?.trim() || "",
        emergencyProcedure: wmsData.emergencyProcedure?.trim() || "",
        status: wmsData.status || "under_review",
      };

      const response = await authApi.post("wms/store", payload);

      console.log("WMS added successfully:", response.data);
      await fetchSopsData(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding WMS:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add WMS";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Also, you can remove the fetchWMSID function and its useEffect call since we're fetching the ID directly in openAddModal
  // Remove these lines from the context:

  // const fetchWMSID = async()=>{
  //   try{
  //       const response = await authApi.get("wms/id");
  //       if(response.success){
  //           setWmsid(response.data);
  //       }
  //   }catch(err){
  //       console.error("error in fetching WMSid:", err);
  //     const errorMessage =
  //       err.response?.data?.message || err.message;
  //     setError(errorMessage);
  //     return { success: false, error: errorMessage };
  //   }
  // }

  // And remove fetchWMSID() from the useEffect

  const updateWMS = async (id, wmsData) => {
    try {
      setError(null);

      const payload = {
        docType: wmsData.docType,
        wmsId: wmsData.wmsId?.trim() || "",
        revisionNo: wmsData.revisionNo || "Rev-0",
        categoryId: wmsData.categoryId,
        subcategoryId: wmsData.subcategoryId,
        activityId: wmsData.activityId,
        activityTitle: wmsData.activityTitle?.trim() || "",
        description: wmsData.description?.trim() || "",
        sequence: wmsData.sequence?.trim() || "",
        equipmentUsed: wmsData.equipmentUsed?.trim() || "",
        materialUsed: wmsData.materialUsed?.trim() || "",
        manPowerUsed: wmsData.manPowerUsed?.trim() || "",
        qaMeasures: wmsData.qaMeasures?.trim() || "",
        safetyMeasures: wmsData.safetyMeasures?.trim() || "",
        reference: wmsData.reference?.trim() || "",
        checklistIds: wmsData.checklistIds || [],
        videoLink: wmsData.videoLink?.trim() || "",
        emergencyProcedure: wmsData.emergencyProcedure?.trim() || "",
        status: wmsData.status || "under_review",
      };

      const response = await authApi.put(`wms/update/${id}`, payload);

      console.log("WMS updated successfully:", response.data);
      await fetchSopsData(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating WMS:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to update WMS";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Toggle WMS status
  const toggleWMSStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`wms/toggle-status/${id}`);

      await fetchSopsData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling WMS status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to toggle WMS status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Delete WMS
  const deleteWMS = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`wms/delete/${id}`);
      console.log("WMS deleted successfully:", response.data);
      await fetchSopsData(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting WMS:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to delete WMS";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single WMS for editing
  const getWMS = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`wms/edit/${id}`);
      const wms = response.data;

      return { success: true, data: wms };
    } catch (err) {
      console.error("Error fetching WMS:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch WMS";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await Promise.all([
      fetchSopsData(),
      fetchCategories(),
      fetchActivities(),
      fetchChecklists(),
    ]);
  };

  const values = {
    // Data
    sopsData,
    categories,
    subCategories,
    activities,
    checklists,
    totalPages,
    currentPage,
    itemsPerPage,
    wmsid,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    total,

    // State
    loading,
    error,

    // Fetch functions
    fetchSopsData,
    fetchCategories,
    fetchSubCategories, // Now takes categoryId parameter
    fetchActivities,
    fetchChecklists,
    retryFetch,

    // WMS CRUD
    addWMS,
    updateWMS,
    deleteWMS,
    getWMS,
    toggleWMSStatus,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading, //
  };

  return (
    <SopsItpMsContext.Provider value={values}>
      {children}
    </SopsItpMsContext.Provider>
  );
};

export const useSopsItpMsContext = () => useContext(SopsItpMsContext);

export default SopsItpMsContextProvider;
