// import React from "react";
// import {
//   Search,
//   Eye,
//   Edit,
//   Calendar,
//   MapPin,
//   User,
//   AlertTriangle,
//   FileText,
// } from "lucide-react";
// import useNcr from "./useNcr";
// import Pagination from "../../Pagination";

// const Ncr = () => {
//   const {
//     // State
//     activeTab,
//     searchTerm,
//     selectedStatus,
//     selectedSeverity,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredNcrs,
//     totalCount,
//     totalPages,
//     allCount,
//     ncrCount,
//     nonNcrCount,
//     statusOptions,
//     severityOptions,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setSelectedStatus,
//     setSelectedSeverity,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewNcr,
//     handleEditNcr,

//     // Utility functions
//     formatDate,
//     getSeverityColor,
//     getStatusColor,
//   } = useNcr();
//   console.log({ filteredNcrs });

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading NCRs...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-red-500">Error: {error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
//       <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="p-4 sm:p-6 border-b border-gray-200">
//           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//             <div className="flex items-center justify-between w-full sm:w-auto">
//               <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
//                 NCR Reports ({totalCount})
//               </h1>
//             </div>

//             {/* Search Bar */}
//             <div className="relative w-full sm:w-1/2 md:w-1/3">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//               <input
//                 type="text"
//                 placeholder="Search by NCR number, element, or defect..."
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Filters and Tabs */}
//         <div className="px-4 sm:px-6 pt-4 pb-2">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             {/* Right side controls */}
//             <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//               {/* Status Filter */}
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   Status:
//                 </span>
//                 <select
//                   value={selectedStatus}
//                   onChange={(e) => setSelectedStatus(e.target.value)}
//                   className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                 >
//                   {statusOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Severity Filter */}
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   Severity:
//                 </span>
//                 <select
//                   value={selectedSeverity}
//                   onChange={(e) => setSelectedSeverity(e.target.value)}
//                   className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                 >
//                   {severityOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Items per page selector */}
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600">Show:</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={(e) => setItemsPerPage(Number(e.target.value))}
//                   className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                 >
//                   <option value={5}>5</option>
//                   <option value={10}>10</option>
//                   <option value={25}>25</option>
//                   <option value={50}>50</option>
//                 </select>
//                 <span className="text-sm text-gray-600">per page</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Desktop Table View */}
//         <div className="hidden lg:block p-6">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-200">
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     NCR Number
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Element Name
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Defect
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Location
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Contractor
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Severity
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Status
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Target Date
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredNcrs.length === 0 ? (
//                   <tr>
//                     <td colSpan="9" className="py-8 text-center text-gray-500">
//                       No NCRs found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredNcrs.map((ncr) => (
//                     <tr
//                       key={ncr.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       <td className="py-4 px-4">
//                         <div className="flex items-center">
//                           <div>
//                             <div className="text-gray-900 font-medium">
//                               {ncr.ncrNumber}
//                             </div>
//                             {ncr.isNcr && (
//                               <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
//                                 NCR
//                               </span>
//                             )}
//                           </div>
//                         </div>
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {ncr.elementName}
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="text-gray-900">{ncr.defectName}</div>
//                         <div className="text-sm text-gray-500">
//                           {ncr.categoryName}
//                         </div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="text-gray-900">{ncr.locationName}</div>
//                         <div className="text-sm text-gray-500">
//                           {ncr.subLocationName}
//                         </div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="text-gray-900">
//                           {ncr.contractorName}
//                         </div>
//                         <div className="text-sm text-gray-500">
//                           {ncr.subContractorName}
//                         </div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
//                             ncr.severity
//                           )}`}
//                         >
//                           {ncr.severity}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                             ncr.socmStatus
//                           )}`}
//                         >
//                           {ncr.socmStatus}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {formatDate(ncr.targetDate)}
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2">
//                           <button
//                             onClick={() => handleViewNcr(ncr.id)}
//                             className="text-blue-500 hover:text-blue-700"
//                             title="View Details"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           {/* <button
//                             onClick={() => handleEditNcr(ncr.id)}
//                             className="text-orange-500 hover:text-orange-700"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button> */}
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Mobile/Tablet Card View */}
//         <div className="lg:hidden p-4 sm:p-6">
//           <div className="space-y-4">
//             {filteredNcrs.length === 0 ? (
//               <div className="text-center py-8 text-gray-500">
//                 No NCRs found
//               </div>
//             ) : (
//               filteredNcrs.map((ncr) => (
//                 <div
//                   key={ncr.id}
//                   className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                 >
//                   {/* Card Header */}
//                   <div className="flex items-start justify-between mb-3">
//                     <div>
//                       <div className="flex items-center gap-2">
//                         <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                           {ncr.socmNumber}
//                         </h3>
//                         {ncr.isNcr && (
//                           <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
//                             NCR
//                           </span>
//                         )}
//                       </div>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {ncr.elementName}
//                       </p>
//                       <div className="flex items-center gap-2 mt-1">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
//                             ncr.severity
//                           )}`}
//                         >
//                           {ncr.severity}
//                         </span>
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                             ncr.socmStatus
//                           )}`}
//                         >
//                           {ncr.socmStatus}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => handleViewNcr(ncr.id)}
//                         className="text-blue-500 hover:text-blue-700 p-1"
//                         title="View Details"
//                       >
//                         <Eye className="w-4 h-4" />
//                       </button>
//                       {/* <button
//                         onClick={() => handleEditNcr(ncr.id)}
//                         className="text-orange-500 hover:text-orange-700 p-1"
//                         title="Edit"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button> */}
//                     </div>
//                   </div>

