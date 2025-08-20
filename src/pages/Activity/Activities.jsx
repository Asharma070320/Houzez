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
// } from "lucide-react";
// import useActivities from "../../hooks/useActivities";
// import Pagination from "../../Components/Pagination";

// const Activities = () => {
//   const {
//     // State
//     activeTab,
//     searchTerm,
//     isModalOpen,
//     editingActivity,
//     modalData,
//     selectedCategory,
//     selectedSubCategory,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,

//     // Computed values
//     filteredActivities,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,
//     categories,
//     subCategories,

//     // State setters
//     setActiveTab,
//     setSearchTerm,
//     setSelectedCategory,
//     setSelectedSubCategory,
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
//     handleImageUpload,
//   } = useActivities();
//   console.log("fitered activities", filteredActivities);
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

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading activities...</p>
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
//             {/* Title and User Info - Mobile Layout */}
//             <div className="flex items-center justify-between w-full sm:w-auto">
//               <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
//                 Manage Activities ({totalCount})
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

//             {/* Desktop User Info and Add Button */}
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

//             {/* Filter Controls */}
//             <div className="flex flex-col gap-4">
//               {/* Top row: Category and SubCategory filters */}
//               <div className="flex flex-col sm:flex-row gap-4">
//                 {/* Category Filter */}
//                 <div className="flex items-center gap-2 min-w-0">
//                   <span className="text-sm text-gray-600 whitespace-nowrap">
//                     Category:
//                   </span>
//                   <select
//                     value={selectedCategory}
//                     onChange={(e) => setSelectedCategory(e.target.value)}
//                     className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-0"
//                   >
//                     <option value="">All Categories</option>
//                     {categories.map((category) => (
//                       <option key={category.id} value={category.id}>
//                         {category.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* SubCategory Filter */}
//                 <div className="flex items-center gap-2 min-w-0">
//                   <span className="text-sm text-gray-600 whitespace-nowrap">
//                     SubCategory:
//                   </span>
//                   <select
//                     value={selectedSubCategory}
//                     onChange={(e) => setSelectedSubCategory(e.target.value)}
//                     className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-0"
//                     disabled={!selectedCategory}
//                   >
//                     <option value="">All SubCategories</option>
//                     {subCategories.map((subCategory) => (
//                       <option key={subCategory.id} value={subCategory.id}>
//                         {subCategory.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               {/* Bottom row: Items per page selector */}
//               <div className="flex items-center justify-end gap-2">
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   Show:
//                 </span>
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
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   per page
//                 </span>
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
//                     Image
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Activity Name
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Category
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     SubCategory
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Color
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
//                 {filteredActivities.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="py-8 text-center text-gray-500">
//                       No activities found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredActivities.map((activity) => (
//                     <tr
//                       key={activity.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       <td className="py-4 px-4">
//                         <img
//                           src={activity.image}
//                           alt={activity.activityName}
//                           className="w-10 h-10 rounded-full object-cover"
//                         />
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {activity.activityName}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {activity.categoryName}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {activity.subcategoryName || "N/A"}
//                       </td>
//                       <td className="py-4 px-4">
//                         <div
//                           className="w-6 h-6 rounded-full"
//                           style={{ backgroundColor: activity.color }}
//                         ></div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             activity.isActive
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {activity.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2">
//                           <button
//                             onClick={() => openEditModal(activity)}
//                             className="text-orange-500 hover:text-orange-700"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             onClick={() => handleDelete(activity.id)}
//                             className="text-red-500 hover:text-red-700"
//                             title="Delete"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                           {/* <button
//                             onClick={() => toggleActive(activity.id)}
//                             className={`${
//                               activity.isActive
//                                 ? "text-green-500 hover:text-green-700"
//                                 : "text-gray-500 hover:text-gray-700"
//                             }`}
//                             title={
//                               activity.isActive ? "Deactivate" : "Activate"
//                             }
//                           >
//                             {activity.isActive ? (
//                               <Eye className="w-4 h-4" />
//                             ) : (
//                               <EyeOff className="w-4 h-4" />
//                             )}
//                           </button> */}
//                           <div className="flex items-center justify-between">
//                             <button
//                               type="button"
//                               onClick={() => toggleActive(activity.id)}
//                               className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                                 activity.isActive
//                                   ? "bg-green-500"
//                                   : "bg-gray-300"
//                               }`}
//                             >
//                               <span
//                                 className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                                   activity.isActive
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
//             {filteredActivities.length === 0 ? (
//               <div className="text-center py-8 text-gray-500">
//                 No activities found
//               </div>
//             ) : (
//               filteredActivities.map((activity) => (
//                 <div
//                   key={activity.id}
//                   className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                 >
//                   {/* Card Header */}
//                   <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <img
//                         src={activity.image}
//                         alt={activity.activityName}
//                         className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
//                       />
//                       <div>
//                         <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                           {activity.activityName}
//                         </h3>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {activity.categoryName}
//                           {activity.subcategoryName !== "N/A" &&
//                             ` • ${activity.subcategoryName}`}
//                         </p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <div
//                             className="w-4 h-4 rounded-full"
//                             style={{ backgroundColor: activity.color }}
//                           ></div>
//                           <span
//                             className={`px-2 py-1 rounded-full text-xs font-medium ${
//                               activity.isActive
//                                 ? "bg-green-100 text-green-800"
//                                 : "bg-red-100 text-red-800"
//                             }`}
//                           >
//                             {activity.isActive ? "Active" : "Inactive"}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => openEditModal(activity)}
//                         className="text-orange-500 hover:text-orange-700 p-1"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(activity.id)}
//                         className="text-red-500 hover:text-red-700 p-1"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() => toggleActive(activity.id)}
//                         className={`p-1 ${
//                           activity.isActive
//                             ? "text-green-500 hover:text-green-700"
//                             : "text-gray-500 hover:text-gray-700"
//                         }`}
//                       >
//                         {activity.isActive ? (
//                           <Eye className="w-4 h-4" />
//                         ) : (
//                           <EyeOff className="w-4 h-4" />
//                         )}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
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
//         {console.log(currentPage, "currentttttt")}
//         {/* Pagination */}
//       </div>

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
//             {/* Header */}
//             <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//               <h2 className="text-lg sm:text-xl font-medium text-red-400">
//                 {editingActivity ? "Edit Activity" : "Add New Activity"}
//               </h2>
//               <button
//                 onClick={closeModal}
//                 className="text-gray-400 hover:text-gray-600 text-xl leading-none"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Content */}
//             <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
//               {/* Upload Image */}
//               <div className="flex justify-center mb-6">
//                 <label htmlFor="image-upload" className="cursor-pointer">
//                   <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
//                     {modalData.image &&
//                     modalData.image !== "/api/placeholder/40/40" ? (
//                       <img
//                         src={modalData.image}
//                         alt="Activity preview"
//                         className="w-full h-full object-cover rounded-full"
//                       />
//                     ) : (
//                       <div className="text-center">
//                         <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 bg-gray-300 rounded flex items-center justify-center">
//                           <svg
//                             className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600"
//                             fill="currentColor"
//                             viewBox="0 0 20 20"
//                           >
//                             <path
//                               fillRule="evenodd"
//                               d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
//                               clipRule="evenodd"
//                             />
//                           </svg>
//                         </div>
//                         <span className="text-xs text-gray-600 font-medium">
//                           Upload Image
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 </label>
//                 <input
//                   id="image-upload"
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageUpload}
//                   className="hidden"
//                 />
//               </div>

