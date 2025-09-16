import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserConquasContext = createContext({});

const ConquasContext = ({ children }) => {
  const [conquasData, setConquasData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [monthFilter, setMonthFilter] = useState("");
  const [contractorFilter, setContractorFilter] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [contractors, setContractors] = useState([]);
  const [contractorsLoading, setContractorsLoading] = useState(false);

  const fetchConquasData = async (isSearch = false) => {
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

      // Add month filter if provided
      if (monthFilter) {
        params.month = monthFilter;
      }

      // Add contractor filter if provided
      if (contractorFilter) {
        params.contractorId = contractorFilter;
      }

      const response = await authApi.get(`client/conquas/score/index`, {
        params,
      });

      setConquasData(response?.data || []);
      setTotalPages(response?.pagination?.totalPages || 0);
      setTotalCount(response?.pagination?.total || 0);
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

    const fetchContractors = async () => {
    try {
      setContractorsLoading(true);
      const response = await authApi.get("client/contractor/index");
      setContractors(response?.data|| []);
    } catch (err) {
      console.error("Error fetching contractors:", err);
      setContractors([]);
    } finally {
      setContractorsLoading(false);
    }
  };
  console.log(contractors,"-----------<<<");
  

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, monthFilter, contractorFilter]);
  
  useEffect(() => {
    fetchContractors()
  },[])

  // Toggle status
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(
        `client/conquas/score/toggle-status/${id}`
      );
      await fetchConquasData();
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling conquas status:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addConquas = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("client/conquas/score/store", data);
      await fetchConquasData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateConquas = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(
        `client/conquas/score/update/${id}`,
        data
      );
      await fetchConquasData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteConquas = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(
        `client/conquas/score/delete/${id}`
      );
      await fetchConquasData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      searchTerm !== "" ||
      statusFilter !== "all" ||
      monthFilter ||
      contractorFilter
    ) {
      fetchConquasData(true);
    } else {
      fetchConquasData(false);
    }
  }, [
    itemsPerPage,
    currentPage,
    searchTerm,
    statusFilter,
    monthFilter,
    contractorFilter,
  ]);

  const value = {
    conquasData,
    loading,
    searchLoading,
    error,
    fetchConquasData,
    addConquas,
    updateConquas,
    deleteConquas,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    toggleStatus,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    monthFilter,
    setMonthFilter,
    contractorFilter,
    setContractorFilter,
    contractorsLoading,
    contractors
  };

  return (
    <UserConquasContext.Provider value={value}>
      {children}
    </UserConquasContext.Provider>
  );
};

export const useConquasContext = () => {
  return useContext(UserConquasContext);
};

export default ConquasContext;
