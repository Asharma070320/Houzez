// import React, { createContext, useContext, useState } from "react";

// const DashboardContext = createContext();

// export const useDashboard = () => {
//   const context = useContext(DashboardContext);
//   if (!context) {
//     throw new Error("useDashboard must be used within a DashboardProvider");
//   }
//   return context;
// };

// export const DashboardProvider = ({ children }) => {
//   const [selectedProject, setSelectedProject] = useState("All selected");
//   const [dateRange, setDateRange] = useState("");

//   // Static data - you can replace this with API calls later
//   const [dashboardData] = useState({
//     summary: {
//       totalProjects: 45,
//       totalOpenNCRs: 150,
//       totalWIRsPending: 60,
//       totalOpenSOCM: 820,
//       totalQualityAlerts: 175,
//     },
//     projects: [
//       // {
//       //   id: 1,
//       //   name: "Godrej Frontier",
//       //   location: "Mumbai",
//       //   status: "Open",
//       //   ncr: { open: 10, closed: 0 },
//       //   wir: { open: 8, closed: 0 },
//       //   mar: { open: 6, closed: 0 },
//       //   socm: { open: 8, closed: 0 },
//       //   trainings: { sessions: 5, hours: 20 },
//       //   qualityAlerts: 12,
//       // },
//       {
//         id: 2,
//         name: "Paradise Heights",
//         location: "Chennai",
//         inspector: "Priya Mehta",
//         status: "Completed",
//         ncr: { completed: 8, open: 0 },
//         wir: { completed: 4, open: 0 },
//         mar: { completed: 5, open: 0 },
//         socm: { open: 8, closed: 0 },
//         trainings: { sessions: 6, hours: 15 },
//         qualityAlerts: 8,
//       },
//       {
//         id: 3,
//         name: "Sunset Villas",
//         location: "Bangalore",
//         inspector: "Rajesh Verma",
//         status: "Completed",
//         ncr: { open: 12, closed: 0 },
//         wir: { open: 8, closed: 0 },
//         mar: { open: 5, closed: 0 },
//         socm: { open: 8, closed: 0 },
//         trainings: { sessions: 4, hours: 25 },
//         qualityAlerts: 20,
//       },
//       {
//         id: 4,
//         name: "Paradise Heights",
//         location: "Chennai",
//         inspector: "Priya Mehta",
//         status: "Completed",
//         ncr: { completed: 8, open: 0 },
//         wir: { completed: 4, open: 0 },
//         mar: { completed: 5, open: 0 },
//         socm: { open: 8, closed: 0 },
//         trainings: { sessions: 6, hours: 15 },
//         qualityAlerts: 8,
//       },
//       {
//         id: 5,
//         name: "Sunset Villas",
//         location: "Bangalore",
//         inspector: "Rajesh Verma",
//         status: "Completed",
//         ncr: { open: 12, closed: 0 },
//         wir: { open: 8, closed: 0 },
//         mar: { open: 5, closed: 0 },
//         socm: { open: 8, closed: 0 },
//         trainings: { sessions: 4, hours: 25 },
//         qualityAlerts: 20,
//       },
//     ],
//   });

//   const value = {
//     selectedProject,
//     setSelectedProject,
//     dateRange,
//     setDateRange,
//     dashboardData,
//   };

//   return (
//     <DashboardContext.Provider value={value}>
//       {children}
//     </DashboardContext.Provider>
//   );
// };


import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserDashboardContext = createContext({});

