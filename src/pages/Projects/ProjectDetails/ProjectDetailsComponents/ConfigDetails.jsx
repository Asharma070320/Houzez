// // import React from "react";
// // import {
// //   Search,
// //   Plus,
// //   Edit,
// //   Trash2,
// //   Eye,
// //   EyeOff,
// //   ChevronLeft,
// //   ChevronRight,
// //   Building2,
// // } from "lucide-react";
// // import useProjectConfigs from "../../../../hooks/useProjectConfigs"; // Adjust import path as needed

// // const ConfigDetails = ({ projectId, property, onTabChange }) => {
// //   const {
// //     // State
// //     activeTab,
// //     searchTerm,
// //     isModalOpen,
// //     editingComponent,
// //     modalData,
// //     loading,
// //     error,
// //     currentPage,
// //     itemsPerPage,
// //     fetchProjectConfigs,

// //     // Computed values
// //     filteredComponents,
// //     totalCount,
// //     totalPages,
// //     activeCount,
// //     inactiveCount,
// //     paginatedComponents,

// //     // State setters
// //     setActiveTab,
// //     setSearchTerm,
// //     setCurrentPage,
// //     setItemsPerPage,

// //     // Modal operations
// //     openAddModal,
// //     openEditModal,
// //     closeModal,

// //     // CRUD operations
// //     handleSave,
// //     handleDelete,
// //     toggleActive,

// //     // Modal data handlers
// //     updateModalData,
// //   } = useProjectConfigs(projectId);

// //   // Pagination helpers
// //   const getPageNumbers = () => {
// //     const pages = [];
// //     const maxVisible = 5;
// //     let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
// //     let endPage = Math.min(totalPages, startPage + maxVisible - 1);

// //     if (endPage - startPage < maxVisible - 1) {
// //       startPage = Math.max(1, endPage - maxVisible + 1);
// //     }

// //     for (let i = startPage; i <= endPage; i++) {
// //       pages.push(i);
// //     }
// //     return pages;
// //   };

// //   // Handle save with navigation logic
// //   const handleSaveWithNavigation = async () => {
// //     const result = await handleSave();

// //     // If floors were added during edit, navigate to layouts after a delay
// //     if (result && result.shouldNavigateToLayouts && onTabChange) {
// //       setTimeout(() => {
// //         sessionStorage.setItem("selectedComponentId", editingComponent.id);
// //         onTabChange("layout");
// //       }, 500);
// //     }
// //   };

// //   if (loading && filteredComponents.length === 0) {
// //     return (
// //       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
// //           <p className="mt-4 text-gray-600">Loading components...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
// //         <div className="text-center">
// //           <p className="text-red-500">Error: {error}</p>
// //           <button
// //             onClick={fetchProjectConfigs}
// //             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
// //           >
// //             Retry
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// import React from "react";
// import {
//   Search,
//   Plus,
//   Edit,
//   Trash2,
//   Eye,
//   EyeOff,
//   ChevronLeft,
//   ChevronRight,
//   Building2,
// } from "lucide-react";
// import useProjectConfigs from "../../../../hooks/useProjectConfigs"; // Adjust import path as needed

// const ConfigDetails = ({ projectId, property }) => {
//   const {
//     // State
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingComponent,
//     modalData,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     fetchProjectConfigs,

//     // Computed values
//     filteredComponents,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,

//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Modal data handlers
//     updateModalData,
//   } = useProjectConfigs(projectId);

//   // Pagination helpers
//   const getPageNumbers = () => {
//     const pages = [];
//     const maxVisible = 5;
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
//     let endPage = Math.min(totalPages, startPage + maxVisible - 1);

//     if (endPage - startPage < maxVisible - 1) {
//       startPage = Math.max(1, endPage - maxVisible + 1);
//     }

//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
//     return pages;
//   };

//   if (loading && filteredComponents.length === 0) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading components...</p>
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
//             onClick={fetchProjectConfigs}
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
//                 Project Components ({totalCount})
//               </h1>
//               <div className="flex items-center gap-2 sm:hidden">
//                 <button
//                   onClick={openAddModal}
//                   className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
//                 >
//                   <Plus className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Search Bar */}
//             <div className="relative w-full sm:w-1/2 md:w-1/3">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//               <input
//                 type="text"
//                 placeholder="Search by Name..."
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>

//             <div className="hidden sm:flex items-center gap-2">
//               <button
//                 onClick={openAddModal}
//                 className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
//               >
//                 <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Filters and Tabs */}
//         <div className="px-4 sm:px-6 pt-4 pb-2">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             {/* Tab Buttons */}
//             <div className="flex">
//               <button
//                 onClick={() => setActiveTab("Active")}
//                 className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
//                   activeTab === "Active"
//                     ? "bg-red-500 text-white border-red-500"
//                     : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 Active ({activeCount})
//               </button>
//               <button
//                 onClick={() => setActiveTab("Inactive")}
//                 className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
//                   activeTab === "Inactive"
//                     ? "bg-red-500 text-white border-red-500"
//                     : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 Inactive ({inactiveCount})
//               </button>
//             </div>

