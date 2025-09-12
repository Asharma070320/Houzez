// import React from "react";

// const ProjectCard = ({ project }) => {
//   const getStatusColor = (status) => {
//     switch (status.toLowerCase()) {
//       case "open":
//         return "bg-yellow-200 text-yellow-800";
//       case "completed":
//         return "bg-green-200 text-green-800";
//       default:
//         return "bg-gray-200 text-gray-800";
//     }
//   };

//   const StatusDropdown = ({ status }) => (
//     <div className="relative">
//       <select
//         className={`px-3 py-1 rounded text-sm font-medium border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(
//           status
//         )}`}
//         defaultValue={status}
//       >
//         <option value="Open">Open</option>
//         <option value="Completed">Completed</option>
//         <option value="In Progress">In Progress</option>
//       </select>
//     </div>
//   );

//   return (
//     <div className="bg-white rounded-2xl border-2 border-green-300 p-6 shadow-sm">
//       {/* Header */}
//       <div className="flex justify-between items-start mb-6">
//         <div>
//           <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
//           <p className="text-gray-600">{project.location}</p>
//           {project.inspector && (
//             <p className="text-sm text-gray-500">{project.inspector}</p>
//           )}
//         </div>
//         <StatusDropdown status={project.status} />
//       </div>

//       {/* Metrics Grid */}
//       <div className="grid grid-cols-3 gap-4 mb-6">
//         {/* NCR Column */}
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">NCR</div>
//           <div className="text-2xl font-bold text-gray-900">
//             {project.ncr.open || project.ncr.completed || 0}
//           </div>
//           <div className="text-xs text-gray-500">
//             {project.ncr.open
//               ? "Open"
//               : project.ncr.completed
//               ? "Compl"
//               : "Open"}
//           </div>
//         </div>

//         {/* WIR Column */}
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
//           <div className="text-2xl font-bold text-gray-900">
//             {project.wir.open || project.wir.completed || 0}
//           </div>
//           <div className="text-xs text-gray-500">
//             {project.wir.open
//               ? "Open"
//               : project.wir.completed
//               ? "Compl"
//               : "Open"}
//           </div>
//         </div>

//         {/* MAR Column */}
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">MAR</div>
//           <div className="text-2xl font-bold text-gray-900">
//             {project.mar.open || project.mar.completed || 0}
//           </div>
//           <div className="text-xs text-gray-500">
//             {project.mar.open
//               ? "Open"
//               : project.mar.completed
//               ? "Compl"
//               : "Open"}
//           </div>
//         </div>
//       </div>

//       {/* SOCM Row */}
//       <div className="grid grid-cols-3 gap-4 mb-6">
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">SOCM</div>
//           <div className="text-lg font-bold text-gray-900">
//             {project.socm.open}
//           </div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
//           <div className="text-lg font-bold text-gray-900">4</div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">MAR</div>
//           <div className="text-lg font-bold text-gray-900">5</div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//       </div>

//       {/* Another Row */}
//       <div className="grid grid-cols-3 gap-4 mb-6">
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">NCR</div>
//           <div className="text-lg font-bold text-gray-900">8</div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
//           <div className="text-lg font-bold text-gray-900">4</div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//         <div className="text-center">
//           <div className="text-xs font-medium text-gray-600 mb-1">MAR</div>
//           <div className="text-lg font-bold text-gray-900">5</div>
//           <div className="text-xs text-gray-500">Open</div>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="border-t pt-4">
//         <div className="flex justify-between items-center mb-2">
//           <span className="text-sm font-medium text-gray-700">Trainings</span>
//           <span className="text-sm text-gray-600">
//             {project.trainings.sessions} sessions
//           </span>
//         </div>
//         <div className="flex justify-between items-center mb-4">
//           <span className="text-sm text-gray-600">
//             {project.trainings.sessions} sessions
//           </span>
//           <span className="text-sm text-gray-600">
//             {project.trainings.hours} hours
//           </span>
//         </div>

//         <div className="flex justify-between items-center">
//           <span className="text-sm font-medium text-gray-700">
//             Quality Alerts
//           </span>
//           <span className="text-lg font-bold text-blue-600">
//             {project.qualityAlerts}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;

import React from "react";

const ProjectCard = ({ project }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-yellow-200 text-yellow-800";
      case "completed":
        return "bg-green-200 text-green-800";
      case "in progress":
        return "bg-blue-200 text-blue-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const StatusDropdown = ({ status }) => (
    <div className="relative">
      <select
        className={`px-3 py-1 rounded text-sm font-medium border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(
          status
        )}`}
        defaultValue={status}
      >
        <option value="Open">Open</option>
        <option value="Completed">Completed</option>
        <option value="In Progress">In Progress</option>
      </select>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border-2 border-green-300 p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
          <p className="text-gray-600">{project.location}</p>
          {project.inspector && (
            <p className="text-sm text-gray-500">{project.inspector}</p>
          )}
        </div>
        <StatusDropdown status={project.status} />
      </div>

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* NCR Column */}
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">NCR</div>
          <div className="text-2xl font-bold text-gray-900">
            {project.ncr.open || project.ncr.completed || 0}
          </div>
          <div className="text-xs text-gray-500">
            {project.ncr.open ? "Open" : project.ncr.completed ? "Compl" : "Open"}
          </div>
        </div>

        {/* WIR Column */}
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
          <div className="text-2xl font-bold text-gray-900">
            {project.wir.open || project.wir.completed || 0}
          </div>
          <div className="text-xs text-gray-500">
            {project.wir.open ? "Open" : project.wir.completed ? "Compl" : "Open"}
          </div>
        </div>

        {/* MAR Column */}
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">MAR</div>
          <div className="text-2xl font-bold text-gray-900">
            {project.mar.open || project.mar.completed || 0}
          </div>
          <div className="text-xs text-gray-500">
            {project.mar.open ? "Open" : project.mar.completed ? "Compl" : "Open"}
          </div>
        </div>
      </div>

      {/* SOCM and Additional Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">SOCM</div>
          <div className="text-lg font-bold text-gray-900">
            {project.socm.open}
          </div>
          <div className="text-xs text-gray-500">Open</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">MIR</div>
          <div className="text-lg font-bold text-gray-900">
            {project.mir?.open || 0}
          </div>
          <div className="text-xs text-gray-500">Open</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
          <div className="text-lg font-bold text-gray-900">
            {project.wir.open}
          </div>
          <div className="text-xs text-gray-500">Pending</div>
        </div>
      </div>

      {/* Completed Items Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">NCR</div>
          <div className="text-lg font-bold text-green-600">
            {project.ncr.completed}
          </div>
          <div className="text-xs text-gray-500">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">WIR</div>
          <div className="text-lg font-bold text-green-600">
            {project.wir.completed}
          </div>
          <div className="text-xs text-gray-500">Approved</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-medium text-gray-600 mb-1">MAR</div>
          <div className="text-lg font-bold text-green-600">
            {project.mar.completed}
          </div>
          <div className="text-xs text-gray-500">Approved</div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Trainings</span>
          <span className="text-sm text-gray-600">
            {project.trainings.sessions} sessions
          </span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-600">Duration</span>
          <span className="text-sm text-gray-600">
            {project.trainings.hours} hours
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">
            Quality Alerts
          </span>
          <span className="text-lg font-bold text-blue-600">
            {project.qualityAlerts}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;