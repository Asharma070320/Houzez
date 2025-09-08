import { createContext, useContext, useState } from "react";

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

  const contextValue = {
    // State
    reportData,
    setReportData,
    companies,
    setCompanies,
    projects,
    setProjects,
    selectedCompany,
    setSelectedCompany,
    selectedProject,
    setSelectedProject,
    loading,
    setLoading,
    errors,
    setErrors,
  };

  return (
    <UserReportContext.Provider value={contextValue}>
      {children}
    </UserReportContext.Provider>
  );
};

export const ReportCtx = () => {
  const ctx = useContext(UserReportContext);
  if (!ctx) {
    throw new Error("ReportCtx must be used within a ReportContext Provider");
  }
  return ctx;
};

export default ReportContext;
