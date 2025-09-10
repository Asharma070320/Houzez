// import React, { createContext, useContext, useState, useEffect } from "react";
// import { authApi } from "../api/axiosConfig";
// import toast from "react-hot-toast";
// import { useAuth } from "./AuthContext";

// const DashboardContext = createContext();

// export const useDashboard = () => {
//   const context = useContext(DashboardContext);
//   if (!context) {
//     throw new Error("useDashboard must be used within a DashboardProvider");
//   }
//   return context;
// };

// export const DashboardProvider = ({ children }) => {
//   const { user } = useAuth();
//   const [selectedProject, setSelectedProject] = useState("All selected");
//   const [dateRange, setDateRange] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [projects, setProjects] = useState([]);
//   const [dashboardData, setDashboardData] = useState({
//     summary: {
//       totalProjects: 0,
//       totalOpenNCRs: 0,
//       totalWIRsPending: 0,
//       totalOpenSOCM: 0,
//       totalMars: 0,
//     },
//     projects: [],
//   });
//   const [loading, setLoading] = useState(true);
//   const [selectedProjectData, setSelectedProjectData] = useState(null);

//   // Handle date range change
//   const handleDateRangeChange = () => {
//     if (startDate && endDate) {
//       setDateRange(`${startDate} to ${endDate}`);
//       // Refetch data with date range if needed
//       if (selectedProject === "All selected") {
//         fetchAllProjectsData();
//       } else {
//         const project = projects.find((p) => p.name === selectedProject);
//         if (project) {
//           fetchProjectData(project._id);
//         }
//       }
//     }
//   };

//   // Fetch all projects for the company
//   const fetchProjects = async () => {
//     try {
//       if (!user?.companyId?._id) return;

//       const response = await authApi.get(
//         `client/report/project/${user.companyId._id}`
//       );
//       if (response.success) {
//         setProjects(response.data);
//       }
//     } catch (error) {
//       console.error("Error fetching projects:", error);
//       toast.error("Failed to fetch projects");
//     }
//   };

//   // Fetch dashboard data for all projects
//   const fetchAllProjectsData = async () => {
//     try {
//       setLoading(true);
//       let url = `client/report/project/dashboard/data`;

//       if (startDate && endDate) {
//         url += `?startDate=${startDate}&endDate=${endDate}`;
//       }

//       const response = await authApi.get(url);

//       if (response.success) {
//         const data = response.data;
//         const summary = response.summary; // ✅ Directly from API

//         // Transform projects data
//         const transformedProjects = projects.map((project) => {
//           const projectId = project._id;

//           return {
//             id: projectId,
//             name: project.name,
//             location: project.location.address,
//             status: project.status === "active" ? "Open" : "Completed",
//             inspector: project.inspector || null,

//             socm: data.socm.find((s) => s.projectId === projectId)
//               ?.statusCounts || {
//               Pending: 0,
//               Submitted: 0,
//               Reassigned: 0,
//               Completed: 0,
//             },
//             ncr: data.ncr.find((n) => n.projectId === projectId)
//               ?.statusCounts || {
//               Pending: 0,
//               Submitted: 0,
//               Reassigned: 0,
//               Completed: 0,
//             },
//             wir: data.wir.find((w) => w.projectId === projectId)
//               ?.statusCounts || {
//               approved: 0,
//               pending: 0,
//               rejected: 0,
//               hold: 0,
//             },
//             mir: data.mir.find((m) => m.projectId === projectId)
//               ?.statusCounts || {
//               pending: 0,
//               approved: 0,
//               rejected: 0,
//               hold: 0,
//             },
//             mar: data.mar.find((m) => m.projectId === projectId)
//               ?.statusCounts || {
//               Pending: 0,
//               "Under Review": 0,
//               Approved: 0,
//               Rejected: 0,
//               "On Hold": 0,
//             },

//             trainings: {
//               sessions: project.trainings?.sessions || 0,
//               hours: project.trainings?.hours || 0,
//             },
//             qualityAlerts: project.qualityAlerts || 0,
//           };
//         });

//         setDashboardData({
//           summary: {
//             totalProjects: summary.totalProjects?.socm || 0, // ✅ take directly from API
//             totalOpenNCRs: summary.totalProjects?.ncr || 0,
//             totalWIRsPending: summary.totalProjects?.wir || 0,
//             totalOpenSOCM: summary.totalProjects?.socm || 0,
//             totalMars: summary.totalProjects?.mar || 0, // Adjust if backend supports
//           },
//           projects: transformedProjects,
//         });
//       }
//     } catch (error) {
//       console.error("Error fetching dashboard data:", error);
//       toast.error("Failed to fetch dashboard data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data for a specific project
//   const fetchProjectData = async (projectId) => {
//     try {
//       setLoading(true);
//       let url = `client/report/project/dashboard/data?projectId=${projectId}`;

//       if (startDate && endDate) {
//         url += `&startDate=${startDate}&endDate=${endDate}`;
//       }

//       const response = await authApi.get(url);

//       if (response.success) {
//         const data = response.data;
//         const summary = response.summary; // ✅ use summary from API
//         const project = projects.find((p) => p._id === projectId);

