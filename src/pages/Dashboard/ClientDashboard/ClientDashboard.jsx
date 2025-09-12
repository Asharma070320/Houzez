// import React, { useRef } from "react";
// import { useDashboard } from "../../../contexts/DashboardContext";
// import { useAuth } from "../../../contexts/AuthContext";
// import ProjectCard from "./component/ProjectCard";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // for arrows

// const ClientDashboard = () => {
//   const { user } = useAuth();
//   const {
//     selectedProject,
//     setSelectedProject,
//     dateRange,
//     setDateRange,
//     dashboardData,
//   } = useDashboard();

//   const scrollRef = useRef(null);

//   const scrollLeft = () => {
//     scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
//   };

//   const scrollRight = () => {
//     scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
//   };

//   return (
//     <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
//       {/* Controls */}
//       <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
//         <div className="relative">
//           <select
//             className="appearance-none bg-white border-2 border-green-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
//             value={selectedProject}
//             onChange={(e) => setSelectedProject(e.target.value)}
//           >
//             <option value="All selected">
//               Select Project, By default- All selected
//             </option>
//             {dashboardData.projects.map((project) => (
//               <option key={project.id} value={project.name}>
//                 {project.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="flex items-center gap-2">
//           <input
//             type="date"
//             placeholder="Date Range"
//             className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//             value={dateRange}
//             onChange={(e) => setDateRange(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//         <div className="bg-blue-100 p-4 rounded-lg text-center">
//           <div className="text-3xl font-bold text-gray-900">
//             {dashboardData.summary.totalProjects}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Total Projects</div>
//         </div>
//         <div className="bg-blue-100 p-4 rounded-lg text-center">
//           <div className="text-3xl font-bold text-gray-900">
//             {dashboardData.summary.totalOpenNCRs}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Total Open NCRs</div>
//         </div>
//         <div className="bg-red-100 p-4 rounded-lg text-center">
//           <div className="text-3xl font-bold text-gray-900">
//             {dashboardData.summary.totalWIRsPending}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Total WIRs pending</div>
//           <div className="text-xs text-red-600 mt-1">Inspector Assign</div>
//         </div>
//         <div className="bg-yellow-100 p-4 rounded-lg text-center">
//           <div className="text-3xl font-bold text-gray-900">
//             {dashboardData.summary.totalOpenSOCM}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Total Open SOCM</div>
//         </div>
//         <div className="bg-white p-4 rounded-lg text-center border">
//           <div className="text-3xl font-bold text-gray-900">
//             {dashboardData.summary.totalQualityAlerts}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Total Quality Alerts</div>
//         </div>
//       </div>

//       {/* Project Cards Carousel */}
//       <div className="relative">
//         {/* Left Button */}
//         <button
//           onClick={scrollLeft}
//           className="absolute left-0 top-1/2 -translate-y-1/2  bg-red-600 shadow-md p-2 rounded-full z-10"
//         >
//           <ChevronLeft className="w-5 h-5 text-white" />
//         </button>

//         {/* Scrollable Container */}
//         <div
//           ref={scrollRef}
//           style={{scrollbarWidth:'none'}}
//           className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-10"
//         >
//           {dashboardData.projects.map((project) => (
//             <div key={project.id} className="min-w-[320px]">
//               <ProjectCard project={project} />
//             </div>
//           ))}
//         </div>

//         {/* Right Button */}
//         <button
//           onClick={scrollRight}
//           className="absolute right-0 top-1/2 -translate-y-1/2 bg-red-600 shadow-md p-2 rounded-full z-10"
//         >
//           <ChevronRight className="w-5 h-5 text-white" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ClientDashboard;


import React, { useRef } from "react";
import { useDashboardContext } from "../../../contexts/DashboardContext";
import { useAuth } from "../../../contexts/AuthContext";
import ProjectCard from "./component/ProjectCard";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react"; // added Loader2 for loading state

const ClientDashboard = () => {
  const { user } = useAuth();
  const {
    selectedProject,
    setSelectedProject,
    dateRange,
    setDateRange,
    dashboardData,
    loading,
    error,
  } = useDashboard();

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-green-600" />
          <span className="text-lg text-gray-600">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-6 rounded-lg shadow-md border border-red-200">
          <div className="text-red-600 font-semibold mb-2">Error Loading Dashboard</div>
          <div className="text-gray-600">{error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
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

        <div className="flex items-center gap-2">
          <input
            type="date"
            placeholder="Date Range"
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-blue-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalProjects}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Projects</div>
        </div>
        <div className="bg-blue-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenNCRs}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Open NCRs</div>
        </div>
        <div className="bg-red-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalWIRsPending}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total WIRs pending</div>
          <div className="text-xs text-red-600 mt-1">Inspector Assign</div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalOpenSOCM}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Open SOCM</div>
        </div>
        <div className="bg-white p-4 rounded-lg text-center border">
          <div className="text-3xl font-bold text-gray-900">
            {dashboardData.summary.totalQualityAlerts}
          </div>
          <div className="text-sm text-gray-600 mt-1">Total Quality Alerts</div>
        </div>
      </div>

      {/* Project Cards Carousel */}
      {dashboardData.projects.length > 0 ? (
        <div className="relative">
          {/* Left Button */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-red-600 shadow-md p-2 rounded-full z-10"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            style={{ scrollbarWidth: "none" }}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-10"
          >
            {dashboardData.projects.map((project) => (
              <div key={project.id} className="min-w-[320px]">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          {/* Right Button */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-red-600 shadow-md p-2 rounded-full z-10"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No projects found</div>
          <div className="text-gray-400 text-sm mt-1">
            Check your filters or try refreshing the page
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;