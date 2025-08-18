import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { useChecklistContext } from "../contexts/ChecklistContext";
import { GetActivityCtx } from "./ActivityContext";

export const UserRootCauseContext = createContext({});

const RootCauseContext = ({ children }) => {
  const [rootCauseData, setRootCauseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Get activities from ActivityContext
  const { activities, loading: activitiesLoading } = GetActivityCtx();
  console.log({activities},"Aman");
  

  const { checklists } = useChecklistContext();

  const fetchRootCauseData = async () => {
    try {
      setLoading(true);
      const response = await authApi.get('rootCause/index');
      setRootCauseData(response?.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addRootCause = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post('rootCause/store', data);
      await fetchRootCauseData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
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
  }, []);

  const value = {
    rootCauseData,
    activities,
    checklists,
    loading: loading || activitiesLoading,
    error,
    fetchRootCauseData,
    addRootCause,
    updateRootCause,
    deleteRootCause,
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