//             {/* Items per page selector */}
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Show:</span>
//               <select
//                 value={itemsPerPage}
//                 onChange={(e) => setItemsPerPage(Number(e.target.value))}
//                 className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
//               >
//                 <option value={5}>5</option>
//                 <option value={10}>10</option>
//                 <option value={25}>25</option>
//                 <option value={50}>50</option>
//               </select>
//               <span className="text-sm text-gray-600">per page</span>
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
//                     Location
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Given Name
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Nos of Floor
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Nos of Element
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Nos of Layout
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Status
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Action
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredComponents?.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="py-8 text-center text-gray-500">
//                       No components found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredComponents?.map((component) => (
//                     <tr
//                       key={component.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       <td className="py-4 px-4 text-gray-900">
//                         {component.structure}
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {component.towerName}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {component.floors}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {component.elements}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {component.layouts}
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             component.isActive
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {component.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2">
//                           <button
//                             onClick={() => openEditModal(component)}
//                             className="text-orange-500 hover:text-orange-700"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             onClick={() => handleDelete(component.id)}
//                             className="text-red-500 hover:text-red-700"
//                             title="Delete"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                           <div className="flex items-center justify-between">
//                             <button
//                               type="button"
//                               onClick={() => toggleActive(component.id)}
//                               className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                                 component.isActive
//                                   ? "bg-green-500"
//                                   : "bg-gray-300"
//                               }`}
//                             >
//                               <span
//                                 className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                                   component.isActive
//                                     ? "translate-x-5"
//                                     : "translate-x-1"
//                                 }`}
//                               />
//                             </button>
//                           </div>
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
//             {filteredComponents.length === 0 ? (
//               <div className="text-center py-8 text-gray-500">
//                 No components found
//               </div>
//             ) : (
//               filteredComponents.map((component) => (
//                 <div
//                   key={component.id}
//                   className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                 >
//                   <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <Building2 className="w-12 h-12 text-red-500" />
//                       <div>
//                         <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                           {component.towerName}
//                         </h3>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {component.structure}
//                         </p>
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
//                             component.isActive
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {component.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => openEditModal(component)}
//                         className="text-orange-500 hover:text-orange-700 p-1"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(component.id)}
//                         className="text-red-500 hover:text-red-700 p-1"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-3 gap-2">
//                     <div className="text-center p-2 bg-white rounded border">
//                       <div className="text-lg font-semibold text-gray-900">
//                         {component.floors}
//                       </div>
//                       <div className="text-xs text-gray-500">Floors</div>
//                     </div>
//                     <div className="text-center p-2 bg-white rounded border">
//                       <div className="text-lg font-semibold text-gray-900">
//                         {component.elements}
//                       </div>
//                       <div className="text-xs text-gray-500">Elements</div>
//                     </div>
//                     <div className="text-center p-2 bg-white rounded border">
//                       <div className="text-lg font-semibold text-gray-900">
//                         {component.layouts}
//                       </div>
//                       <div className="text-xs text-gray-500">Layouts</div>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
//             <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//               <div className="text-sm text-gray-600">
//                 Showing{" "}
//                 {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
//                 {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
//                 {totalCount} entries
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() => setCurrentPage(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <ChevronLeft className="w-4 h-4" />
//                 </button>

//                 {getPageNumbers().map((page) => (
//                   <button
//                     key={page}
//                     onClick={() => setCurrentPage(page)}
//                     className={`px-3 py-2 text-sm font-medium rounded-md ${
//                       currentPage === page
//                         ? "bg-red-500 text-white"
//                         : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 ))}

//                 <button
//                   onClick={() => setCurrentPage(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <ChevronRight className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
//             <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//               <h2 className="text-lg sm:text-xl font-medium text-red-400">
//                 {editingComponent ? "Edit Component" : "Add New Component"}
//               </h2>
//               <button
//                 onClick={closeModal}
//                 className="text-gray-400 hover:text-gray-600 text-xl leading-none"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
//               <div className="space-y-4">
//                 {/* Component Name Input */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Component Name
//                   </label>
//                   <input
//                     type="text"
//                     value={modalData.towerName}
//                     onChange={(e) =>
//                       updateModalData("towerName", e.target.value)
//                     }
//                     className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                     placeholder="Enter component name (e.g., Tower A)"
//                   />
//                 </div>

//                 {/* Show floors input only when editing */}
//                 {editingComponent && (
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       How many floors to add?
//                     </label>
//                     <input
//                       type="number"
//                       min="1"
//                       value={modalData.floors}
//                       onChange={(e) =>
//                         updateModalData("floors", parseInt(e.target.value))
//                       }
//                       className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                       placeholder="Enter number of floors"
//                     />
//                   </div>
//                 )}

//                 {/* Status Toggle */}
//                 <div className="flex items-center justify-between">
//                   <label className="text-sm font-medium text-gray-700">
//                     Status
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       updateModalData("isActive", !modalData.isActive)
//                     }
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//                       modalData.isActive ? "bg-green-500" : "bg-gray-300"
//                     }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//                         modalData.isActive ? "translate-x-6" : "translate-x-1"
//                       }`}
//                     />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
//               <button
//                 onClick={handleSave}
//                 disabled={loading || !modalData.towerName.trim()}
//                 className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {loading ? "Saving..." : "Save"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ConfigDetails;

import React from "react";
import { Search, Plus, Edit, Trash2, Building2 } from "lucide-react";
import useProjectConfigs from "../../../../hooks/useProjectConfigs";
import Pagination from "../../../../Components/Pagination"; // Import your Pagination component

const ConfigDetails = ({ projectId, property }) => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingComponent,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalPages,
    searchLoading,

    // Computed values
    filteredComponents,
    totalCount,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,

    // Context functions
    fetchProjectConfigs,
  } = useProjectConfigs(projectId);

  if (loading && filteredComponents.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading components...</p>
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
            onClick={() => fetchProjectConfigs(projectId)}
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
                Project Components ({totalCount})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  onClick={openAddModal}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by Name..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full text-sm transition-colors"
                value={searchTerm}
                onChange={setSearchTerm}
              />
              {searchLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={openAddModal}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters and Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Tab Buttons */}
            <div className="flex">
              <button
                onClick={() => setActiveTab("Active")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border-2 transition-all ${
                  activeTab === "Active"
                    ? "bg-red-500 text-white border-red-500 shadow-md"
                    : "bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t-2 border-r-2 border-b-2 transition-all ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500 shadow-md"
                    : "bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                }`}
              >
                Inactive
              </button>
            </div>

            {/* Items per page selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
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

        {/* Desktop Table View */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Given Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Nos of Floor
                  </th>
                  {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Nos of Element
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Nos of Layout
                  </th> */}
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4  font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredComponents?.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      {searchLoading ? "Searching..." : "No components found"}
                    </td>
                  </tr>
                ) : (
                  filteredComponents?.map((component) => (
                    <tr
                      key={component.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 text-gray-900">
                        {component.structure}
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {component.towerName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {component.floors}
                      </td>
                      {/* <td className="py-4 px-4 text-gray-600">
                        {component.elements}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {component.layouts}
                      </td> */}
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            component.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {component.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(component)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(component.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(component.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                component.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  component.isActive
                                    ? "translate-x-5"
                                    : "translate-x-1"
                                }`}
                              />
                            </button>
                          </div>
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
            {filteredComponents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                {searchLoading ? "Searching..." : "No components found"}
              </div>
            ) : (
              filteredComponents.map((component) => (
                <div
                  key={component.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-12 h-12 text-red-500" />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {component.towerName}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {component.structure}
                        </p>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
                            component.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {component.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(component)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(component.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-white rounded border">
                      <div className="text-lg font-semibold text-gray-900">
                        {component.floors}
                      </div>
                      <div className="text-xs text-gray-500">Floors</div>
                    </div>
                    <div className="text-center p-2 bg-white rounded border">
                      <div className="text-lg font-semibold text-gray-900">
                        {component.elements}
                      </div>
                      <div className="text-xs text-gray-500">Elements</div>
                    </div>
                    <div className="text-center p-2 bg-white rounded border">
                      <div className="text-lg font-semibold text-gray-900">
                        {component.layouts}
                      </div>
                      <div className="text-xs text-gray-500">Layouts</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Results info */}
              <div className="text-sm text-gray-600">
                Showing{" "}
                {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
                {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
                {totalCount} results
              </div>
              <Pagination
                pageNo={currentPage}
                setPageNo={setCurrentPage}
                totalPages={totalPages}
              />
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingComponent ? "Edit Component" : "Add New Component"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              <div className="space-y-4">
                {/* Component Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Component Name
                  </label>
                  <input
                    type="text"
                    value={modalData.towerName}
                    onChange={(e) =>
                      updateModalData("towerName", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    placeholder="Enter component name (e.g., Tower A)"
                  />
                </div>

                {/* Show floors input only when editing */}
                {editingComponent && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      How many floors to add?
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={modalData.floors}
                      onChange={(e) =>
                        updateModalData("floors", parseInt(e.target.value))
                      }
                      className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                      placeholder="Enter number of floors"
                    />
                  </div>
                )}

                {/* Status Toggle */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateModalData("isActive", !modalData.isActive)
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      modalData.isActive ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        modalData.isActive ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={loading || !modalData.towerName.trim()}
                className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigDetails;