//         if (project) {
//           const projectData = {
//             id: projectId,
//             name: project.name,
//             location: project.location.address,
//             status: project.status === "active" ? "Open" : "Completed",
//             inspector: project.inspector || null,

//             socm: data.socm[0]?.statusCounts || {
//               Pending: 0,
//               Submitted: 0,
//               Reassigned: 0,
//               Completed: 0,
//             },
//             ncr: data.ncr[0]?.statusCounts || {
//               Pending: 0,
//               Submitted: 0,
//               Reassigned: 0,
//               Completed: 0,
//             },
//             wir: data.wir[0]?.statusCounts || {
//               approved: 0,
//               pending: 0,
//               rejected: 0,
//               hold: 0,
//             },
//             mir: data.mir[0]?.statusCounts || {
//               pending: 0,
//               approved: 0,
//               rejected: 0,
//               hold: 0,
//             },
//             mar: data.mar[0]?.statusCounts || {
//               Pending: 0,
//               "Under Review": 0,
//               Approved: 0,
//               Rejected: 0,
//               "On Hold": 0,
//             },

//             trainings: {
//               sessions: project.trainings?.sessions || 0,
//               hours: project.trainings?.hours || 0,
//             },
//             qualityAlerts: project.qualityAlerts || 0,
//           };

//           setSelectedProjectData(projectData);

//           setDashboardData((prev) => ({
//             ...prev,
//             summary: {
//               totalProjects: summary.totalProjects?.socm || 0,
//               totalOpenNCRs: summary.totalProjects?.ncr || 0,
//               totalWIRsPending: summary.totalProjects?.wir || 0,
//               totalOpenSOCM: summary.totalProjects?.socm || 0,
//               totalMars: summary.totalProjects?.mar || 0, // Or adjust if API gives specific alerts
//             },
//           }));
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching project data:", error);
//       toast.error("Failed to fetch project data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle project selection change
//   const handleProjectChange = (projectValue) => {
//     setSelectedProject(projectValue);
//     setSelectedProjectData(null);

//     if (projectValue === "All selected") {
//       fetchAllProjectsData();
//     } else {
//       const project = projects.find((p) => p.name === projectValue);
//       if (project) {
//         fetchProjectData(project._id);
//       }
//     }
//   };

//   // Initial data fetch
//   useEffect(() => {
//     if (user?.companyId?._id) {
//       fetchProjects();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (projects.length > 0) {
//       fetchAllProjectsData();
//     }
//   }, [projects]);

//   const value = {
//     selectedProject,
//     setSelectedProject: handleProjectChange,
//     dateRange,
//     setDateRange,
//     startDate,
//     setStartDate,
//     endDate,
//     setEndDate,
//     handleDateRangeChange,
//     dashboardData,
//     projects,
//     loading,
//     selectedProjectData,
//     fetchAllProjectsData,
//     fetchProjectData,
//   };

