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
