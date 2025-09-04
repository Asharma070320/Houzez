import React from "react";
import { useDashboard } from "../../../contexts/DashboardContext";
import { useAuth } from "../../../contexts/AuthContext";
import ProjectCard from "./component/ProjectCard";

const ClientDashboard = () => {
  const { user } = useAuth();
  const {
    selectedProject,
    setSelectedProject,
    dateRange,
    setDateRange,
    dashboardData,
  } = useDashboard();

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      {/* <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Welcome back, {user?.name || user?.email}
        </p>
      </div> */}

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center ">
        {/* Project Selector */}
        <div className="relative">
          <select
            className="appearance-none bg-white border-2 border-green-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option value="All selected">
              Select Project, By default- All selected
            </option>
            {dashboardData.projects.map((project) => (
              <option key={project.id} value={project.name}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-2 ">
          <input
            type="date"
            placeholder="Date Range"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          />
          {/* <div className="w-4 h-4 border border-gray-400 rounded"></div> */}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 ">
        {/* Total Projects */}
        <div className="bg-blue-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalProjects}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Projects</div>
        </div>

        {/* Total Open NCRs */}
        <div className="bg-blue-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenNCRs}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Open NCRs</div>
        </div>

        {/* Total WIRs Pending */}
        <div className="bg-red-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalWIRsPending}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total WIRs pending</div>
          <div className="text-xs text-red-600 mt-1">Inspector Assign</div>
        </div>

        {/* Total Open SOCM */}
        <div className="bg-yellow-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenSOCM}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Open SOCM</div>
        </div>

        {/* Total Quality Alerts */}
        <div className="bg-white p-4 rounded-lg text-center border">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalQualityAlerts}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Quality Alerts</div>
        </div>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {dashboardData.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ClientDashboard;
