import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { authApi } from "../api/axiosConfig";

export const DefectContext = createContext({});

const DefectContextProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [activitiesData, setActivitiesData] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  // ----------------
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);
  // ---------------

  // console.log({ data }, "data defect");

  // Fetch all defects with enhanced error handling
  // In fetchDefects function, update to handle pagination from backend
  const fetchDefects = async (isSearch = false) => {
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
      if (selectedActivity) {
        params.activityId = selectedActivity;
      }
      // Add search term if provided
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Add status filter if not "all"
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }
      const res = await authApi.get(`defect/index`, { params });
      const defects = res.data || [];

      // Make sure your API returns pagination info
      setTotalPages(res.pagination?.totalPages);
      setTotal(res?.pagination.total);

      const normalizedDefects = defects.map((defect) => ({
        ...defect,
        id: defect._id || defect.id,
        isActive: defect.status === "active" || defect.isActive === true,
        status: defect.status || (defect.isActive ? "active" : "inactive"),
      }));

      setData(normalizedDefects);
    } catch (err) {
      console.error("Error fetching defects:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch defects";
      setError(errorMessage);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  const getAllActivities = useCallback(async () => {
    setLoading(true);
    setError(false);
    console.log("inside");

    try {
      const res = await authApi.get("common/activity");
      if (res?.success || res?.data) {
        // 👈 typo fix too (see below)
        console.log({ res });
        setActivitiesData(res.data);
      }
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllActivities();
  }, []);
  //
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  //
  useEffect(() => {
    if (
      searchTerm !== "" ||
      statusFilter !== "all" ||
      selectedActivity !== ""
    ) {
      fetchDefects(true); // search loader
    } else {
      fetchDefects(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter, selectedActivity]);

  // useEffect(() => {
  //   fetchDefects();
  // }, [currentPage, itemsPerPage]);

  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`defect/toggle-status/${id}`);

      await fetchDefects(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling Defect status:", err);
    } finally {
      setLoading(false);
    }
  };

  // ---------- DEFECT CRUD ----------
  const addDefect = async (defectData) => {
    console.log({ defectData });
    try {
      setError(null);
      setLoading(true);

      // Prepare the payload - use the image key directly
      const payload = {
        name: defectData.name?.trim() || "",
        videoLink: defectData.videoLink?.trim() || "",
        issueType: defectData.issueType || "",
        severity: defectData.severity || "",
        activityId: defectData.activityId || "",
        rootCauseId: defectData.rootCauseId || "",
        preventiveActionId: defectData.preventiveActionId || "",
        image: defectData.image || "", // Use the image key directly
        status: defectData.isActive ? "active" : "inactive",
      };

      const response = await authApi.post("defect/store", payload);

      console.log("Defect added successfully:", response.data);
      await fetchDefects(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding defect:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add defect";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const updateDefect = async (id, defectData) => {
    try {
      setError(null);
      setLoading(true);
      console.log({ defectData });

      // Prepare the payload - use the image key directly
      const payload = {
        name: defectData.name?.trim() || "",
        videoLink: defectData.videoLink?.trim() || "",
        issueType: defectData.issueType || "",
        severity: defectData.severity || "",
        activityId: defectData.activityId || "",
        rootCauseId: defectData.rootCauseId || "",
        preventiveActionId: defectData.preventiveActionId || "",
        image: defectData.image || "", // Use the image key directly
        status: defectData.isActive ? "active" : "inactive",
      };

      const response = await authApi.put(`defect/update/${id}`, payload);

      console.log("Defect updated successfully:", response.data);
      await fetchDefects(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating defect:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to update defect";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const deleteDefect = async (id) => {
    try {
      setError(null);
      setLoading(true);
      const response = await authApi.delete(`defect/delete/${id}`);
      console.log("Defect deleted successfully:", response.data);
      await fetchDefects(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting defect:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to delete defect";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Get single defect for editing
  const getDefect = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`defect/edit/${id}`);
      const defect = response.data;

      // Normalize the defect data
      const normalizedDefect = {
        ...defect,
        id: defect._id || defect.id,
        isActive: defect.status === "active" || defect.isActive === true,
        status: defect.status || (defect.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedDefect };
    } catch (err) {
      console.error("Error fetching defect:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch defect";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchDefects();
  };

  const values = {
    // Data
    data,
    defects: data, // alias for easier access

    // State
    loading,
    error,
    total,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    // Fetch functions
    fetchDefects,
    retryFetch,

    // CRUD operations
    addDefect,
    updateDefect,
    deleteDefect,
    getDefect,
    toggleStatus,

    // Utility functions
    setLoading,
    setError,
    clearError,

    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading,
    activitiesData,
    setSelectedActivity, //
  };

  return (
    <DefectContext.Provider value={values}>{children}</DefectContext.Provider>
  );
};

export const useDefectContext = () => useContext(DefectContext);

export default DefectContextProvider;
