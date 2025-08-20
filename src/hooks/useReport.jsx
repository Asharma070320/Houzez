import { ReportCtx } from '../contexts/ReportContext';

const useReport = () => {
  const { companies, loading, error, fetchCompanies } = ReportCtx();

  // Return all the values so components can destructure
  return {
    companies,
    loading,
    error,
    fetchCompanies,
  };
};

export default useReport;
