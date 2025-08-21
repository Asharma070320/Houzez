import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const DefectContext = createContext({});

const DefectContextProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  console.log({ data }, "data defect");

  // Fetch all defects with enhanced error handling
  const fetchDefects = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.get(
        `defect/index?page=${currentPage}&limit=${itemsPerPage}`
      );
      const defects = res.data || [];
      console.log("defects is ", defects);
      setTotalPages(res.pagination.totalPages);

      // Normalize defect data to ensure consistent status handling
      const normalizedDefects = defects.map((defect) => ({
        ...defect,
        id: defect._id || defect.id, // Map _id to id for consistency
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
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDefects();
  }, [currentPage, itemsPerPage]);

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
      const formData = new FormData();

      // Map form data to API expected format
      formData.append("name", defectData.name?.trim() || "");
      formData.append("videoLink", defectData.videoLink?.trim() || "");
      formData.append("issueType", defectData.issueType || "");
      formData.append("severity", defectData.severity || "");

      // Handle IDs
      if (defectData.activityId) {
        formData.append("activityId", defectData.activityId);
      }
      if (defectData.rootCauseId) {
        formData.append("rootCauseId", defectData.rootCauseId);
      }
      if (defectData.preventiveActionId) {
        formData.append("preventiveActionId", defectData.preventiveActionId);
      }

      // Handle status properly - convert boolean to string
      const status =
        defectData.isActive !== undefined
          ? defectData.isActive
            ? "active"
            : "inactive"
          : defectData.status || "active";
      formData.append("status", status);

      // Handle image upload
      if (defectData.image instanceof File) {
        formData.append("image", defectData.image);
      }

      const response = await authApi.post("defect/store", defectData);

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

  // const updateDefect = async (id, defectData) => {
  //   try {
  //     setError(null);
  //     setLoading(true);
  //     const formData = new FormData();

  //     // Map form data to API expected format
  //     formData.append("name", defectData.name?.trim() || "");
  //     formData.append("videoLink", defectData.videoLink?.trim() || "");
  //     formData.append("issueType", defectData.issueType || "");
  //     formData.append("severity", defectData.severity || "");
  //     console.log("defectData", defectData);

  //     // Handle IDs
  //     if (defectData.activityId) {
  //       formData.append("activityId", defectData.activityId);
  //     }
  //     if (defectData.rootCauseId) {
  //       formData.append("rootCauseId", defectData.rootCauseId);
  //     }
  //     if (defectData.preventiveActionId) {
  //       formData.append("preventiveActionId", defectData.preventiveActionId);
  //     }

  //     // Handle status properly - convert boolean to string
  //     const status =
  //       defectData.isActive !== undefined
  //         ? defectData.isActive
  //           ? "active"
  //           : "inactive"
  //         : defectData.status || "active";
  //     formData.append("status", status);

  //     // Handle image upload
  //     if (defectData.image instanceof File) {
  //       formData.append("image", defectData.image);
  //       console.log("defectData.image:", defectData.image);
  //     }

  //     const response = await authApi.put(`defect/update/${id}`, formData, {
  //       headers: { "Content-Type": "multipart/form-data" },
  //     });

  //     console.log("Defect updated successfully:", response.data);
  //     await fetchDefects(); // refresh after update
  //     return { success: true, data: response.data };
  //   } catch (err) {
  //     console.error("Error updating defect:", err);
  //     const errorMessage =
  //       err.response?.data?.message || err.message || "Failed to update defect";
  //     setError(errorMessage);
  //     return { success: false, error: errorMessage };
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const updateDefect = async (id, defectData) => {
    try {
      setError(null);
      setLoading(true);

      // Build plain object for API
      const payload = {
        name: defectData.name?.trim() || "",
        videoLink: defectData.videoLink?.trim() || "",
        issueType: defectData.issueType || "",
        severity: defectData.severity || "",

        // Extract only IDs from nested objects
        activityId: defectData.activityId?._id || defectData.activityId || null,
        rootCauseId:
          defectData.rootCauseId?._id || defectData.rootCauseId || null,
        preventiveActionId:
          defectData.preventiveActionId?._id ||
          defectData.preventiveActionId ||
          null,

        // Convert boolean status → string
        status:
          defectData.isActive !== undefined
            ? defectData.isActive
              ? "active"
              : "inactive"
            : defectData.status || "active",

        // Keep image reference if already uploaded (no file upload handling here)
        image: defectData.image || null,
      };

      console.log("update payload:", payload);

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
  };

  return (
    <DefectContext.Provider value={values}>{children}</DefectContext.Provider>
  );
};

export const useDefectContext = () => useContext(DefectContext);

export default DefectContextProvider;