//                   {/* Card Details */}
//                   <div className="space-y-2 text-sm">
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Defect:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {ncr.defectName}
//                       </span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Location:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {ncr.locationName} - {ncr.subLocationName}
//                       </span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Contractor:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {ncr.contractorName}
//                       </span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Target:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {formatDate(ncr.targetDate)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Pagination */}
//         <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
//           <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//             {/* Results info */}
//             <div className="text-sm text-gray-600">
//               Showing{" "}
//               {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
//               {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
//               results
//             </div>
//             <Pagination
//               pageNo={currentPage}
//               setPageNo={setCurrentPage}
//               totalPages={totalPages}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Ncr;

import React from "react";
import {
  Search,
  Eye,
  Edit,
  Calendar,
  MapPin,
  User,
  AlertTriangle,
  FileText,
  ArrowLeft,
} from "lucide-react";
import useNcr from "./useNcr";
import Pagination from "../../Pagination";
import { useNavigate } from "react-router";

const Ncr = () => {
  const {
    // State
    statusFilter,
    searchLoading,
    setStatusFilter,
    activeTab,
    searchTerm,
    selectedStatus,
    selectedSeverity,
    loading,
    error,
    currentPage,
    itemsPerPage,
    localSearchTerm,

    // Computed values
    filteredNcrs,
    totalCount,
    totalPages,
    allCount,
    ncrCount,
    nonNcrCount,
    statusOptions,
    severityOptions,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedStatus,
    setSelectedSeverity,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewNcr,
    handleEditNcr,
    handleSearchChange,

    // Utility functions
    formatDate,
    getSeverityColor,
    getStatusColor,
  } = useNcr();

  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading NCRs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full sm:w-auto">

               <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/qms')}
                  className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                 <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                NCR Reports ({totalCount})
              </h1>
              </div>

             

            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by NCR number, element, or defect..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {searchLoading && (
                <p className="text-sm text-gray-500 mt-1">Searching...</p>
              )}
            </div>
          </div>
        </div>

        {/* Filters and Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
              {/* Status Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Status:
                </span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* Severity Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Severity:
                </span>
                <select
                  value={selectedSeverity}
                  onChange={(e) => setSelectedSeverity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {severityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* Items per page selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span className="text-sm text-gray-600">per page</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    NCR Number
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Element Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Defect
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Contractor
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Severity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Target Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredNcrs.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="py-8 text-center text-gray-500">
                      No NCRs found
                    </td>
                  </tr>
                ) : (
                  filteredNcrs.map((ncr) => (
                    <tr
                      key={ncr.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div>
                            <div className="text-gray-900 font-medium">
                              {ncr.ncrNumber}
                            </div>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              NCR
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {ncr.elementName}
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{ncr.defectName}</div>
                        <div className="text-sm text-gray-500">
                          {ncr.categoryName}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{ncr.locationName}</div>
                        <div className="text-sm text-gray-500">
                          {ncr.subLocationName}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">
                          {ncr.contractorName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {ncr.subContractorName}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                            ncr.severity
                          )}`}
                        >
                          {ncr.severity}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            ncr.socmStatus
                          )}`}
                        >
                          {ncr.socmStatus}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {formatDate(ncr.targetDate)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewNcr(ncr.id)}
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {/* <button
                            onClick={() => handleEditNcr(ncr.id)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button> */}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden p-4 sm:p-6">
          <div className="space-y-4">
            {filteredNcrs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No NCRs found
              </div>
            ) : (
              filteredNcrs.map((ncr) => (
                <div
                  key={ncr.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {ncr.ncrNumber}
                        </h3>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          NCR
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {ncr.elementName}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                            ncr.severity
                          )}`}
                        >
                          {ncr.severity}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            ncr.socmStatus
                          )}`}
                        >
                          {ncr.socmStatus}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleViewNcr(ncr.id)}
                        className="text-blue-500 hover:text-blue-700 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {/* <button
                        onClick={() => handleEditNcr(ncr.id)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button> */}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Defect:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {ncr.defectName}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Location:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {ncr.locationName} - {ncr.subLocationName}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Contractor:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {ncr.contractorName}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Target:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {formatDate(ncr.targetDate)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Results info */}
            <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              results
            </div>
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ncr;
