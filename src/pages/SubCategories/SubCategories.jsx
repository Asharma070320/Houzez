// import React, { useState, useEffect } from "react";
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
// import useSubCategories from "../../hooks/useSubCategories";
// import Pagination from "../../Components/Pagination";
// import UploadToSpace from "../../utils/uploadToSpace";

// const SubCategories = () => {
//   const {
//     // State
//     activeTab,
//     searchSubTerm,
//     isModalOpen,
//     editingSubCategory,
//     modalData,
//     selectedCategory,
//     loading,
//     error,
//     currentPage,
//     itemsPerPage,
//     subTotal,

//     // Computed values
//     filteredSubCategories,
//     totalCount,
//     totalPages,
//     activeCount,
//     inactiveCount,
//     categories,

//     // State setters
//     setActiveTab,
//     setSearchSubTerm,
//     setSelectedCategory,
//     setCurrentPage,
//     setItemsPerPage,

//     // Modal operations
//     openAddModal,
//     openEditModal,
//     closeModal,
//     file,
//     setFile,
//     previewUrl,
//     setPreviewUrl,
//     // CRUD operations
//     handleSave,
//     handleDelete,
//     toggleActive,

//     // Modal data handlers
//     updateModalData,
//     fetchSubCategories,
//     handleUploadSuccess,
//     handleUploadError,
//     handleUploadStart,
//     //search
//     searchSubLoading,
//     localSearchTerm,
//     handleSearchChange,
//   } = useSubCategories();
//   console.log({ searchSubLoading });

//   // State for form validation
//   const [touchedFields, setTouchedFields] = useState({});
//   const [showAllErrors, setShowAllErrors] = useState(false);

//   // State for delete confirmation modal
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [subCategoryToDelete, setSubCategoryToDelete] = useState(null);

//   // Check if form is valid
//   const isFormValid =
//     modalData.name.trim() !== "" &&
//     modalData.categoryId !== "" &&
//     // modalData.image !== "" &&
//     modalData.description.trim() !== ""; // Added description validation

//   // Check if a field should show error
//   const shouldShowError = (fieldName) => {
//     return showAllErrors || touchedFields[fieldName];
//   };

//   // Field validations
//   const isNameValid = modalData.name.trim() !== "";
//   const isCategoryValid = modalData.categoryId !== "";
//   const isImageValid = modalData.image !== "";
//   const isDescriptionValid = modalData.description.trim() !== ""; // Added description validation

//   // Handle field blur (mark as touched)
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//   };

//   // Override the handleSave to include validation
//   const handleSaveWithValidation = () => {
//     if (!isFormValid) {
//       setShowAllErrors(true);
//       return;
//     }

//     handleSave();
//     // Reset validation state
//     handleUploadSuccess();

//     setTouchedFields({});
//     setShowAllErrors(false);
//   };

//   // Delete modal handlers
//   const openDeleteModal = (subCategory) => {
//     setSubCategoryToDelete(subCategory);
//     setIsDeleteModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setIsDeleteModalOpen(false);
//     setSubCategoryToDelete(null);
//   };

//   const confirmDelete = () => {
//     if (subCategoryToDelete) {
//       handleDelete(subCategoryToDelete.id);
//       closeDeleteModal();
//     }
//   };

//   // Reset validation when modal closes
//   useEffect(() => {
//     if (!isModalOpen) {
//       setTouchedFields({});
//       setShowAllErrors(false);
//     }
//   }, [isModalOpen]);

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading sub categories...</p>
//         </div>
//       </div>
//     );
//   }

//   {
//     searchSubLoading && <p className="text-sm text-gray-500">Searching...</p>;
//   }
//   if (error) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-red-500">Error: {error}</p>
//           <button
//             onClick={fetchSubCategories}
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
//                 Manage Sub Category ({subTotal})
//               </h1>
//               <div className="flex items-center gap-2 sm:hidden">
//                 <span className="text-sm text-gray-600"> </span>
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
//                 value={localSearchTerm}
//                 onChange={handleSearchChange}
//               />
//             </div>

