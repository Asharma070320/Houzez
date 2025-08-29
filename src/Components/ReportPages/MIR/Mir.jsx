// import React, { useCallback, useEffect, useState } from "react";
// import {
//   Search,
//   Eye,
//   UserPlus,
//   Calendar,
//   Package,
//   Building,
//   FileText,
//   User,
// } from "lucide-react";
// import useMir from "./useMir";
// import MaterialDetailsModal from "./components/MaterialDetailsModal";
// import InspectorAssignmentModal from "./components/InspectorAssignmentModal";
// import { useLocation, useNavigate, useParams } from "react-router";

// const Mir = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const companyId = location.state?.selectedCompany;
//   // You would normally get these from useParams() and useNavigate()
//   const { projectId } = useParams(); // Replace with actual project ID // Replace with actual navigate function
//   console.log({ companyId });

//   const {
//     // State
//     searchTerm,
//     selectedStatus,
//     selectedMaterialBy,
//     statusFilter,
//     searchLoading,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredMirs,
//     totalCount,
//     totalPages,
//     statusOptions,
//     materialByOptions,
//     inspectors,

//     // State setters
//     setSearchTerm,
//     setSelectedStatus,
//     setSelectedMaterialBy,
//     setStatusFilter,
//     setCurrentPage,
//     setItemsPerPage,

//     // Actions
//     handleViewMir,
//     handleAssignInspector,

//     // Utility functions
//     formatDate,
//     getStatusColor,
//     getMaterialByColor,
//   } = useMir(projectId, navigate, companyId);
//   const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

//   // Modal states
//   const [materialModalData, setMaterialModalData] = useState({
//     isOpen: false,
//     materials: [],
//     mirNo: "",
//   });

//   const [inspectorModalData, setInspectorModalData] = useState({
//     isOpen: false,
//     mirId: "",
//     mirNo: "",
//     currentInspectorId: "",
//   });
//   const debounce = useCallback((func, delay) => {
//     let timer;
//     return (...args) => {
//       clearTimeout(timer);
//       timer = setTimeout(() => func.apply(this, args), delay);
//     };
//   }, []);

//   // Debounced search handler
//   const debouncedSearch = useCallback(
//     debounce((value) => {
//       setSearchTerm(value);
//       setCurrentPage(1);
//     }, 500),
//     []
//   );

//   // Search change handler
//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setLocalSearchTerm(value);
//     debouncedSearch(value);
//   };

//   // Sync search terms
//   useEffect(() => {
//     setLocalSearchTerm(searchTerm);
//   }, [searchTerm]);
//   // Handle material count click
//   const handleMaterialCountClick = (materials, mirNo) => {
//     setMaterialModalData({
//       isOpen: true,
//       materials,
//       mirNo,
//     });
//   };

//   // Handle assign inspector click
//   const handleAssignClick = (mirId, mirNo, currentInspectorId) => {
//     setInspectorModalData({
//       isOpen: true,
//       mirId,
//       mirNo,
//       currentInspectorId,
//     });
//   };

//   // Handle inspector assignment
//   const handleInspectorAssignment = async (inspectorId) => {
//     return await handleAssignInspector(inspectorModalData.mirId, inspectorId);
//   };

//   // Close modals
//   const closeMaterialModal = () => {
//     setMaterialModalData({ isOpen: false, materials: [], mirNo: "" });
//   };

//   const closeInspectorModal = () => {
//     setInspectorModalData({
//       isOpen: false,
//       mirId: "",
//       mirNo: "",
//       currentInspectorId: "",
//     });
//   };

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading MIRs...</p>
//         </div>
//       </div>
//     );
//   }
//   {
//     searchLoading && <p className="text-sm text-gray-500 mt-1">Searching...</p>;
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
//                 MIR Reports ({totalCount})
//               </h1>
//             </div>

//             {/* Search Bar */}
//             <div className="relative w-full sm:w-1/2 md:w-1/3">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//               <input
//                 type="text"
//                 placeholder="Search by MIR number, supplier, or invoice..."
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
//                 value={localSearchTerm}
//                 onChange={handleSearchChange}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="px-4 sm:px-6 pt-4 pb-2">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             {/* Right side controls */}
//             <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
//               {/* Status Filter */}
//               {/* <div className="flex items-center gap-2">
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
//               </div> */}

