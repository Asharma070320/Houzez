// import React, { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";
// import toast from "react-hot-toast";
// import { useParams } from "react-router";

// export const ProjectAssessmentContext = createContext({});

// const ProjectAssessmentProvider = ({ children }) => {
//   const [contractors, setContractors] = useState([]);
//   const [selectedContractor, setSelectedContractor] = useState(null);
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
//   const getMonthNames = () => {
//     return [
//       "Jan",
//       "Feb",
//       "Mar",
//       "Apr",
//       "May",
//       "Jun",
//       "Jul",
//       "Aug",
//       "Sep",
//       "Oct",
//       "Nov",
//       "Dec",
//     ];
//   };
//   const [selectedMonth, setSelectedMonth] = useState(
//     getMonthNames()[new Date().getMonth()]
//   );

//   const [monthlyScoreData, setMonthlyScoreData] = useState([]);
//   const [dashboardData, setDashboardData] = useState({
//     projectInfo: {
//       name: "The Residence Estates 63A, Gurugram",
//       location: "Sector 63A, Gurugram (HR)",
//       progress: "35%",
//       assessmentDate: "07-Mar-25",
//     },
//     overallRating: "0.0 / 10",
//     completionStats: {
//       overall: "0%",
//       onTrack: "0%",
//       delayed: "0%",
//     },
//     assessmentItems: [],
//   });
//   const [loading, setLoading] = useState(false);
//   const [contractorLoading, setContractorLoading] = useState(false);
//   const { projectId } = useParams();

//   // Fetch all contractors for the project
//   const fetchContractors = async () => {
//     if (!projectId) return;

//     setContractorLoading(true);
//     try {
//       const response = await authApi.get(
//         `client/user/getAllContractor?projectId=${projectId}`
//       );

//       if (response.success && response.data) {
//         setContractors(response.data);
//         // Auto-select first contractor if available
//         if (response.data.length > 0 && !selectedContractor) {
//           setSelectedContractor(response.data[0]);
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching contractors:", error);
//       toast.error("Failed to fetch contractors");
//     } finally {
//       setContractorLoading(false);
//     }
//   };

//   // Fetch monthly score data for selected contractor
//   const fetchMonthlyScoreData = async () => {
//     if (!selectedContractor || !projectId) return;

//     setLoading(true);
//     try {
//       const response = await authApi.get(
//         `client/contractor/get-monthly-score?year=${selectedYear}&contractorId=${selectedContractor._id}&projectId=${projectId}`
//       );

//       if (response.success && response.data?.score) {
//         setMonthlyScoreData(response.data.score);
//       }
//     } catch (error) {
//       console.error("Error fetching monthly score data:", error);
//       toast.error("Failed to fetch monthly score data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle contractor selection
//   const handleContractorChange = (contractor) => {
//     setSelectedContractor(contractor);
//   };

//   // Handle year selection
//   const handleYearChange = (year) => {
//     setSelectedYear(year);
//   };
//   const handleMonthChange = (month) => {
//     setSelectedMonth(month);
//   };

//   const getAvailableYears = () => {
//     const currentYear = new Date().getFullYear();
//     const years = [];
//     for (let i = 0; i < 5; i++) {
//       years.push(currentYear - i);
//     }
//     return years;
//   };

//   // Get month names for chart labels

//   // Process monthly data for chart
//   const getProcessedMonthlyData = () => {
//     const monthNames = getMonthNames();
//     return monthlyScoreData.map((item) => ({
//       month: monthNames[item.month - 1],
//       score: item.finalScore || 0,
//       ...item,
//     }));
//   };

//   // Calculate overall metrics from monthly data
//   const calculateOverallMetrics = () => {
//     if (!monthlyScoreData.length) return;

//     const totalScore = monthlyScoreData.reduce(
//       (sum, item) => sum + (item.finalScore || 0),
//       0
//     );
//     const averageScore = totalScore / monthlyScoreData.length;
//     const completedMonths = monthlyScoreData.filter(
//       (item) => item.finalScore > 0
//     ).length;
//     const completionRate = (completedMonths / monthlyScoreData.length) * 100;

//     setDashboardData((prev) => ({
//       ...prev,
//       overallRating: `${averageScore.toFixed(1)} / 10`,
//       completionStats: {
//         overall: `${completionRate.toFixed(0)}%`,
//         onTrack: `${Math.max(0, completionRate - 20).toFixed(0)}%`,
//         delayed: `${Math.min(20, 100 - completionRate).toFixed(0)}%`,
//       },
//     }));
//   };

//   // Fetch contractors on component mount
//   useEffect(() => {
//     fetchContractors();
//   }, [projectId]);

//   // Fetch monthly data when contractor or year changes
//   useEffect(() => {
//     if (selectedContractor) {
//       fetchMonthlyScoreData();
//     }
//   }, [selectedContractor, selectedYear, projectId]);

//   // Calculate metrics when monthly data changes
//   useEffect(() => {
//     calculateOverallMetrics();
//   }, [monthlyScoreData]);

//   const values = {
//     contractors,
//     selectedContractor,
//     selectedYear,
//     selectedMonth,
//     monthlyScoreData,
//     dashboardData,
//     loading,
//     contractorLoading,
//     handleContractorChange,
//     handleYearChange,
//     handleMonthChange,
//     getAvailableYears,
//     getProcessedMonthlyData,
//     setDashboardData,
//     getMonthNames,
//   };

//   return (
//     <ProjectAssessmentContext.Provider value={values}>
//       {children}
//     </ProjectAssessmentContext.Provider>
//   );
// };

// export const useProjectAssessmentContext = () =>
//   useContext(ProjectAssessmentContext);

