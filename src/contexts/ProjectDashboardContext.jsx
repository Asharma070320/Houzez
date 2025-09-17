import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { useParams } from "react-router";

export const ProjectDashboardContext = createContext({});

const ProjectDashboardProvider = ({ children }) => {
  const [socmData, setSocmData] = useState({});
  const [ncrData, setNcrData] = useState({});
  const [concreteData, setConcreteData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState([]);
  const [materialData, setMaterialData] = useState([]);
  const [materialDataArray, setmaterialDataArray] = useState([]);
  const [learningData, setlearningDataArray] = useState([]);
  const [sopData, setSopData] = useState([]);
  const [msData, setMsData] = useState([]);
  const [reportDate, setReportDate] = useState(null);
  const [mirData, setMirData] = useState([]);
  // const [mirPieData, setMirPieData] = useState();
  const { projectId } = useParams();

  console.log({ reportDate });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch both SOCM and NCR data in parallel
      const [
        socmResponse,
        ncrResponse,
        concreteResponse,
        reportResponse,
        materialResponse,
        learningResponse,
        sopResponse,
        msResponse,
        mirResponse,
      ] = await Promise.all([
        authApi.get(`client/report/socm/analytics/${projectId}`),
        authApi.get(`client/report/ncr/analytics/${projectId}`),
        authApi.get(`client/report/concrete/qty/${projectId}`),
        authApi.get(`client/report/wir/analytics/${projectId}`),
        authApi.get(`client/report/material/analytics/${projectId}`),
        authApi.get(`client/report/learning/analytics/${projectId}`),
        authApi.get(`client/report/sop/itp/analytics`),
        authApi.get(`client/report/ms/analytics`),
        authApi.get(
          `client/report/get-material-inspection-report?projectId=${projectId}&reportDate=${reportDate}`
        ),
      ]);

      console.log({
        socmResponse,
        ncrResponse,
        reportResponse,
        materialResponse,
        learningResponse,
        mirResponse,
      });

      if (socmResponse?.success) {
        setSocmData(socmResponse.data);
      }
      if (ncrResponse?.success) {
        setNcrData(ncrResponse.data);
      }
      if (concreteResponse?.success) {
        setConcreteData(concreteResponse?.data);
      }
      if (reportResponse?.success) {
        setReportData(reportResponse?.data.reportCounts);
      }
      if (materialResponse?.success) {
        setMaterialData(materialResponse?.data);
        setmaterialDataArray(materialResponse?.data.materials);
      }
      if (learningResponse?.success) {
        setlearningDataArray(learningResponse.data);
      }
      if (sopResponse?.success) {
        setSopData(sopResponse.data);
      }
      if (msResponse?.success) {
        setMsData(msResponse.data);
      }
      if (mirResponse?.success) {
        setMirData(mirResponse.data);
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
  }, [projectId, reportDate]); // Added projectId as dependency

  const values = {
    socmData,
    setSocmData,
    ncrData,
    setNcrData,
    loading,
    concreteData,
    setConcreteData,
    reportData,
    setReportData,
    materialData,
    setMaterialData,
    materialDataArray,
    setmaterialDataArray,
    learningData,
    setlearningDataArray,
    sopData,
    setSopData,
    msData,
    setMsData,
    reportDate,
    setReportDate,
    mirData,
    setMirData,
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
