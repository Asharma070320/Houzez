import React, { useRef } from "react";
import { useDashboard } from "../../../contexts/DashboardContext";
import { useAuth } from "../../../contexts/AuthContext";
import ProjectCard from "./component/ProjectCard";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
 
const ClientDashboard = () => {
  const { user } = useAuth();
  const {
    selectedProject,
    setSelectedProject,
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
  } = useDashboard();
 
  console.log({ dashboardData });
 
  const scrollRef = useRef(null);
 
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };
 
  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };
 
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 gap-4">
        <div className="flex items-center gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-green-500" />
          <span className="text-lg text-gray-600">Loading dashboard...</span>
        </div>
 
        {/* Show date controls even during loading */}
        {/* <div className="flex items-center gap-2">
          <input
            type="date"
            placeholder="Start Date"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            placeholder="End Date"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <button
            onClick={handleDateRangeChange}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Apply
          </button>
        </div> */}
      </div>
    );
  }
 
  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative">
          <select
            className="appearance-none bg-white border-2 border-green-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option value="All selected">ALL</option>
            {projects.map((project) => (
              <option key={project._id} value={project.name}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
 
        <div className="flex items-center gap-2">
          <input
            type="date"
            placeholder="Start Date"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span className="text-gray-500">to</span>
          <input
            type="date"
            placeholder="End Date"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <button
            onClick={handleDateRangeChange}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
 
      {/* Summary Cards */}
      <div className="flex flex-wrap gap-4">
        {/* <div className="bg-blue-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalProjects}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Projects</div>
        </div> */}
 
        <div className="bg-blue-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenNCRs}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total NCRs</div>
        </div>
 
        <div className="bg-red-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalWIRsPending}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total WIRs</div>
        </div>
 
        <div className="bg-yellow-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenSOCM}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total SOCM</div>
        </div>
 
        <div className="bg-green-100 p-4 rounded-lg text-center border flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalMars}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total MARs</div>
        </div>
 
        <div className="bg-yellow-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalMirs}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total MIRs</div>
        </div>
 
        <div className="bg-yellow-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalTrainings || 0}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Trainings</div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg text-center flex-1 min-w-[150px]">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData?.qualityCount || 0}
          </div>
          <div className="text-sm text-gray-600 mt-1">Quality</div>
        </div>
      </div>
 
      {/* Project Cards Section */}
      {selectedProject === "All selected" ? (
        // Show carousel when all projects are selected
        <div className="relative">
          {/* Left Button */}
          {dashboardData.projects.length > 1 && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-red-600 shadow-md p-2 rounded-full z-10 hover:bg-red-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
          )}
 
          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            style={{ scrollbarWidth: "none" }}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-10"
          >
            {dashboardData.projects.map((project) => (
              <div key={project.id} className="min-w-[380px] flex-shrink-0">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
 
          {/* Right Button */}
          {dashboardData.projects.length > 1 && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-red-600 shadow-md p-2 rounded-full z-10 hover:bg-red-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      ) : (
        // Show single project card when a specific project is selected
        selectedProjectData && (
          <div className="flex justify-center">
            <div className="w-full max-w-lg">
              <ProjectCard project={selectedProjectData} />
            </div>
          </div>
        )
      )}
 
      {/* Empty state */}
      {selectedProject === "All selected" &&
        dashboardData.projects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">No projects found</div>
            <div className="text-gray-400 text-sm mt-2">
              Projects will appear here once they are added to your company
            </div>
          </div>
        )}
    </div>
  );
};
 
export default ClientDashboard;