//               <div className="space-y-4">
//                 {/* Activity Name Input */}
//                 <div>
//                   <input
//                     type="text"
//                     value={modalData.activityName}
//                     onChange={(e) =>
//                       updateModalData("activityName", e.target.value)
//                     }
//                     className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                     placeholder="Activity Name"
//                   />
//                 </div>

//                 {/* Category Select */}
//                 <div>
//                   <select
//                     value={modalData.category}
//                     onChange={(e) =>
//                       updateModalData("category", e.target.value)
//                     }
//                     className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                   >
//                     <option value="">Select Category</option>
//                     {categories.map((category) => (
//                       <option key={category.id} value={category.id}>
//                         {category.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* SubCategory Select */}
//                 <div>
//                   <select
//                     value={modalData.subcategory}
//                     onChange={(e) =>
//                       updateModalData("subcategory", e.target.value)
//                     }
//                     className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                     disabled={!modalData.category}
//                   >
//                     <option value="">Select SubCategory (Optional)</option>
//                     {subCategories.map((subCategory) => (
//                       <option key={subCategory.id} value={subCategory.id}>
//                         {subCategory.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Color Input */}
//                 <div>
//                   <input
//                     type="color"
//                     value={modalData.color}
//                     onChange={(e) => updateModalData("color", e.target.value)}
//                     className="w-full h-12 bg-gray-100 border-0 rounded-md cursor-pointer"
//                   />
//                 </div>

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

