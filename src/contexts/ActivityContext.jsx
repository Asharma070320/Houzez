import { act, createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const UserActivityContext = createContext({});

const ActivityContext = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total,setTotal] = useState(0);

  //
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchLoading, setSearchLoading] = useState(false);
  

  // Fetch activities with enhanced error handling
  const fetchActivities = async (isSearch = false) => {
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
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }
      //
      const res = await authApi.get(
        `activity/index`,{params}
      );
      const activities = res.data || [];
      // console.log("activities is ", activities);
      setTotalPages(res.pagination.totalPages);
      setTotal(res?.pagination?.total)

      // Normalize activity data to ensure consistent status handling
      const normalizedActivities = activities.map((activity) => ({
        ...activity,
        isActive: activity.status === "active" || activity.isActive === true,
        status: activity.status || (activity.isActive ? "active" : "inactive"),
      }));

      setData(normalizedActivities);
    } catch (err) {
      console.error("Error fetching activities:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch activities";
      setError(errorMessage);
    } finally {
      //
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
      fetchActivities(true); // search loader
    } else {
      fetchActivities(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);



  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`activity/toggle-status/${id}`);

      await fetchActivities(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling main category status:", err);
    } finally {
      setLoading(false);
    }
  };

  // ---------- ACTIVITY CRUD ----------
  const addActivity = async (activityData) => {
    try {
      setError(null);

      // Create form data if you need to send file
      const formData = new FormData();

      // Append all fields
      Object.keys(activityData).forEach((key) => {
        if (key === "image" && activityData[key] instanceof File) {
          formData.append(key, activityData[key]);
        } else {
          formData.append(key, activityData[key]);
        }
      });

      const response = await authApi.post("activity/store", activityData);

      console.log("Activity added successfully:", response.data);
      await fetchActivities();
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding activity:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add activity";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateActivity = async (id, activityData) => {
    try {
      setError(null);
      const formData = new FormData();

      // Ensure proper data formatting
      formData.append("activityName", activityData.activityName?.trim() || "");
      formData.append("category", activityData.category || "");
      formData.append("subcategory", activityData.subcategory || "");
      formData.append("color", activityData.color || "#6B7280");

      // Handle status properly - convert boolean to string
      const status =
        activityData.isActive !== undefined
          ? activityData.isActive
            ? "active"
            : "inactive"
          : activityData.status || "active";
      formData.append("status", status);

      // Handle image upload
      if (activityData.image instanceof File) {
        formData.append("image", activityData.image);
      }

      const response = await authApi.put(`activity/update/${id}`, activityData);

      console.log("Activity updated successfully:", response.data);
      await fetchActivities(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating activity:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update activity";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const deleteActivity = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`activity/delete/${id}`);
      console.log("Activity deleted successfully:", response.data);
      await fetchActivities(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting activity:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to delete activity";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single activity for editing
  const getActivity = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`activity/edit/${id}`);
      const activity = response.data.data;

      // Normalize the activity data
      const normalizedActivity = {
        ...activity,
        isActive: activity.status === "active" || activity.isActive === true,
        status: activity.status || (activity.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedActivity };
    } catch (err) {
      console.error("Error fetching activity:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch activity";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchActivities();
  };

  // console.log(data,"As");

  const values = {
    // Data structure
    data: {
      activities: data,
    },

    // Also provide direct access for backward compatibility
    activities: data,

    // State
    loading,
    error,

    // Fetch functions
    fetchActivities,
    retryFetch,

    // Activity CRUD
    addActivity,
    updateActivity,
    deleteActivity,
    getActivity,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    currentPage,
    totalPages,
    itemsPerPage,
    total,
    toggleStatus,
    // Utility functions
    setLoading,
    setError,
    clearError,
     searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  };

  return (
    <UserActivityContext.Provider value={values}>
      {children}
    </UserActivityContext.Provider>
  );
};

export const GetActivityCtx = () => useContext(UserActivityContext);

export default ActivityContext;
