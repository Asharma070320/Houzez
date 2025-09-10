import React, { useState } from "react";
import { Calendar, Filter, Search, ChevronDown } from "lucide-react";
import useAnalytics from "../../hooks/useAnalyticsDashboard";

const AnalyticsDashboard = () => {
  const {
    tableData,
    statusCounts,
    filters,
    loading,
    handleFilterChange,
    handleSearch,
    handleReset,
    refreshData,
    getCompanyOptions,
    getLocationOptions,
    getSubLocationOptions,
    getContributorOptions,
    getInspectorOptions,
    getContractorOptions,
    getTowerOptions,
    getFloorOptions,
    getProjectTypeOptions,
    getStatusOptions,
    getSeverityOptions,
    getZipcodeOptions,
    getAutoFailOptions,
    getActivityOptions,
    getCustomFieldsOptions,
  } = useAnalytics();
  return (
    <div className="min-h-screen">
      {/* Header */}
      {/* <div className="bg-white shadow-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                Advanced Search
              </span>
            </div>
          </div>
          <div className="text-lg font-medium text-gray-800">Analytics</div>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="px-2 py-2">
        <h1 className="text-2xl font-semibold mb-6">
          Dashboard (Company Level)
        </h1>
        <div className="text-sm text-gray-600 mb-6">Analytics</div>

        {/* Status Cards Row */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {statusCounts.open}
            </div>
            <div className="text-sm text-gray-600">Open</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {statusCounts.completed}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {statusCounts.overDue}
            </div>
            <div className="text-sm text-gray-600">Over Due</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {statusCounts.closed}
            </div>
            <div className="text-sm text-gray-600">Closed</div>
          </div>
        </div>

        {/* Content Area with Sidebar and Table */}
        <div className="flex gap-6">
          {/* Left Sidebar */}
          <div className="w-64 bg-white rounded-lg shadow-sm p-6">
            <div className="space-y-6">
              {/* Date Filters */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={filters.dateFrom}
                    onChange={(e) =>
                      handleFilterChange("dateFrom", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                  <Calendar className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={filters.dateTo}
                    onChange={(e) =>
                      handleFilterChange("dateTo", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                  <Calendar className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* Filters */}
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getStatusOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Severity Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Severity
                </label>
                <select
                  value={filters.severity}
                  onChange={(e) =>
                    handleFilterChange("severity", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getSeverityOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              {/* Company Filter */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <select
                  value={filters.company}
                  onChange={(e) =>
                    handleFilterChange("company", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getCompanyOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}{" "}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <select
                  value={filters.location}
                  onChange={(e) =>
                    handleFilterChange("location", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getLocationOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sub Location
                </label>
                <select
                  value={filters.subLocation}
                  onChange={(e) =>
                    handleFilterChange("subLocation", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getSubLocationOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tower
                </label>
                <select
                  value={filters.qmsSection}
                  onChange={(e) =>
                    handleFilterChange("qmsSection", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getTowerOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contributor/Inspector
                </label>
                <select
                  value={filters.contributorInspector}
                  onChange={(e) =>
                    handleFilterChange("contributorInspector", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getContributorOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Person seen
                </label>
                <select
                  value={filters.personSeen}
                  onChange={(e) =>
                    handleFilterChange("personSeen", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getContractorOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auto Fail
                </label>
                <select
                  value={filters.autoFail}
                  onChange={(e) =>
                    handleFilterChange("autoFail", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getAutoFailOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity
                </label>
                <select
                  value={filters.activity}
                  onChange={(e) =>
                    handleFilterChange("activity", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getActivityOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zipcode
                </label>
                <select
                  value={filters.customFields}
                  onChange={(e) =>
                    handleFilterChange("customFields", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                >
                  {getZipcodeOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Top Controls */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-700">Status:</span>
                    <select
                      value={filters.status}
                      onChange={(e) =>
                        handleFilterChange("status", e.target.value)
                      }
                      className="px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                    >
                      <option>All Statuses</option>
                      <option>Open</option>
                      <option>Completed</option>
                      <option>Over Due</option>
                      <option>Closed</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-700">Severity:</span>
                    <select
                      value={filters.severity}
                      onChange={(e) =>
                        handleFilterChange("severity", e.target.value)
                      }
                      className="px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                    >
                      <option>All Severities</option>
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
                  >
                    Reset
                  </button>
                  <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Project
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        #
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        QMS/Checklist
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Location
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Sub-Location
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Creator
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Assigned to
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Contractor
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Due Date
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Delayed by
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                        Link to open
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.length > 0 ? (
                      tableData.map((row, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              className="rounded border-gray-300"
                            />
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.project}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {index + 1}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            N/A
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.location}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.subLocation}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {new Date(row.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.creator}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.assignedTo}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.contractor}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.status}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.dueDate}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {row.delayedBy}
                          </td>
                          <td className="px-4 py-3 text-sm text-blue-600 hover:text-blue-800">
                            <a
                              href={row.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={14}
                          className="px-4 py-8 text-center text-gray-500"
                        >
                          {loading ? "Loading data..." : "No data available"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;

//improved
// import React, { useState } from "react";
// import { Calendar, Filter, Search, ChevronDown } from "lucide-react";
// import useAnalytics from "../../hooks/useAnalyticsDashboard";

// const AnalyticsDashboard = () => {
//   const {
//     tableData,
//     statusCounts,
//     filters,
//     loading,
//     handleFilterChange,
//     handleSearch,
//     handleReset,
//     refreshData,
//     getCompanyOptions,
//     getLocationOptions,
//     getSubLocationOptions,
//     getContributorOptions,
//     getInspectorOptions,
//     getContractorOptions,
//     getTowerOptions,
//     getFloorOptions,
//     getProjectTypeOptions,
//     getStatusOptions,
//     getSeverityOptions,
//     getZipcodeOptions,
//     getAutoFailOptions,
//     getActivityOptions,
//     getCustomFieldsOptions,
//   } = useAnalytics();

//   return (
//     <div className="min-h-screen w-full">
//       {/* Header */}
//       <div className="w-full px-2 py-2">
//         <h1 className="text-2xl font-semibold mb-2">
//           Dashboard (Company Level)
//         </h1>
//         <div className="text-sm text-gray-600 mb-4">Analytics</div>

//         {/* Status Cards Row */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//           <div className="bg-white rounded-lg shadow-sm p-4 text-center">
//             <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
//               {statusCounts.open}
//             </div>
//             <div className="text-xs md:text-sm text-gray-600">Open</div>
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-4 text-center">
//             <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
//               {statusCounts.completed}
//             </div>
//             <div className="text-xs md:text-sm text-gray-600">Completed</div>
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-4 text-center">
//             <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
//               {statusCounts.overDue}
//             </div>
//             <div className="text-xs md:text-sm text-gray-600">Over Due</div>
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-4 text-center">
//             <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
//               {statusCounts.closed}
//             </div>
//             <div className="text-xs md:text-sm text-gray-600">Closed</div>
//           </div>
//         </div>

//         {/* Content Area with Sidebar and Table */}
//         <div className="flex flex-col lg:flex-row gap-4 w-full">
//           {/* Left Sidebar - Collapsible on mobile */}
//           <div className="w-full lg:w-64 bg-white rounded-lg shadow-sm p-4">
//             <div className="space-y-4">
//               {/* Date Filters */}
//               <div className="grid grid-cols-2 gap-2">
//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     From
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       value={filters.dateFrom}
//                       onChange={(e) =>
//                         handleFilterChange("dateFrom", e.target.value)
//                       }
//                       className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md"
//                     />
//                     <Calendar className="absolute right-2 top-1.5 w-3 h-3 md:w-4 md:h-4 text-gray-400" />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     To
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       value={filters.dateTo}
//                       onChange={(e) =>
//                         handleFilterChange("dateTo", e.target.value)
//                       }
//                       className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md"
//                     />
//                     <Calendar className="absolute right-2 top-1.5 w-3 h-3 md:w-4 md:h-4 text-gray-400" />
//                   </div>
//                 </div>
//               </div>

//               {/* Filters with scroll for mobile */}
//               <div className="max-h-64 overflow-y-auto pr-2 space-y-3">
//                 {/* Status Filter */}
//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     Status
//                   </label>
//                   <select
//                     value={filters.status}
//                     onChange={(e) =>
//                       handleFilterChange("status", e.target.value)
//                     }
//                     className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md bg-white"
//                   >
//                     {getStatusOptions().map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Severity Filter */}
//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     Severity
//                   </label>
//                   <select
//                     value={filters.severity}
//                     onChange={(e) =>
//                       handleFilterChange("severity", e.target.value)
//                     }
//                     className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md bg-white"
//                   >
//                     {getSeverityOptions().map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Company Filter */}
//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     Company
//                   </label>
//                   <select
//                     value={filters.company}
//                     onChange={(e) =>
//                       handleFilterChange("company", e.target.value)
//                     }
//                     className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md bg-white"
//                   >
//                     {getCompanyOptions().map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}{" "}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     Location
//                   </label>
//                   <select
//                     value={filters.location}
//                     onChange={(e) =>
//                       handleFilterChange("location", e.target.value)
//                     }
//                     className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md bg-white"
//                   >
//                     {getLocationOptions().map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
//                     Sub Location
//                   </label>
//                   <select
//                     value={filters.subLocation}
//                     onChange={(e) =>
//                       handleFilterChange("subLocation", e.target.value)
//                     }
//                     className="w-full px-2 py-1 text-xs md:text-sm border border-gray-300 rounded-md bg-white"
//                   >
//                     {getSubLocationOptions().map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Show fewer filters by default with option to expand */}
//               </div>
//             </div>
//           </div>

//           {/* Main Content Area */}
//           <div className="flex-1 min-w-0">
//             {" "}
//             {/* min-w-0 prevents overflow */}
//             {/* Top Controls */}
//             <div className="bg-white rounded-lg shadow-sm p-3 mb-4">
//               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//                 <div className="flex flex-wrap gap-2">
//                   <div className="flex items-center gap-1">
//                     <span className="text-xs text-gray-700">Status:</span>
//                     <select
//                       value={filters.status}
//                       onChange={(e) =>
//                         handleFilterChange("status", e.target.value)
//                       }
//                       className="px-2 py-1 text-xs border border-gray-300 rounded bg-white"
//                     >
//                       <option>All Statuses</option>
//                       <option>Open</option>
//                       <option>Completed</option>
//                       <option>Over Due</option>
//                       <option>Closed</option>
//                     </select>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <span className="text-xs text-gray-700">Severity:</span>
//                     <select
//                       value={filters.severity}
//                       onChange={(e) =>
//                         handleFilterChange("severity", e.target.value)
//                       }
//                       className="px-2 py-1 text-xs border border-gray-300 rounded bg-white"
//                     >
//                       <option>All Severities</option>
//                       <option>High</option>
//                       <option>Medium</option>
//                       <option>Low</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2 self-end sm:self-auto">
//                   <button
//                     onClick={handleReset}
//                     className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600"
//                   >
//                     Reset
//                   </button>
//                   <button
//                     onClick={handleSearch}
//                     className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
//                   >
//                     Search
//                   </button>
//                 </div>
//               </div>
//             </div>
//             {/* Table with horizontal scrolling */}
//             <div className="bg-white rounded-lg shadow-sm overflow-hidden">
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-max">
//                   <thead className="bg-gray-50 border-b">
//                     <tr>
//                       <th className="px-3 py-2 text-left">
//                         <input
//                           type="checkbox"
//                           className="rounded border-gray-300"
//                         />
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Project
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         #
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         QMS/Checklist
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Location
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Sub-Location
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Date
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Creator
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Assigned to
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Status
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Due Date
//                       </th>
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {tableData.length > 0 ? (
//                       tableData.map((row, index) => (
//                         <tr key={index} className="border-b hover:bg-gray-50">
//                           <td className="px-3 py-2">
//                             <input
//                               type="checkbox"
//                               className="rounded border-gray-300"
//                             />
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.project}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {index + 1}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             N/A
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.location}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.subLocation}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {new Date(row.date).toLocaleDateString()}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.creator}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.assignedTo}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.status}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-gray-900 whitespace-nowrap">
//                             {row.dueDate}
//                           </td>
//                           <td className="px-3 py-2 text-xs text-blue-600 hover:text-blue-800 whitespace-nowrap">
//                             <a
//                               href={row.link}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="underline"
//                             >
//                               View
//                             </a>
//                           </td>
//                         </tr>
//                       ))
//                     ) : (
//                       <tr>
//                         <td
//                           colSpan={12}
//                           className="px-4 py-4 text-center text-xs text-gray-500"
//                         >
//                           {loading ? "Loading data..." : "No data available"}
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnalyticsDashboard;