//             {/* Footer with Save Button */}
//             <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
//               <button
//                 onClick={handleSave}
//                 disabled={
//                   loading ||
//                   !modalData.activityName.trim() ||
//                   !modalData.category
//                 }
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

// export default Activities;
import React from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import useActivities from "../../hooks/useActivities";
import Pagination from "../../Components/Pagination";

const Activities = () => {
  const {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingActivity,
    modalData,
    selectedCategory,
    selectedSubCategory,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredActivities,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    categories,
    subCategories,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCategory,
    setSelectedSubCategory,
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
    handleImageUpload,
  } = useActivities();
  console.log("fitered activities", filteredActivities);

  // Pagination helpers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading activities...</p>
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
            {/* Title and User Info - Mobile Layout */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Manage Activities ({totalCount})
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
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Desktop User Info and Add Button */}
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

        {/* Filters and Tabs - Updated to match Materials layout */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Tab Buttons */}
            <div className="flex">
              <button
                onClick={() => setActiveTab("Active")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
                  activeTab === "Active"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Active ({activeCount})
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Inactive ({inactiveCount})
              </button>
            </div>

            {/* Right side controls - Updated to match Materials layout */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Category:
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* SubCategory Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  SubCategory:
                </span>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  disabled={!selectedCategory}
                >
                  <option value="">All SubCategories</option>
                  {subCategories.map((subCategory) => (
                    <option key={subCategory.id} value={subCategory.id}>
                      {subCategory.name}
                    </option>
                  ))}
                </select>
              </div>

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
                    Image
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    SubCategory
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Color
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredActivities.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No activities found
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((activity) => (
                    <tr
                      key={activity.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <img
                          src={activity.image}
                          alt={activity.activityName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {activity.activityName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {activity.categoryName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {activity.subcategoryName || "N/A"}
                      </td>
                      <td className="py-4 px-4">
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: activity.color }}
                        ></div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            activity.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {activity.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(activity)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(activity.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(activity.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                activity.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  activity.isActive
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
            {filteredActivities.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No activities found
              </div>
            ) : (
              filteredActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={activity.image}
                        alt={activity.activityName}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {activity.activityName}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.categoryName}
                          {activity.subcategoryName !== "N/A" &&
                            ` • ${activity.subcategoryName}`}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: activity.color }}
                          ></div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              activity.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {activity.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(activity)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(activity.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActive(activity.id)}
                        className={`p-1 ${
                          activity.isActive
                            ? "text-green-500 hover:text-green-700"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {activity.isActive ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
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

        {console.log(currentPage, "currentttttt")}
        {/* Pagination */}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingActivity ? "Edit Activity" : "Add New Activity"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
              {/* Upload Image */}
              <div className="flex justify-center mb-6">
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors relative overflow-hidden">
                    {modalData.image &&
                    modalData.image !== "/api/placeholder/40/40" ? (
                      <img
                        src={modalData.image}
                        alt="Activity preview"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1 bg-gray-300 rounded flex items-center justify-center">
                          <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-600 font-medium">
                          Upload Image
                        </span>
                      </div>
                    )}
                  </div>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <div className="space-y-4">
                {/* Activity Name Input */}
                <div>
                  <input
                    type="text"
                    value={modalData.activityName}
                    onChange={(e) =>
                      updateModalData("activityName", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    placeholder="Activity Name"
                  />
                </div>

                {/* Category Select */}
                <div>
                  <select
                    value={modalData.category}
                    onChange={(e) =>
                      updateModalData("category", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* SubCategory Select */}
                <div>
                  <select
                    value={modalData.subcategory}
                    onChange={(e) =>
                      updateModalData("subcategory", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                    disabled={!modalData.category}
                  >
                    <option value="">Select SubCategory (Optional)</option>
                    {subCategories.map((subCategory) => (
                      <option key={subCategory.id} value={subCategory.id}>
                        {subCategory.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Color Input */}
                <div>
                  <input
                    type="color"
                    value={modalData.color}
                    onChange={(e) => updateModalData("color", e.target.value)}
                    className="w-full h-12 bg-gray-100 border-0 rounded-md cursor-pointer"
                  />
                </div>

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

            {/* Footer with Save Button */}
            <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={
                  loading ||
                  !modalData.activityName.trim() ||
                  !modalData.category
                }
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

export default Activities;
