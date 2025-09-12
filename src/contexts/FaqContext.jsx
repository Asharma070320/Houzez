import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserFaqContext = createContext({});

const FaqContext = ({ children }) => {
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchFaqData = async (isSearch = false) => {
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

      const response = await authApi.get(`faq/index`, {
        params,
      });
      console.log({ response });

      setFaqData(response?.data);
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

  const addFaq = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("faq/store", data);
      await fetchFaqData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateFaq = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(`faq/update/${id}`, data);
      await fetchFaqData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteFaq = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(`faq/delete/${id}`);
      await fetchFaqData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm !== "") {
      fetchFaqData(true); // search loader
    } else {
      fetchFaqData(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm]);

  const value = {
    faqData,
    loading,
    searchLoading,
    error,
    fetchFaqData,
    addFaq,
    updateFaq,
    deleteFaq,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
  };

  return (
    <UserFaqContext.Provider value={value}>{children}</UserFaqContext.Provider>
  );
};

export const useFaqContext = () => {
  return useContext(UserFaqContext);
};

export default FaqContext;
