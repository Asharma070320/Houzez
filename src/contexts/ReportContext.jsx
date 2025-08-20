import { createContext, useContext, useState, useCallback } from "react";
import { authApi } from "../api/axiosConfig";

export const UserReportContext = createContext({});

const ReportContext = ({ children }) => {
  const [reportData, setReportData] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [loading, setLoading] = useState({
    companies: false,
    projects: false,
  });
  const [errors, setErrors] = useState({
    companies: null,
    projects: null,
  });

  // Fetch companies
  const fetchCompanies = useCallback(async () => {
    setLoading((prev) => ({ ...prev, companies: true }));
    setErrors((prev) => ({ ...prev, companies: null }));

    try {
      const response = await authApi.get("client/report/companies");
      console.log("companies", { response });

      const data = response?.data;

      if (response.success) {
        setCompanies(data);
      } else {
        setErrors((prev) => ({
          ...prev,
          companies: data.message || "Failed to fetch companies",
        }));
      }
    } catch (error) {
      console.error("Error fetching companies:", error);
      setErrors((prev) => ({
        ...prev,
        companies: "Failed to fetch companies",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, companies: false }));
    }
  }, []);
  console.log({ companies });

  // Fetch projects by company ID
  const fetchProjects = useCallback(async (companyId) => {
    if (!companyId) {
      setProjects([]);
      setSelectedProject("");
      return;
    }

    setLoading((prev) => ({ ...prev, projects: true }));
    setErrors((prev) => ({ ...prev, projects: null }));

    try {
      const response = await authApi.get(`client/report/project/${companyId}`);
      console.log({ response });

      const data = response.data;

      if (response.success) {
        setProjects(data);
      } else {
        setErrors((prev) => ({
          ...prev,
          projects: data.message || "Failed to fetch projects",
        }));
        setProjects([]);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      setErrors((prev) => ({ ...prev, projects: "Failed to fetch projects" }));
      setProjects([]);
    } finally {
      setLoading((prev) => ({ ...prev, projects: false }));
    }
  }, []);

  // Handle company selection
  const handleCompanyChange = useCallback(
    (companyId) => {
      setSelectedCompany(companyId);
      setSelectedProject(""); // Reset project selection
      fetchProjects(companyId);
    },
    [fetchProjects]
  );

  // Handle project selection
  const handleProjectChange = useCallback((projectId) => {
    setSelectedProject(projectId);
  }, []);

  const completeData = {
    reportData,
    setReportData,
    companies,
    projects,
    selectedCompany,
    selectedProject,
    loading,
    errors,
    fetchCompanies,
    fetchProjects,
    handleCompanyChange,
    handleProjectChange,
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