//               {/* Material By Filter */}
//               {/* <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   Material By:
//                 </span>
//                 <select
//                   value={selectedMaterialBy}
//                   onChange={(e) => setSelectedMaterialBy(e.target.value)}
//                   className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                 >
//                   {materialByOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div> */}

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
//                     MIR Number
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Material By
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Material Count
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Supplier
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Source
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Invoice Number
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Status
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredMirs.length === 0 ? (
//                   <tr>
//                     <td colSpan="8" className="py-8 text-center text-gray-500">
//                       No MIRs found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredMirs.map((mir) => (
//                     <tr
//                       key={mir.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       {console.log({ mir })}
//                       <td className="py-4 px-4">
//                         <div className="text-gray-900 font-medium">
//                           {mir.mirNo}
//                         </div>
//                         <div className="text-sm text-gray-500">
//                           {formatDate(mir.createdAt)}
//                         </div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialByColor(
//                             mir.materialBy
//                           )}`}
//                         >
//                           {mir.materialBy}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4">
//                         <button
//                           onClick={() =>
//                             handleMaterialCountClick(mir.material, mir.mirNo)
//                           }
//                           className="text-blue-600 hover:text-blue-800 font-medium underline"
//                         >
//                           {mir.materialCount} items
//                         </button>
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {mir.supplier}
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">{mir.source}</td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {mir.invoiceNo}
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                             mir.inspectorStatus
//                           )}`}
//                         >
//                           {mir.inspectorStatus}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2">
//                           <button
//                             onClick={() => handleViewMir(mir.id, mir)}
//                             className="text-blue-500 hover:text-blue-700"
//                             title="View Details"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           <button
//                             onClick={() =>
//                               handleAssignClick(
//                                 mir.id,
//                                 mir.mirNo,
//                                 mir.inspectorId
//                               )
//                             }
//                             className="text-green-500 hover:text-green-700"
//                             title="Assign Inspector"
//                           >
//                             <UserPlus className="w-4 h-4" />
//                           </button>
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
//             {filteredMirs.length === 0 ? (
//               <div className="text-center py-8 text-gray-500">
//                 No MIRs found
//               </div>
//             ) : (
//               filteredMirs.map((mir) => (
//                 <div
//                   key={mir.id}
//                   className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                 >
//                   {/* Card Header */}
//                   <div className="flex items-start justify-between mb-3">
//                     <div>
//                       <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                         {mir.mirNo}
//                       </h3>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {formatDate(mir.createdAt)}
//                       </p>
//                       <div className="flex items-center gap-2 mt-2">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialByColor(
//                             mir.materialBy
//                           )}`}
//                         >
//                           {mir.materialBy}
//                         </span>
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                             mir.inspectorStatus
//                           )}`}
//                         >
//                           {mir.inspectorStatus}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => handleViewMir(mir.id, mir)}
//                         className="text-blue-500 hover:text-blue-700 p-1"
//                         title="View Details"
//                       >
//                         <Eye className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() =>
//                           handleAssignClick(mir.id, mir.mirNo, mir.inspectorId)
//                         }
//                         className="text-green-500 hover:text-green-700 p-1"
//                         title="Assign Inspector"
//                       >
//                         <UserPlus className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>

//                   {/* Card Details */}
//                   <div className="space-y-2 text-sm">
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Materials:
//                       </span>
//                       <button
//                         onClick={() =>
//                           handleMaterialCountClick(mir.material, mir.mirNo)
//                         }
//                         className="text-blue-600 hover:text-blue-800 font-medium underline flex-1"
//                       >
//                         {mir.materialCount} items
//                       </button>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Supplier:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {mir.supplier}
//                       </span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Source:
//                       </span>
//                       <span className="text-gray-900 flex-1">{mir.source}</span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="font-medium text-gray-600 w-20 flex-shrink-0">
//                         Invoice:
//                       </span>
//                       <span className="text-gray-900 flex-1">
//                         {mir.invoiceNo}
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
//             {/* Simple pagination buttons */}
//             <div className="flex items-center gap-2">
//               <button
//                 onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
//                 disabled={currentPage === 1}
//                 className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Previous
//               </button>
//               <span className="text-sm text-gray-600">
//                 Page {currentPage} of {totalPages}
//               </span>
//               <button
//                 onClick={() =>
//                   setCurrentPage(Math.min(totalPages, currentPage + 1))
//                 }
//                 disabled={currentPage === totalPages}
//                 className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modals */}
//       <MaterialDetailsModal
//         isOpen={materialModalData.isOpen}
//         onClose={closeMaterialModal}
//         materials={materialModalData.materials}
//         mirNo={materialModalData.mirNo}
//       />

//       <InspectorAssignmentModal
//         isOpen={inspectorModalData.isOpen}
//         onClose={closeInspectorModal}
//         inspectors={inspectors}
//         currentInspectorId={inspectorModalData.currentInspectorId}
//         mirNo={inspectorModalData.mirNo}
//         onAssign={handleInspectorAssignment}
//       />
//     </div>
//   );
// };

// export default Mir;

import React, { useState, useCallback, useEffect } from "react";
import {
  Search,
  Eye,
  UserPlus,
  Calendar,
  Package,
  Building,
  FileText,
  User,
} from "lucide-react";
import useMir from "./useMir";
import MaterialDetailsModal from "./components/MaterialDetailsModal";
import InspectorAssignmentModal from "./components/InspectorAssignmentModal";
import Pagination from "../../Pagination";
import { useLocation, useNavigate, useParams } from "react-router";

const Mir = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const companyId = location.state?.selectedCompany;
  const { projectId } = useParams();

  const {
    // State
    searchTerm,
    selectedStatus,
    selectedMaterialBy,
    statusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredMirs,
    totalCount,
    totalPages,
    statusOptions,
    materialByOptions,
    inspectors,

    // State setters
    setSearchTerm,
    setSelectedStatus,
    setSelectedMaterialBy,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewMir,
    handleAssignInspector,

    // Utility functions
    formatDate,
    getStatusColor,
    getMaterialByColor,
  } = useMir(projectId, navigate, companyId);

  // Local search term for debouncing - same as MAR implementation
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Modal states
  const [materialModalData, setMaterialModalData] = useState({
    isOpen: false,
    materials: [],
    mirNo: "",
  });

  const [inspectorModalData, setInspectorModalData] = useState({
    isOpen: false,
    mirId: "",
    mirNo: "",
    currentInspectorId: "",
  });

  // Debounce function - same as MAR implementation
  const debounce = useCallback((func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }, []);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Search change handler
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync search terms
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Handle material count click
  const handleMaterialCountClick = (materials, mirNo) => {
    setMaterialModalData({
      isOpen: true,
      materials,
      mirNo,
    });
  };

  // Handle assign inspector click
  const handleAssignClick = (mirId, mirNo, currentInspectorId) => {
    setInspectorModalData({
      isOpen: true,
      mirId,
      mirNo,
      currentInspectorId,
    });
  };

  // Handle inspector assignment
  const handleInspectorAssignment = async (inspectorId) => {
    return await handleAssignInspector(inspectorModalData.mirId, inspectorId);
  };

  // Close modals
  const closeMaterialModal = () => {
    setMaterialModalData({ isOpen: false, materials: [], mirNo: "" });
  };

  const closeInspectorModal = () => {
    setInspectorModalData({
      isOpen: false,
      mirId: "",
      mirNo: "",
      currentInspectorId: "",
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading MIRs...</p>
        </div>
      </div>
    );
  }

  // Display search loading indicator like in MAR
  {
    searchLoading && <p className="text-sm text-gray-500 mt-1">Searching...</p>;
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
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                MIR Reports ({totalCount})
              </h1>
            </div>

            {/* Search Bar - Updated with debounced functionality */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by MIR number, supplier, or invoice..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {/* {searchLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                </div>
              )} */}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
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
                    MIR Number
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Material By
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Material Count
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Supplier
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Source
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Invoice Number
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMirs.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No MIRs found
                    </td>
                  </tr>
                ) : (
                  filteredMirs.map((mir) => (
                    <tr
                      key={mir.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="text-gray-900 font-medium">
                          {mir.mirNo}
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatDate(mir.createdAt)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialByColor(
                            mir.materialBy
                          )}`}
                        >
                          {mir.materialBy}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() =>
                            handleMaterialCountClick(mir.material, mir.mirNo)
                          }
                          className="text-blue-600 hover:text-blue-800 font-medium underline"
                        >
                          {mir.materialCount} items
                        </button>
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {mir.supplier}
                      </td>
                      <td className="py-4 px-4 text-gray-900">{mir.source}</td>
                      <td className="py-4 px-4 text-gray-900">
                        {mir.invoiceNo}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            mir.inspectorStatus
                          )}`}
                        >
                          {mir.inspectorStatus}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewMir(mir.id, mir)}
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleAssignClick(
                                mir.id,
                                mir.mirNo,
                                mir.inspectorId
                              )
                            }
                            className="text-green-500 hover:text-green-700"
                            title="Assign Inspector"
                          >
                            <UserPlus className="w-4 h-4" />
                          </button>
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
            {filteredMirs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No MIRs found
              </div>
            ) : (
              filteredMirs.map((mir) => (
                <div
                  key={mir.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {mir.mirNo}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(mir.createdAt)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialByColor(
                            mir.materialBy
                          )}`}
                        >
                          {mir.materialBy}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            mir.inspectorStatus
                          )}`}
                        >
                          {mir.inspectorStatus}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleViewMir(mir.id, mir)}
                        className="text-blue-500 hover:text-blue-700 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleAssignClick(mir.id, mir.mirNo, mir.inspectorId)
                        }
                        className="text-green-500 hover:text-green-700 p-1"
                        title="Assign Inspector"
                      >
                        <UserPlus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Materials:
                      </span>
                      <button
                        onClick={() =>
                          handleMaterialCountClick(mir.material, mir.mirNo)
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium underline flex-1"
                      >
                        {mir.materialCount} items
                      </button>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Supplier:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mir.supplier}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Source:
                      </span>
                      <span className="text-gray-900 flex-1">{mir.source}</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-20 flex-shrink-0">
                        Invoice:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mir.invoiceNo}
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
            {/* Pagination using the same component as MAR */}
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <MaterialDetailsModal
        isOpen={materialModalData.isOpen}
        onClose={closeMaterialModal}
        materials={materialModalData.materials}
        mirNo={materialModalData.mirNo}
      />

      <InspectorAssignmentModal
        isOpen={inspectorModalData.isOpen}
        onClose={closeInspectorModal}
        inspectors={inspectors}
        currentInspectorId={inspectorModalData.currentInspectorId}
        mirNo={inspectorModalData.mirNo}
        onAssign={handleInspectorAssignment}
      />
    </div>
  );
};

export default Mir;