// export default ProjectAssessmentProvider;

import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { useParams } from "react-router";

export const ProjectAssessmentContext = createContext({});

const ProjectAssessmentProvider = ({ children }) => {
  const [contractors, setContractors] = useState([]);
  const [selectedContractor, setSelectedContractor] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const getMonthNames = () => {
    return [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
  };
  const [selectedMonth, setSelectedMonth] = useState(
    getMonthNames()[new Date().getMonth()]
  );

  const [monthlyScoreData, setMonthlyScoreData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    projectInfo: {
      name: "The Residence Estates 63A, Gurugram",
      location: "Sector 63A, Gurugram (HR)",
      progress: "35%",
      assessmentDate: "07-Mar-25",
    },
    overallRating: "0.0 / 10",
    completionStats: {
      overall: "0%",
      onTrack: "0%",
      delayed: "0%",
    },
    assessmentItems: [],
  });
  const [loading, setLoading] = useState(false);
  const [contractorLoading, setContractorLoading] = useState(false);
  const [performanceLoading, setPerformanceLoading] = useState(false);
  const { projectId } = useParams();

  // Fetch all contractors for the project
  const fetchContractors = async () => {
    if (!projectId) return;

    setContractorLoading(true);
    try {
      const response = await authApi.get(
        `client/user/getAllContractor?projectId=${projectId}`
      );

      if (response.success && response.data) {
        setContractors(response.data);
        // Auto-select first contractor if available
        if (response.data.length > 0 && !selectedContractor) {
          setSelectedContractor(response.data[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching contractors:", error);
      toast.error("Failed to fetch contractors");
    } finally {
      setContractorLoading(false);
    }
  };

  // Fetch monthly score data for selected contractor
  const fetchMonthlyScoreData = async () => {
    if (!selectedContractor || !projectId) return;

    setLoading(true);
    try {
      const response = await authApi.get(
        `client/contractor/get-monthly-score?year=${selectedYear}&contractorId=${selectedContractor._id}&projectId=${projectId}`
      );

      if (response.success && response.data?.score) {
        setMonthlyScoreData(response.data.score);
      }
    } catch (error) {
      console.error("Error fetching monthly score data:", error);
      // toast.error("Failed to fetch monthly score data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch contractor performance data
  const fetchPerformanceData = async () => {
    if (!selectedContractor || !projectId) return;

    setPerformanceLoading(true);
    try {
      const response = await authApi.get(
        `client/project/get-contractor-performance-list?projectId=${projectId}&month=${selectedMonth}&year=${selectedYear}`
      );

      if (response.success && response.data?.list) {
        setPerformanceData(response.data.list);
      }
    } catch (error) {
      console.error("Error fetching performance data:", error);
      toast.error("Failed to fetch performance data");
    } finally {
      setPerformanceLoading(false);
    }
  };

  // Handle contractor selection
  const handleContractorChange = (contractor) => {
    setSelectedContractor(contractor);
  };

  // Handle year selection
  const handleYearChange = (year) => {
    setSelectedYear(year);
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
  };

  const getAvailableYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = 0; i < 5; i++) {
      years.push(currentYear - i);
    }
    return years;
  };

  // Process monthly data for chart
  const getProcessedMonthlyData = () => {
    const monthNames = getMonthNames();
    return monthlyScoreData.map((item) => ({
      month: monthNames[item.month - 1],
      score: item.finalScore || 0,
      ...item,
    }));
  };

  // Calculate overall metrics from monthly data
  const calculateOverallMetrics = () => {
    if (!monthlyScoreData.length) return;

    const totalScore = monthlyScoreData.reduce(
      (sum, item) => sum + (item.finalScore || 0),
      0
    );
    const averageScore = totalScore / monthlyScoreData.length;
    const completedMonths = monthlyScoreData.filter(
      (item) => item.finalScore > 0
    ).length;
    const completionRate = (completedMonths / monthlyScoreData.length) * 100;

    setDashboardData((prev) => ({
      ...prev,
      overallRating: `${averageScore.toFixed(1)} / 10`,
      completionStats: {
        overall: `${completionRate.toFixed(0)}%`,
        onTrack: `${Math.max(0, completionRate - 20).toFixed(0)}%`,
        delayed: `${Math.min(20, 100 - completionRate).toFixed(0)}%`,
      },
    }));
  };

  // Fetch contractors on component mount
  useEffect(() => {
    fetchContractors();
  }, [projectId]);

  // Fetch monthly data when contractor or year changes
  useEffect(() => {
    if (selectedContractor) {
      fetchMonthlyScoreData();
    }
  }, [selectedContractor, selectedYear, projectId]);

  // Fetch performance data when contractor, month or year changes
  useEffect(() => {
    if (selectedContractor) {
      fetchPerformanceData();
    }
  }, [selectedContractor, selectedMonth, selectedYear, projectId]);

  // Calculate metrics when monthly data changes
  useEffect(() => {
    calculateOverallMetrics();
  }, [monthlyScoreData]);

  const values = {
    contractors,
    selectedContractor,
    selectedYear,
    selectedMonth,
    monthlyScoreData,
    performanceData,
    dashboardData,
    loading,
    contractorLoading,
    performanceLoading,
    handleContractorChange,
    handleYearChange,
    handleMonthChange,
    getAvailableYears,
    getProcessedMonthlyData,
    setDashboardData,
    getMonthNames,
    fetchPerformanceData,
  };

  return (
    <ProjectAssessmentContext.Provider value={values}>
      {children}
    </ProjectAssessmentContext.Provider>
  );
};

export const useProjectAssessmentContext = () =>
  useContext(ProjectAssessmentContext);

export default ProjectAssessmentProvider;
