import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserPredictiveDictionaryContext = createContext({});

const PredictiveDictionaryContext = ({ children }) => {
  const [predictiveDictionaryData, setPredictiveDictionaryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  const fetchPredictiveDictionaryData = async () => {
    try {
      setLoading(true);
      const response = await authApi.get(
        `predictiveDictionary/index?page=${currentPage}&limit=${itemsPerPage}`
      );
      setPredictiveDictionaryData(response?.data);
      setTotalPages(response?.pagination?.totalPages);
      setTotalCount(response?.pagination?.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Toggle status
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`predictiveDictionary/toggle-status/${id}`);
      await fetchPredictiveDictionaryData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling predictive dictionary status:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addPredictiveDictionary = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("predictiveDictionary/store", data);
      await fetchPredictiveDictionaryData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePredictiveDictionary = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(`predictiveDictionary/update/${id}`, data);
      await fetchPredictiveDictionaryData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePredictiveDictionary = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(`predictiveDictionary/delete/${id}`);
      await fetchPredictiveDictionaryData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPredictiveDictionaryData();
  }, [itemsPerPage, currentPage]);

  const value = {
    predictiveDictionaryData,
    loading,
    error,
    fetchPredictiveDictionaryData,
    addPredictiveDictionary,
    updatePredictiveDictionary,
    deletePredictiveDictionary,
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
    <UserPredictiveDictionaryContext.Provider value={value}>
      {children}
    </UserPredictiveDictionaryContext.Provider>
  );
};

export const usePredictiveDictionaryContext = () => {
  return useContext(UserPredictiveDictionaryContext);
};

export default PredictiveDictionaryContext;