//   return (
//     <DashboardContext.Provider value={value}>
//       {children}
//     </DashboardContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/axiosConfig";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const { user } = useAuth();
  const [selectedProject, setSelectedProject] = useState("All selected");
  const [dateRange, setDateRange] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [projects, setProjects] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    summary: {
      totalProjects: 0,
      totalOpenNCRs: 0,
      totalWIRsPending: 0,
      totalOpenSOCM: 0,
      totalMars: 0,
    },
    projects: [],
  });
  const [loading, setLoading] = useState(true);
  const [selectedProjectData, setSelectedProjectData] = useState(null);

  // Handle date range change
  const handleDateRangeChange = () => {
    if (startDate && endDate) {
      setDateRange(`${startDate} to ${endDate}`);
      // Refetch data with date range if needed
      if (selectedProject === "All selected") {
        fetchAllProjectsData();
      } else {
        const project = projects.find((p) => p.name === selectedProject);
        if (project) {
          fetchProjectData(project._id);
        }
      }
    }
  };

  // Fetch all projects for the company
  const fetchProjects = async () => {
    try {
      if (!user?.companyId?._id) return;

      const response = await authApi.get(
        `client/report/project/${user.companyId._id}`
      );
      if (response.success) {
        setProjects(response.data);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to fetch projects");
    }
  };

  // Fetch dashboard data for all projects
  const fetchAllProjectsData = async () => {
    try {
      setLoading(true);
      let url = `client/report/project/dashboard/data`;

      // Build query params - use 'from' and 'to' instead of 'startDate' and 'endDate'
      const params = new URLSearchParams();

      if (startDate && endDate) {
        params.append("from", startDate);
        params.append("to", endDate);
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await authApi.get(url);

      if (response.success) {
        const data = response.data;
        const summary = response.summary; // ✅ Directly from API
        const training = response.trainingResults;
        // Transform projects data
        const transformedProjects = projects.map((project) => {
          const projectId = project._id;

          return {
            id: projectId,
            name: project.name,
            location: project.location.address,
            status: project.status === "active" ? "Open" : "Completed",
            inspector: project.inspector || null,

            socm: data.socm.find((s) => s.projectId === projectId)
              ?.statusCounts || {
              Pending: 0,
              Submitted: 0,
              Reassigned: 0,
              Completed: 0,
            },
            ncr: data.ncr.find((n) => n.projectId === projectId)
              ?.statusCounts || {
              Pending: 0,
              Submitted: 0,
              Reassigned: 0,
              Completed: 0,
            },
            wir: data.wir.find((w) => w.projectId === projectId)
              ?.statusCounts || {
              approved: 0,
              pending: 0,
              rejected: 0,
              hold: 0,
            },
            mir: data.mir.find((m) => m.projectId === projectId)
              ?.statusCounts || {
              pending: 0,
              approved: 0,
              rejected: 0,
              hold: 0,
            },
            mar: data.mar.find((m) => m.projectId === projectId)
              ?.statusCounts || {
              Pending: 0,
              "Under Review": 0,
              Approved: 0,
              Rejected: 0,
              "On Hold": 0,
            },

            trainings: {
              sessions: project.trainings?.sessions || 0,
              hours: project.trainings?.hours || 0,
            },
            qualityAlerts: project.qualityAlerts || 0,
          };
        });

        setDashboardData({
          summary: {
            totalProjects: summary.totalProjects?.socm || 0, // ✅ take directly from API
            totalOpenNCRs: summary.totalProjects?.ncr || 0,
            totalWIRsPending: summary.totalProjects?.wir || 0,
            totalOpenSOCM: summary.totalProjects?.socm || 0,
            totalMars: summary.totalProjects?.mar || 0,
            totalMirs: summary.totalProjects?.mir || 0, // Adjust if backend supports
          },
          projects: transformedProjects,
          trainingCount: training,
        });
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data for a specific project
  const fetchProjectData = async (projectId) => {
    try {
      setLoading(true);

      // Build query params - use 'from' and 'to' instead of 'startDate' and 'endDate'
      const params = new URLSearchParams();
      params.append("projectId", projectId);

      if (startDate && endDate) {
        params.append("from", startDate);
        params.append("to", endDate);
      }

      const url = `client/report/project/dashboard/data?${params.toString()}`;

      const response = await authApi.get(url);

      if (response.success) {
        const data = response.data;
        const summary = response.summary; // ✅ use summary from API
        const project = projects.find((p) => p._id === projectId);
        const training = response.trainingResult;
        if (project) {
          const projectData = {
            id: projectId,
            name: project.name,
            location: project.location.address,
            status: project.status === "active" ? "Open" : "Completed",
            inspector: project.inspector || null,

            socm: data.socm[0]?.statusCounts || {
              Pending: 0,
              Submitted: 0,
              Reassigned: 0,
              Completed: 0,
            },
            ncr: data.ncr[0]?.statusCounts || {
              Pending: 0,
              Submitted: 0,
              Reassigned: 0,
              Completed: 0,
            },
            wir: data.wir[0]?.statusCounts || {
              approved: 0,
              pending: 0,
              rejected: 0,
              hold: 0,
            },
            mir: data.mir[0]?.statusCounts || {
              pending: 0,
              approved: 0,
              rejected: 0,
              hold: 0,
            },
            mar: data.mar[0]?.statusCounts || {
              Pending: 0,
              "Under Review": 0,
              Approved: 0,
              Rejected: 0,
              "On Hold": 0,
            },

            trainings: {
              sessions: project.trainings?.sessions || 0,
              hours: project.trainings?.hours || 0,
            },
            qualityAlerts: project.qualityAlerts || 0,
          };

          setSelectedProjectData(projectData);

          setDashboardData((prev) => ({
            ...prev,
            summary: {
              totalProjects: summary.totalProjects?.socm || 0,
              totalOpenNCRs: summary.totalProjects?.ncr || 0,
              totalWIRsPending: summary.totalProjects?.wir || 0,
              totalOpenSOCM: summary.totalProjects?.socm || 0,
              totalMars: summary.totalProjects?.mar || 0,
              totalMirs: summary.totalProjects?.mir || 0, // Or adjust if API gives specific alerts
            },
            trainingCount: training,
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching project data:", error);
      toast.error("Failed to fetch project data");
    } finally {
      setLoading(false);
    }
  };

  // Handle project selection change
  const handleProjectChange = (projectValue) => {
    setSelectedProject(projectValue);
    setSelectedProjectData(null);

    if (projectValue === "All selected") {
      fetchAllProjectsData();
    } else {
      const project = projects.find((p) => p.name === projectValue);
      if (project) {
        fetchProjectData(project._id);
      }
    }
  };

  // Initial data fetch
  useEffect(() => {
    if (user?.companyId?._id) {
      fetchProjects();
    }
  }, [user]);

  useEffect(() => {
    if (projects.length > 0) {
      fetchAllProjectsData();
    }
  }, [projects]);

  const value = {
    selectedProject,
    setSelectedProject: handleProjectChange,
    dateRange,
    setDateRange,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    handleDateRangeChange,
    dashboardData,
    projects,
    loading,
    selectedProjectData,
    fetchAllProjectsData,
    fetchProjectData,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