const DashboardContext = ({ children }) => {
  const [dashboardData, setDashboardData] = useState({
    summary: {
      totalProjects: 0,
      totalOpenNCRs: 0,
      totalWIRsPending: 0,
      totalOpenSOCM: 0,
      totalQualityAlerts: 0,
    },
    projects: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);

  // Dashboard specific states
  const [selectedProject, setSelectedProject] = useState("All selected");
  const [dateRange, setDateRange] = useState("");
  const [projectIds, setProjectIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch dashboard data
  const fetchDashboardData = async (isSearch = false) => {
    console.log({ selectedProject, dateRange, statusFilter });
    try {
      if (isSearch) {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }

      const params = {};

      // Add project filter if not "All selected"
      if (selectedProject !== "All selected") {
        params.projectId = selectedProject;
      }

      // Add date range if provided
      if (dateRange) {
        params.dateRange = dateRange;
      }

      // Add search term if provided
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Add status filter if not "all"
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const response = await authApi.get(`dashboard/data`, {
        params,
      });
      console.log({ response });

      setDashboardData(response?.data);
    } catch (err) {
      setError(err.message);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  // Fetch data for a specific project
  const fetchProjectData = async (projectId) => {
    try {
      setLoading(true);
      const response = await authApi.get(
        `dashboard/project/${projectId}`
      );
      return transformApiDataToProject(response.data, projectId);
    } catch (err) {
      console.error("Error fetching project data:", err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Transform API response to match UI structure
  const transformApiDataToProject = (data, projectId) => {
    const { socm, ncr, wir, mir, mar } = data;

    const socrData = socm?.[0] || {};
    const ncrData = ncr?.[0] || {};
    const wirData = wir?.[0] || {};
    const mirData = mir?.[0] || {};
    const marData = mar?.[0] || {};

    const openNCRs = (ncrData.statusCounts?.Pending || 0) + 
                     (ncrData.statusCounts?.Submitted || 0) + 
                     (ncrData.statusCounts?.Reassigned || 0);
    
    const pendingWIRs = wirData.statusCounts?.pending || 0;
    
    const openSOCM = (socrData.statusCounts?.Pending || 0) + 
                     (socrData.statusCounts?.Submitted || 0) + 
                     (socrData.statusCounts?.Reassigned || 0);

    const completedNCRs = ncrData.statusCounts?.Completed || 0;
    const approvedWIRs = wirData.statusCounts?.approved || 0;
    const approvedMARs = marData.statusCounts?.Approved || 0;

    return {
      id: projectId,
      name: `Project ${projectId.slice(-6)}`,
      location: "Loading...",
      inspector: "TBD",
      status: openNCRs > 0 || pendingWIRs > 0 || openSOCM > 0 ? "Open" : "Completed",
      ncr: {
        open: openNCRs,
        completed: completedNCRs
      },
      wir: {
        open: pendingWIRs,
        completed: approvedWIRs
      },
      mar: {
        open: (marData.statusCounts?.Pending || 0) + 
              (marData.statusCounts?.["Under Review"] || 0),
        completed: approvedMARs
      },
      mir: {
        open: mirData.statusCounts?.pending || 0,
        completed: mirData.statusCounts?.approved || 0
      },
      socm: {
        open: openSOCM,
        closed: socrData.statusCounts?.Completed || 0
      },
      trainings: {
        sessions: 0,
        hours: 0
      },
      qualityAlerts: 0
    };
  };

  // Calculate summary from all projects
  const calculateSummary = (projects) => {
    return {
      totalProjects: projects.length,
      totalOpenNCRs: projects.reduce((sum, project) => sum + project.ncr.open, 0),
      totalWIRsPending: projects.reduce((sum, project) => sum + project.wir.open, 0),
      totalOpenSOCM: projects.reduce((sum, project) => sum + project.socm.open, 0),
      totalQualityAlerts: projects.reduce((sum, project) => sum + project.qualityAlerts, 0),
    };
  };

  // Fetch data for multiple projects
  const fetchAllProjectsData = async (projectIdList) => {
    setLoading(true);
    setError(null);
    
    try {
      const projectPromises = projectIdList.map(id => fetchProjectData(id));
      const projectResults = await Promise.all(projectPromises);
      
      const validProjects = projectResults.filter(project => project !== null);
      const summary = calculateSummary(validProjects);
      
      setDashboardData({
        summary,
        projects: validProjects
      });
    } catch (err) {
      console.error("Error fetching all projects data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initialize dashboard with project IDs
  const initializeDashboard = (projectIdList = []) => {
    if (projectIdList.length > 0) {
      setProjectIds(projectIdList);
      fetchAllProjectsData(projectIdList);
    } else {
      fetchDashboardData();
    }
  };

  // Reset filters when project selection changes
  useEffect(() => {
    if (selectedProject !== "All selected") {
      setSearchTerm("");
      setStatusFilter("all");
    }
  }, [selectedProject]);

  // Fetch data when filters change
  useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all" || dateRange !== "") {
      fetchDashboardData(true); // search loader
    } else {
      fetchDashboardData(false); // normal loader
    }
  }, [selectedProject, dateRange, searchTerm, statusFilter]);

  const value = {
    dashboardData,
    loading,
    searchLoading,
    error,
    fetchDashboardData,
    fetchProjectData,
    fetchAllProjectsData,
    initializeDashboard,
    selectedProject,
    setSelectedProject,
    dateRange,
    setDateRange,
    projectIds,
    setProjectIds,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    calculateSummary,
    transformApiDataToProject,
  };

  return (
    <UserDashboardContext.Provider value={value}>
      {children}
    </UserDashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  return useContext(UserDashboardContext);
};

export default DashboardContext;