//             {/* Desktop User Info and Add Button */}
//             <div className="hidden sm:flex items-center gap-2">
//               <span className="text-sm text-gray-600"> </span>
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
//                 Active
//                 {/* ({activeCount}) */}
//               </button>
//               <button
//                 onClick={() => setActiveTab("Inactive")}
//                 className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
//                   activeTab === "Inactive"
//                     ? "bg-red-500 text-white border-red-500"
//                     : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 Inactive
//                 {/* ({inactiveCount}) */}
//               </button>
//             </div>

//             {/* Right side controls */}
//             <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//               {/* Category Filter */}
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600 whitespace-nowrap">
//                   Filter:
//                 </span>
//                 <select
//                   value={selectedCategory}
//                   onChange={(e) => setSelectedCategory(e.target.value)}
//                   className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                 >
//                   <option value="">Select Category</option>
//                   {categories.map((category) => (
//                     <option key={category.id} value={category.id}>
//                       {category.name}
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
//                     Image
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Sub Category
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Category
//                   </th>
//                   {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Total Checklist
//                   </th> */}
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Color
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Status
//                   </th>
//                   {/* <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Description
//                   </th> */}
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Total Activity
//                   </th>
//                   <th className="text-left py-3 px-4 font-medium text-gray-900">
//                     Action
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredSubCategories.length === 0 ? (
//                   <tr>
//                     <td colSpan="8" className="py-8 text-center text-gray-500">
//                       No sub categories found
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredSubCategories.map((subCategory) => (
//                     <tr
//                       key={subCategory.id}
//                       className="border-b border-gray-100 hover:bg-gray-50"
//                     >
//                       <td className="py-4 px-4">
//                         <img
//                           src={subCategory.image}
//                           alt={subCategory.name}
//                           className="w-10 h-10 rounded-full object-cover"
//                         />
//                       </td>
//                       <td className="py-4 px-4 text-gray-900">
//                         {subCategory.name}
//                       </td>
//                       <td className="py-4 px-4 text-gray-600">
//                         {subCategory.categoryName}
//                       </td>
//                       {/* <td className="py-4 px-4 text-gray-600">
//                         {subCategory.totalChecklist || 1}
//                       </td> */}
//                       <td className="py-4 px-4">
//                         <div
//                           className="w-6 h-6 rounded-full"
//                           style={{ backgroundColor: subCategory.color }}
//                         ></div>
//                       </td>
//                       <td className="py-4 px-4">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             subCategory.isActive
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {subCategory.isActive ? "Active" : "Inactive"}
//                         </span>
//                       </td>
//                       {/* <td className="py-4 px-4 text-gray-600">
//                         <div className="max-w-xs truncate">
//                           {subCategory.description || "No description"}
//                         </div>
//                       </td> */}
//                       <td className="py-4 px-4 text-gray-600">
//                         {subCategory.totalActivities || "0"}
//                       </td>
//                       <td className="py-4 px-4">
//                         <div className="flex items-center gap-2">
//                           <button
//                             onClick={() => openEditModal(subCategory)}
//                             className="text-orange-500 hover:text-orange-700"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             onClick={() => openDeleteModal(subCategory)}
//                             className="text-red-500 hover:text-red-700"
//                             title="Delete"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                           <div className="flex items-center justify-between">
//                             <button
//                               type="button"
//                               onClick={() => toggleActive(subCategory.id)}
//                               className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                                 subCategory.isActive
//                                   ? "bg-green-500"
//                                   : "bg-gray-300"
//                               }`}
//                             >
//                               <span
//                                 className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                                   subCategory.isActive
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
//             {filteredSubCategories.length === 0 ? (
//               <div className="text-center py-8 text-gray-500">
//                 No sub categories found
//               </div>
//             ) : (
//               filteredSubCategories.map((subCategory) => (
//                 <div
//                   key={subCategory.id}
//                   className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                 >
//                   {/* Card Header */}
//                   <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <img
//                         src={subCategory.image}
//                         alt={subCategory.name}
//                         className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
//                       />
//                       <div>
//                         <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                           {subCategory.name}
//                         </h3>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {subCategory.categoryName}
//                         </p>
//                         <div className="flex items-center gap-2 mt-1">
//                           <div
//                             className="w-4 h-4 rounded-full"
//                             style={{ backgroundColor: subCategory.color }}
//                           ></div>
//                           <span
//                             className={`px-2 py-1 rounded-full text-xs font-medium ${
//                               subCategory.isActive
//                                 ? "bg-green-100 text-green-800"
//                                 : "bg-red-100 text-red-800"
//                             }`}
//                           >
//                             {subCategory.isActive ? "Active" : "Inactive"}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => openEditModal(subCategory)}
//                         className="text-orange-500 hover:text-orange-700 p-1"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() => openDeleteModal(subCategory)}
//                         className="text-red-500 hover:text-red-700 p-1"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => toggleActive(subCategory.id)}
//                         className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                           subCategory.isActive ? "bg-green-500" : "bg-gray-300"
//                         }`}
//                       >
//                         <span
//                           className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                             subCategory.isActive
//                               ? "translate-x-5"
//                               : "translate-x-1"
//                           }`}
//                         />
//                       </button>
//                     </div>
//                   </div>

//                   {/* Card Stats */}
//                   {/* <div className="text-center p-2 bg-white rounded border mb-3">
//                     <div className="text-lg font-semibold text-gray-900">
//                       {subCategory.totalChecklist || 1}
//                     </div>
//                     <div className="text-xs text-gray-500">Total Checklist</div>
//                   </div> */}

//                   {/* Description */}
//                   <div className="text-sm text-gray-600">
//                     {subCategory.description || "No description available"}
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

//       {/* Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
//             {/* Header */}
//             <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//               <h2 className="text-lg sm:text-xl font-medium text-red-400">
//                 {editingSubCategory
//                   ? "Edit Sub Category"
//                   : "Add New Sub Category"}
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
//               <div className="flex flex-col justify-center mb-6">
//                 <UploadToSpace
//                   file={file}
//                   setFile={setFile}
//                   previewUrl={previewUrl}
//                   setPreviewUrl={setPreviewUrl}
//                   onUploadSuccess={handleUploadSuccess}
//                   onUploadError={handleUploadError}
//                   onUploadStart={handleUploadStart}
//                   initialImage={modalData.image}
//                   className="mx-auto"
//                 />
//                 {/* {shouldShowError("image") && !file && (
//                   <p className="text-red-500 text-xs mt-1 text-center w-full">
//                     Image is required
//                   </p>
//                 )} */}
//               </div>

//               <div className="space-y-4">
//                 {/* Category Select */}

//                 <div className="w-full">
//                   <select
//                     value={modalData.categoryId}
//                     onChange={(e) =>
//                       updateModalData("categoryId", e.target.value)
//                     }
//                     onBlur={() => handleBlur("categoryId")}
//                     className={`min-w-full px-4 py-3 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 text-sm sm:text-base ${
//                       shouldShowError("categoryId") && !isCategoryValid
//                         ? "bg-red-50 border border-red-500"
//                         : "bg-gray-100 focus:bg-white"
//                     }`}
//                   >
//                     <option value="">Select Category *</option>
//                     {categories.map((category) => (
//                       <option key={category.id} value={category.id}>
//                         {category.name}
//                       </option>
//                     ))}
//                   </select>
//                   {shouldShowError("categoryId") && !isCategoryValid && (
//                     <p className="text-red-500 text-xs mt-1">
//                       Category is required
//                     </p>
//                   )}
//                 </div>

//                 {/* Name Input */}
//                 <div>
//                   <input
//                     type="text"
//                     value={modalData.name}
//                     onChange={(e) => updateModalData("name", e.target.value)}
//                     onBlur={() => handleBlur("name")}
//                     className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 text-sm sm:text-base ${
//                       shouldShowError("name") && !isNameValid
//                         ? "bg-red-50 border border-red-500"
//                         : "bg-gray-100 focus:bg-white"
//                     }`}
//                     placeholder="Name *"
//                   />
//                   {shouldShowError("name") && !isNameValid && (
//                     <p className="text-red-500 text-xs mt-1">
//                       Name is required
//                     </p>
//                   )}
//                 </div>

//                 {/* Description Input */}
//                 <div>
//                   <textarea
//                     value={modalData.description}
//                     onChange={(e) =>
//                       updateModalData("description", e.target.value)
//                     }
//                     onBlur={() => handleBlur("description")}
//                     className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base ${
//                       shouldShowError("description") && !isDescriptionValid
//                         ? "bg-red-50 border border-red-500"
//                         : "bg-gray-100"
//                     }`}
//                     rows="4"
//                     placeholder="Description *"
//                   />
//                   {shouldShowError("description") && !isDescriptionValid && (
//                     <p className="text-red-500 text-xs mt-1">
//                       Description is required
//                     </p>
//                   )}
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
//                 onClick={handleSaveWithValidation}
//                 disabled={loading}
//                 className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {loading ? "Saving..." : "Save"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Delete Confirmation Modal */}
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 backdrop-blur-[2px] bg-black/50 flex items-center justify-center z-[60] p-4">
//           <div className="bg-white rounded-lg w-full max-w-md shadow-2xl">
//             {/* Header */}
//             <div className="px-6 py-4 border-b border-gray-200">
//               <h3 className="text-lg font-semibold text-gray-900">
//                 Confirm Delete
//               </h3>
//             </div>

//             {/* Content */}
//             <div className="px-6 py-4">
//               <div className="flex items-center mb-4">
//                 <div className="flex-shrink-0">
//                   <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
//                     <Trash2 className="w-6 h-6 text-red-600" />
//                   </div>
//                 </div>
//                 <div className="ml-4">
//                   <p className="text-sm text-gray-600">
//                     Are you sure you want to delete{" "}
//                     <span className="font-medium text-gray-900">
//                       "{subCategoryToDelete?.name}"
//                     </span>
//                     {/* ? This action cannot be undone. */}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
//               <button
//                 onClick={closeDeleteModal}
//                 className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
//               >
//                 No, Cancel
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
//               >
//                 Yes, Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SubCategories;

import React, { useState, useEffect } from "react";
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
import useSubCategories from "../../hooks/useSubCategories";
import Pagination from "../../Components/Pagination";
import UploadToSpace from "../../utils/uploadToSpace";

const SubCategories = () => {
  const {
    // State
    activeTab,
    searchSubTerm,
    isModalOpen,
    editingSubCategory,
    modalData,
    selectedCategory,
    loading,
    error,
    currentPage,
    itemsPerPage,
    subTotal,

    // Computed values
    filteredSubCategories,
    totalCount,
    totalSubPages,
    activeCount,
    inactiveCount,
    categories,

    // State setters
    setActiveTab,
    setSearchSubTerm,
    setSelectedCategory,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    file,
    setFile,
    previewUrl,
    setPreviewUrl,
    // CRUD operations
    handleSave,
    handleDelete,
    toggleActive,

    // Modal data handlers
    updateModalData,
    fetchSubCategories,
    handleUploadSuccess,
    handleUploadError,
    handleUploadStart,
    //search
    searchSubLoading,
    localSearchTerm,
    handleSearchChange,
  } = useSubCategories();
  console.log({ searchSubLoading });
  console.log({ modalData });

  // State for form validation
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  // State for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [subCategoryToDelete, setSubCategoryToDelete] = useState(null);

  // Check if form is valid
  const isFormValid =
    modalData.name.trim() !== "" &&
    modalData.categoryId !== "" &&
    modalData.description.trim() !== "";

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isNameValid = modalData.name.trim() !== "";
  const isCategoryValid = modalData.categoryId !== "";
  const isImageValid = modalData.image !== "";
  const isDescriptionValid = modalData.description.trim() !== "";

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Override the handleSave to include validation
  const handleSaveWithValidation = () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }

    handleSave();
    // Reset validation state
    handleUploadSuccess();

    setTouchedFields({});
    setShowAllErrors(false);
  };

  // Delete modal handlers
  const openDeleteModal = (subCategory) => {
    setSubCategoryToDelete(subCategory);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSubCategoryToDelete(null);
  };

  const confirmDelete = () => {
    if (subCategoryToDelete) {
      handleDelete(subCategoryToDelete.id);
      closeDeleteModal();
    }
  };

  // Reset validation when modal closes
  useEffect(() => {
    if (!isModalOpen) {
      setTouchedFields({});
      setShowAllErrors(false);
    }
  }, [isModalOpen]);

  // Reset page when category filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, setCurrentPage]);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading sub categories...</p>
        </div>
      </div>
    );
  }

  if (searchSubLoading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
        <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <p className="text-sm text-gray-500">Searching...</p>
          </div>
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
            onClick={fetchSubCategories}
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
                Manage Sub Category ({subTotal})
              </h1>
              <div className="flex items-center gap-2 sm:hidden">
                <span className="text-sm text-gray-600"> </span>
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
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>

            {/* Desktop User Info and Add Button */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-gray-600"> </span>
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
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
                  activeTab === "Active"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setActiveTab("Inactive")}
                className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  activeTab === "Inactive"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Inactive
              </button>
            </div>

            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Filter:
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
                    Sub Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Color
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Total Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSubCategories.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No sub categories found
                    </td>
                  </tr>
                ) : (
                  filteredSubCategories.map((subCategory) => (
                    <tr
                      key={subCategory.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <img
                          src={subCategory.image}
                          alt={subCategory.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {subCategory.name}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {subCategory.categoryName}
                      </td>
                      <td className="py-4 px-4">
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: subCategory.color }}
                        ></div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            subCategory.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {subCategory.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {subCategory.totalActivities || "0"}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(subCategory)}
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(subCategory)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => toggleActive(subCategory.id)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                subCategory.isActive
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                  subCategory.isActive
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
            {filteredSubCategories.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No sub categories found
              </div>
            ) : (
              filteredSubCategories.map((subCategory) => (
                <div
                  key={subCategory.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={subCategory.image}
                        alt={subCategory.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                          {subCategory.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {subCategory.categoryName}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: subCategory.color }}
                          ></div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              subCategory.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {subCategory.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(subCategory)}
                        className="text-orange-500 hover:text-orange-700 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openDeleteModal(subCategory)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(subCategory.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          subCategory.isActive ? "bg-green-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            subCategory.isActive
                              ? "translate-x-5"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="text-sm text-gray-600">
                    {subCategory.description || "No description available"}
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
              totalPages={totalSubPages}
            />
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-lg sm:text-xl font-medium text-red-400">
                {editingSubCategory
                  ? "Edit Sub Category"
                  : "Add New Sub Category"}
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
              <div className="flex flex-col justify-center mb-6">
                <UploadToSpace
                  fileTypeRestriction="image"
                  file={file}
                  setFile={setFile}
                  previewUrl={previewUrl}
                  setPreviewUrl={setPreviewUrl}
                  onUploadSuccess={handleUploadSuccess}
                  onUploadError={handleUploadError}
                  onUploadStart={handleUploadStart}
                  initialImage={modalData.image}
                  className="mx-auto"
                />
              </div>

              <div className="space-y-4">
                {/* Category Select */}
                <div className="w-full">
                  <select
                    value={modalData.categoryId}
                    onChange={(e) =>
                      updateModalData("categoryId", e.target.value)
                    }
                    onBlur={() => handleBlur("categoryId")}
                    className={`min-w-full px-4 py-3 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 text-sm sm:text-base ${
                      shouldShowError("categoryId") && !isCategoryValid
                        ? "bg-red-50 border border-red-500"
                        : "bg-gray-100 focus:bg-white"
                    }`}
                  >
                    <option value="">Select Category *</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {shouldShowError("categoryId") && !isCategoryValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Category is required
                    </p>
                  )}
                </div>

                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    value={modalData.name}
                    onChange={(e) => updateModalData("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 text-sm sm:text-base ${
                      shouldShowError("name") && !isNameValid
                        ? "bg-red-50 border border-red-500"
                        : "bg-gray-100 focus:bg-white"
                    }`}
                    placeholder="Name *"
                  />
                  {shouldShowError("name") && !isNameValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Name is required
                    </p>
                  )}
                </div>

                {/* Description Input */}
                <div>
                  <textarea
                    value={modalData.description}
                    onChange={(e) =>
                      updateModalData("description", e.target.value)
                    }
                    onBlur={() => handleBlur("description")}
                    className={`w-full px-4 py-3 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base ${
                      shouldShowError("description") && !isDescriptionValid
                        ? "bg-red-50 border border-red-500"
                        : "bg-gray-100"
                    }`}
                    rows="4"
                    placeholder="Description *"
                  />
                  {shouldShowError("description") && !isDescriptionValid && (
                    <p className="text-red-500 text-xs mt-1">
                      Description is required
                    </p>
                  )}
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
                onClick={handleSaveWithValidation}
                disabled={loading}
                className="w-full py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-2xl">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm Delete
              </h3>
            </div>

            {/* Content */}
            <div className="px-6 py-4">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <Trash2 className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-gray-900">
                      "{subCategoryToDelete?.name}"
                    </span>
                    ?
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                No, Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubCategories;
