import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { GetActivityCtx } from "./ActivityContext";
export const UserRootCauseContext = createContext({});

const RootCauseContext = ({ children }) => {
  const [rootCauseData, setRootCauseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [activities, setActivities] = useState(null);
  // Get activities from ActivityContext
  // const { activities, loading: activitiesLoading } = GetActivityCtx();
  console.log({ activities }, "Aman");

  // const { checklists } = useChecklistContext();

  const fetchRootCauseData = async () => {
    try {
      setLoading(true);
      const response = await authApi.get(
        `rootCause/index?page=${currentPage}&limit=${itemsPerPage}`
      );
      setRootCauseData(response?.data);
      setTotalPages(response?.pagination?.totalPages);
      setTotalCount(response?.pagination?.total);
    } catch (err) {
      setError(err.message);
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  console.log({ rootCauseData });

  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`rootCause/toggle-status/${id}`);

      await fetchRootCauseData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling checklist status:", err);
    } finally {
      setLoading(false);
    }
  };

  const addRootCause = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("rootCause/store", data);
      await fetchRootCauseData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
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

  const updateRootCause = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(`rootCause/update/${id}`, data);
      await fetchRootCauseData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteRootCause = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(`rootCause/delete/${id}`);
      await fetchRootCauseData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRootCauseData();
  }, [itemsPerPage, currentPage]);

  useEffect(() => {
    fetchActivites();
  }, []);

  const value = {
    rootCauseData,
    activities,

    loading: loading,
    error,
    fetchRootCauseData,
    addRootCause,
    updateRootCause,
    deleteRootCause,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    toggleStatus,
  };

  return (
    <UserRootCauseContext.Provider value={value}>
      {children}
    </UserRootCauseContext.Provider>
  );
};

export const useRootCauseContext = () => {
  return useContext(UserRootCauseContext);
};

export default RootCauseContext;
