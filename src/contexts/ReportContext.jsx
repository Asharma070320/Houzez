import { createContext, useContext, useState } from "react";

export const UserReportContext = createContext({});

const ReportContext = ({ children }) => {
  const [reportData, setReportData] = useState([]);

  const completeData = {
    reportData,
    setReportData,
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
