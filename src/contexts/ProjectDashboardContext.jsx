import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { useParams } from "react-router";

export const ProjectDashboardContext = createContext({});

const ProjectDashboardProvider = ({ children }) => {
  const [socmData, setSocmData] = useState({});
  const [ncrData, setNcrData] = useState({});
  const [loading, setLoading] = useState(true); // Changed to boolean true
  const [concreteData, setConcreteData] = useState([]);
  const [wirData, setWirData] = useState(null);
  const { projectId } = useParams();

  console.log({ projectId });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch both SOCM and NCR data in parallel
      const [socmResponse, ncrResponse, concreteResponse, wirResponse] =
        await Promise.all([
          authApi.get(`client/report/socm/analytics/${projectId}`),
          authApi.get(`client/report/ncr/analytics/${projectId}`),
          authApi.get(`client/report/concrete/qty/${projectId}`),
          authApi.get(`client/report/wir/analytics/${projectId}`),
        ]);

      console.log({ socmResponse, ncrResponse });

      if (socmResponse?.success) {
        setSocmData(socmResponse.data);
      }
      if (ncrResponse?.success) {
        setNcrData(ncrResponse.data);
      }
      if (concreteResponse?.success) {
        setConcreteData(concreteResponse?.data);
      }
      if (wirResponse?.success) {
        setWirData(wirResponse?.data);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [projectId]); // Added projectId as dependency

  const values = {
    socmData,
    setSocmData,
    ncrData,
    setNcrData,
    loading,
    concreteData,
    setConcreteData,
  };

  return (
    <ProjectDashboardContext.Provider value={values}>
      {children}
    </ProjectDashboardContext.Provider>
  );
};

export const useProjectDashboardContext = () =>
  useContext(ProjectDashboardContext);

export default ProjectDashboardProvider;
