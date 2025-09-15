import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";

export const ChecklistContext = createContext({});

const ChecklistContextProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [totalPages, setTotalPages] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  // Fetch checklists with enhanced error handling
  //
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchChecklists = async (isSearch = false) => {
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
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }
      //
      const res = await authApi.get(`/checklist/index?`, { params });
      console.log({ res });
      const checklists = res.data?.data || res.data || [];
      setTotalPages(res.pagination.totalPages);
      console.log("totalPages", totalPages);

      // Normalize checklist data to ensure consistent status handling
      const normalizedChecklists = checklists.map((checklist) => ({
        ...checklist,
        isActive: checklist.status === "active" || checklist.isActive === true,
        status:
          checklist.status || (checklist.isActive ? "active" : "inactive"),
        // Extract category and subcategory names for display
        categoryName: checklist.category?.name || "No Category",
        subcategoryName: checklist.subcategory?.name || "No Subcategory",
        itemsCount: checklist.items?.length || 0,
      }));

      // console.log({ normalizedChecklists });

      setData(normalizedChecklists);
    } catch (err) {
      console.error("Error fetching checklists:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch checklists";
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
      fetchChecklists(true); // search loader
    } else {
      fetchChecklists(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`checklist/toggle-status/${id}`);

      await fetchChecklists(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling checklist status:", err);
    } finally {
      setLoading(false);
    }
  };

  // Add checklist
  const addChecklist = async (checklistData) => {
    try {
      setError(null);

      // Prepare the data payload
      const payload = {
        name: checklistData.name?.trim() || "",
        category: checklistData.category || null,
        subcategory: checklistData.subcategory || null,
        status:
          checklistData.isActive !== undefined
            ? checklistData.isActive
              ? "active"
              : "inactive"
            : checklistData.status || "active",
        qmsType: checklistData.qmsType || "socm",
        items: checklistData.items || [],
      };

      const response = await authApi.post("checklist/store", payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log({ response });
      await fetchChecklists(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding checklist:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add checklist";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Update checklist
  const updateChecklist = async (id, checklistData) => {
    try {
      setError(null);

      // Prepare the data payload
      const payload = {
        name: checklistData.name?.trim() || "",
        category: checklistData.category || null,
        subcategory: checklistData.subcategory || null,
        status:
          checklistData.isActive !== undefined
            ? checklistData.isActive
              ? "active"
              : "inactive"
            : checklistData.status || "active",
        qmsType: checklistData.qmsType || "socm",
        items: checklistData.items || [],
      };

      const response = await authApi.put(`checklist/update/${id}`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("Checklist updated successfully:", response.data);
      await fetchChecklists(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating checklist:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update checklist";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Delete checklist
  const deleteChecklist = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`checklist/delete/${id}`);
      console.log("Checklist deleted successfully:", response.data);
      await fetchChecklists(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting checklist:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to delete checklist";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single checklist for editing
  const getChecklist = async (id) => {
    try {
      setError(null);
      const response = await authApi.put(`checklist/update/${id}`);
      console.log({ response }, "dsds");

      const checklist = response.data;

      // Normalize the checklist data
      const normalizedChecklist = {
        ...checklist,
        isActive: checklist.status === "active" || checklist.isActive === true,
        status:
          checklist.status || (checklist.isActive ? "active" : "inactive"),
        categoryName: checklist.category?.name || "No Category",
        subcategoryName: checklist.subcategory?.name || "No Subcategory",
        sectionsCount: checklist.sections?.length || 0,
      };

      return { success: true, data: normalizedChecklist };
    } catch (err) {
      console.error("Error fetching checklist:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch checklist";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchChecklists();
  };

  console.log({ data }, "jjfjjfjfjfj");

  const values = {
    // Data structure
    data: {
      checklists: data,
    },

    // Also provide direct access for backward compatibility
    checklists: data,

    // State
    loading,
    error,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // Fetch functions
    fetchChecklists,
    retryFetch,

    // Checklist CRUD
    addChecklist,
    updateChecklist,
    deleteChecklist,
    getChecklist,
    toggleStatus,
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
    <ChecklistContext.Provider value={values}>
      {children}
    </ChecklistContext.Provider>
  );
};

export const useChecklistContext = () => useContext(ChecklistContext);

export default ChecklistContextProvider;
