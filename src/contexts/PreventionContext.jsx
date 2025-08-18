import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { GetActivityCtx } from "../contexts/ActivityContext";
import {useChecklistContext} from "../contexts/ChecklistContext"

export const UserPreventionContext = createContext({});

const PreventionContext = ({ children }) => {
  const [preventionData, setPreventionData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Get activities from ActivityContext
  const { activities, loading: activitiesLoading } = GetActivityCtx();

  const {checklists} = useChecklistContext();

  // console.log({checklists});
  

  const fetchPreventionData = async () => {
    try {
      setLoading(true);
      const response = await authApi.get('preventiveAction/index');
      setPreventionData(response?.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addPrevention = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post('preventiveAction/store', data);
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
  }, []);

  const value = {
    preventionData,
    activities,
    loading: loading || activitiesLoading,
    error,
    fetchPreventionData,
    addPrevention,
    updatePrevention,
    deletePrevention,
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