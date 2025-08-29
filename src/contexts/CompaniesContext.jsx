import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserCompanyContext = createContext({});

const CompaniesContext = ({ children }) => {
  const [companiesData, setCompaniesData] = useState([]);
  // const [assigneeId, setAssigneeId] = useState();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  //
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);

  // GET: Fetch all companies
  const getAllCompanies = async (isSearch = false) => {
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
      const response = await authApi.get(`company/index`, { params });
      console.log({ response });

      setCompaniesData(response.data);

      // console.log("assigneeId", assigneeId);
      // setAssigneeId(response.data.assigneeId);

      setTotalPages(response.pagination.totalPages);
      setTotal(response.pagination.total);
      // console.log("company", response);
    } catch (err) {
      console.log("Error fetching companies:", err);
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
      getAllCompanies(true); // search loader
    } else {
      getAllCompanies(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  // PUT: Update company data
  const updateCompany = async (id, companyData) => {
    try {
      const response = await authApi.put(`company/update/${id}`, companyData);

      // Refresh the companies list
      await getAllCompanies();

      return response.data;
    } catch (err) {
      console.log("Error updating company:", err);
      throw err;
    }
  };

  // POST: Create new company
  const createCompany = async (companyData) => {
    console.log({ companyData });

    try {
      const response = await authApi.post(`company/store`, companyData);

      // Refresh the companies list
      await getAllCompanies();

      return response.data;
    } catch (err) {
      console.log("Error creating company:", err);
      throw err;
    }
  };

  const toggleStatus = async (id) => {
    // setLoading(true);
    // setError(null);
    try {
      const res = await authApi.patch(`company/toggle-status/${id}`);

      await getAllCompanies(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling company status:", err);
    } finally {
      // setLoading(false);
    }
  };
  // DELETE: Soft delete/archive company
  const deleteCompany = async (id) => {
    try {
      await authApi.delete(`company/delete/${id}`);
      await getAllCompanies();
    } catch (err) {
      console.log("Error deleting company:", err);
      throw err;
    }
  };

  // PUT: Restore deleted company
  const restoreCompany = async (id) => {
    try {
      await authApi.put(`company/restore/${id}`);
      await getAllCompanies();
    } catch (err) {
      console.log("Error restoring company:", err);
      throw err;
    }
  };

  // DELETE: Permanently delete company
  // const permanentDeleteCompany = async (id) => {
  //   try {
  //     await authApi.delete(`company/permanent-delete/${id}`);
  //     await getAllCompanies();
  //   } catch (err) {
  //     console.log("Error permanently deleting company:", err);
  //     throw err;
  //   }
  // };

  // PUT: Add admin to company
  const addCompanyAdmin = async (companyId, adminData) => {
    console.log("Asignee", companyId, { adminData });
    try {
      const response = await authApi.put(
        `company/admin/${companyId}`,
        adminData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (err) {
      console.log("Error adding company admin:", err);
      throw err;
    }
  };

  const completeData = {
    companiesData,
    setCompaniesData,
    getAllCompanies,
    updateCompany,
    deleteCompany,
    createCompany,
    restoreCompany,
    // permanentDeleteCompany,
    addCompanyAdmin,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    toggleStatus,
    total,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading, //
  };

  useEffect(() => {
    getAllCompanies();
  }, [itemsPerPage, currentPage]);

  return (
    <UserCompanyContext.Provider value={completeData}>
      {children}
    </UserCompanyContext.Provider>
  );
};

export const GetCtx = () => {
  const ctx = useContext(UserCompanyContext);
  return ctx;
};

export default CompaniesContext;
