import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { useParams } from "react-router";

export const ProjectDashboardContext = createContext({});
const ProjectDashboardProvider = ({ children }) => {
  const [socmData, setSocmData] = useState([]);
  const [ncrData, setNcrData] = useState([]);
  const [concreteData, setConcreteData] = useState([]);
  const { projectId } = useParams();
  console.log({ projectId });

  const fetchSocm = async () => {
    try {
      const response = await authApi.get(
        `client/report/socm/analytics/${projectId}`
      );
      console.log(response);
      setSocmData(response.data);
    } catch (error) {
      console.log(error);

      toast.error(error.message);
    }
  };
  const fetchNcr = async () => {
    try {
      const response = await authApi.get(
        `client/report/ncr/analytics/${projectId}`
      );
      console.log(response);
      setNcrData(response.data);
    } catch (error) {
      console.log(error);

      toast.error(error.message);
    }
  };
  const fetchConcrete = async () => {
    try {
      const response = await authApi.get(
        `client/report/concrete/qty/${projectId}`
      );
      console.log("concreteData", response);
      setConcreteData(response.data);
    } catch (error) {
      console.log(error);

      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchSocm();
    fetchNcr();
    fetchConcrete();
  }, []);

  const values = {
    socmData,
    setSocmData,
    ncrData,
    setNcrData,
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
