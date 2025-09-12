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
  console.log({ project });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-green-100 text-green-800 border-green-300";
      case "completed":
        return "bg-gray-100 text-gray-800 border-gray-300";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
    }
  };

  const StatusSection = ({ title, statusCounts, type }) => {
    const getStatusKeys = () => {
      switch (type) {
        case "wir":
        case "mir":
          return ["pending", "approved", "rejected", "hold"];
        case "mar":
          return ["Pending", "Under Review", "Approved", "Rejected", "On Hold"];
        default: // socm, ncr
          return ["Pending", "Submitted", "Reassigned", "Completed"];
      }
    };

    const getStatusColor = (status, count) => {
      if (count === 0) return "text-gray-300";
      switch (status.toLowerCase()) {
        case "pending":
          return "text-orange-500";
        case "submitted":
          return "text-blue-500";
        case "approved":
        case "completed":
          return "text-green-500";
        case "rejected":
          return "text-red-500";
        case "hold":
        case "on hold":
          return "text-yellow-500";
        case "reassigned":
          return "text-purple-500";
        case "under review":
          return "text-indigo-500";
        default:
          return "text-gray-500";
      }
    };

    const statusKeys = getStatusKeys();
    const total = Object.values(statusCounts).reduce(
      (sum, count) => sum + count,
      0
    );

    return (
      <div className="bg-gray-50 rounded-lg border p-3">
        {/* Header with total */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-gray-800">{title}</span>
          <span className="text-lg font-bold text-gray-900">{total}</span>
        </div>

        {/* Status breakdown in 2x2 grid for compactness */}
        <div className="grid grid-cols-2 gap-1 text-xs">
          {statusKeys.map((status) => {
            const count = statusCounts[status] || 0;
            return (
              <div key={status} className="flex justify-between items-center">
                <span className="text-gray-600 capitalize truncate">
                  {status
                    .replace(/([A-Z])/g, " $1")
                    .trim()
                    .substring(0, 8)}
                </span>
                <span
                  className={`font-semibold ${getStatusColor(status, count)}`}
                >
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-green-400 p-4 shadow-lg max-w-sm mx-auto">
      {/* Header */}
      <div className="text-center mb-4">
        <h3 className="text-base font-bold text-gray-900 mb-1">
          {project.name}
        </h3>
        <p className="text-xs text-gray-600 mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
          {project.location}
        </p>
        {project.inspector && (
          <p className="text-xs text-gray-600 mb-2">{project.inspector}</p>
        )}

        {/* Status Badge */}
        {/* <div className="flex justify-center">
          <div
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
              project.status || "open"
            )}`}
          >
            <span>{project.status || "Open"}</span>
            <svg
              className="w-3 h-3 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div> */}
      </div>

      {/* Document Status Grid - 2 columns for compactness */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* NCR */}
        {project.ncr && (
          <StatusSection title="NCR" statusCounts={project.ncr} type="ncr" />
        )}

        {/* WIR */}
        {project.wir && (
          <StatusSection title="WIR" statusCounts={project.wir} type="wir" />
        )}

        {/* SOCM */}
        {project.socm && (
          <StatusSection title="SOCM" statusCounts={project.socm} type="socm" />
        )}

        {/* MIR */}
        {project.mir && (
          <StatusSection title="MIR" statusCounts={project.mir} type="mir" />
        )}

        {/* MAR */}
        {project.mar && (
          <StatusSection title="MAR" statusCounts={project.mar} type="mar" />
        )}
      </div>

      {/* Bottom Metrics */}
      <div className="border-t border-gray-200 pt-3">
        <div className="flex">
          {/* Trainings */}

          <div className="bg-blue-50 rounded-lg p-2 w-xl text-center border border-blue-200">
            <div className="text-xs font-semibold text-blue-700 mb-1">
              Trainings
            </div>
            <div className="text-sm font-bold text-blue-900 p-2">
              {project.trainings || 0}
            </div>
            {/* <div className="text-xs text-blue-600">
                {project.trainings.hours || 0}h
              </div> */}
          </div>

          {/* Quality Alerts */}
          {/* <div className="bg-red-50 rounded-lg p-2 text-center border border-red-200">
            <div className="text-xs font-semibold text-red-700 mb-1">
              Quality Alerts
            </div>
            <div className="text-sm font-bold text-red-900">
              {project.qualityAlerts || 0}
            </div>
            <div className="text-xs text-red-600">Total</div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;