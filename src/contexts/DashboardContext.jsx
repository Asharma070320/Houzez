import React, { createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [selectedProject, setSelectedProject] = useState("All selected");
  const [dateRange, setDateRange] = useState("");

  // Static data - you can replace this with API calls later
  const [dashboardData] = useState({
    summary: {
      totalProjects: 45,
      totalOpenNCRs: 150,
      totalWIRsPending: 60,
      totalOpenSOCM: 820,
      totalQualityAlerts: 175,
    },
    projects: [
      // {
      //   id: 1,
      //   name: "Godrej Frontier",
      //   location: "Mumbai",
      //   status: "Open",
      //   ncr: { open: 10, closed: 0 },
      //   wir: { open: 8, closed: 0 },
      //   mar: { open: 6, closed: 0 },
      //   socm: { open: 8, closed: 0 },
      //   trainings: { sessions: 5, hours: 20 },
      //   qualityAlerts: 12,
      // },
      {
        id: 2,
        name: "Paradise Heights",
        location: "Chennai",
        inspector: "Priya Mehta",
        status: "Completed",
        ncr: { completed: 8, open: 0 },
        wir: { completed: 4, open: 0 },
        mar: { completed: 5, open: 0 },
        socm: { open: 8, closed: 0 },
        trainings: { sessions: 6, hours: 15 },
        qualityAlerts: 8,
      },
      {
        id: 3,
        name: "Sunset Villas",
        location: "Bangalore",
        inspector: "Rajesh Verma",
        status: "Completed",
        ncr: { open: 12, closed: 0 },
        wir: { open: 8, closed: 0 },
        mar: { open: 5, closed: 0 },
        socm: { open: 8, closed: 0 },
        trainings: { sessions: 4, hours: 25 },
        qualityAlerts: 20,
      },
      {
        id: 4,
        name: "Paradise Heights",
        location: "Chennai",
        inspector: "Priya Mehta",
        status: "Completed",
        ncr: { completed: 8, open: 0 },
        wir: { completed: 4, open: 0 },
        mar: { completed: 5, open: 0 },
        socm: { open: 8, closed: 0 },
        trainings: { sessions: 6, hours: 15 },
        qualityAlerts: 8,
      },
      {
        id: 5,
        name: "Sunset Villas",
        location: "Bangalore",
        inspector: "Rajesh Verma",
        status: "Completed",
        ncr: { open: 12, closed: 0 },
        wir: { open: 8, closed: 0 },
        mar: { open: 5, closed: 0 },
        socm: { open: 8, closed: 0 },
        trainings: { sessions: 4, hours: 25 },
        qualityAlerts: 20,
      },
    ],
  });

  const value = {
    selectedProject,
    setSelectedProject,
    dateRange,
    setDateRange,
    dashboardData,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
