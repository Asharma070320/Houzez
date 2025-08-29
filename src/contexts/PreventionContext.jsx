import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { GetActivityCtx } from "../contexts/ActivityContext";
import { useChecklistContext } from "../contexts/ChecklistContext";

export const UserPreventionContext = createContext({});

const PreventionContext = ({ children }) => {
  const [preventionData, setPreventionData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState(null);
  const [checklists, setChecklists] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  //
      const [searchTerm, setSearchTerm] = useState("");
      const [statusFilter, setStatusFilter] = useState("all");
      const [searchLoading, setSearchLoading] = useState(false);
    
  

  // Get activities from ActivityContext
  // const { activities, loading: activitiesLoading } = GetActivityCtx();

  // const { checklists } = useChecklistContext();

  // console.log({checklists});

  const fetchPreventionData = async (isSearch = false) => {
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
      // setLoading(true);
      const response = await authApi.get(
        `preventiveAction/index`,{params}
      );
      setPreventionData(response?.data);
      setTotalPages(response?.pagination?.totalPages);
      setTotalCount(response?.pagination?.total);
    } catch (err) {
      setError(err.message);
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
      fetchPreventionData(true); // search loader
    } else {
      fetchPreventionData(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  const fetchChecklists = async () => {
    try {
      const res = await authApi.get("common/checklist");
      const checklistsData = res.data || [];
      setChecklists(checklistsData);
    } catch (err) {
      console.error("Error fetching checklists:", err);
    }
  };

  const fetchActivites = async () => {
    try {
      const res = await authApi.get("common/activity");
      const activitiesData = res.data || [];
      setActivities(activitiesData);
    } catch (err) {
      console.error("Error fetching checklists:", err);
    }
  };

  //toggle status
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`preventiveAction/toggle-status/${id}`);

      await fetchPreventionData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling checklist status:", err);
    } finally {
      setLoading(false);
    }
  };

  const addPrevention = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("preventiveAction/store", data);
      // console.log("post data",response,data);

      await fetchPreventionData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePrevention = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(`preventiveAction/update/${id}`, data);
      // console.log("put Data",data,id,response);

      await fetchPreventionData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePrevention = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(`preventiveAction/delete/${id}`);
      await fetchPreventionData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPreventionData();
  }, [itemsPerPage, currentPage]);

  useEffect(() => {
    fetchActivites();
    fetchChecklists();
  }, []);
  const value = {
    preventionData,
    activities,
    checklists,
    loading: loading,
    error,
    fetchPreventionData,
    addPrevention,
    updatePrevention,
    deletePrevention,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    toggleStatus,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  };

  return (
    <UserPreventionContext.Provider value={value}>
      {children}
    </UserPreventionContext.Provider>
  );
};

export const usePreventionContext = () => {
  return useContext(UserPreventionContext);
};

export default PreventionContext;
