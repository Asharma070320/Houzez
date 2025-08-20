import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/axiosConfig";

export const UserReportContext = createContext({});

const ReportContext = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch companies
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await authApi.get('client/report/companies');
      setCompanies(response?.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchCompanies();
  }, []);

  const completeData = {
    companies,
    setCompanies,
    loading,
    error,
    fetchCompanies, 
  };

  return (
    <UserReportContext.Provider value={completeData}>
      {children}
    </UserReportContext.Provider>
  );
};

export const ReportCtx = () => {
  const ctx = useContext(UserReportContext);
  return ctx;
};

export default ReportContext;