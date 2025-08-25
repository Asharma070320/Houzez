// import React, { useState } from "react";

// const AddSopsModal = ({
//   isOpen,
//   onClose,
//   onSave,
//   editingWMS,
//   modalData,
//   updateModalData,
//   categoriesOptions,
//   availableSubCategories,
//   activitiesOptions,
//   checklistsOptions,
//   docTypeOptions,
//   statusOptions,
//   loading,
// }) => {
//   // Validation state
//   const [touchedFields, setTouchedFields] = useState({});
//   const [showAllErrors, setShowAllErrors] = useState(false);

//   if (!isOpen) return null;

//   // Field validations
//   const isDocTypeValid = modalData.docType !== "";
//   const isCategoryValid = modalData.categoryId !== "";
//   const isSubcategoryValid = modalData.subcategoryId !== "";
//   const isActivityValid = modalData.activityId !== "";
//   const isActivityTitleValid = modalData.activityTitle.trim() !== "";
//   const isDescriptionValid = modalData.description.trim() !== "";
//   const isRevisionNoValid = modalData.revisionNo.trim() !== "";
//   const isStatusValid = modalData.status !== "";
//   const isSequenceValid = modalData.sequence.trim() !== "";
//   const isEquipmentValid = modalData.equipmentUsed.trim() !== "";
//   const isMaterialsValid = modalData.materialUsed.trim() !== "";
//   const isManpowerValid = modalData.manPowerUsed.trim() !== "";
//   const isQAMeasuresValid = modalData.qaMeasures.trim() !== "";
//   const isSafetyMeasuresValid = modalData.safetyMeasures.trim() !== "";
//   const isReferenceValid = modalData.reference.trim() !== "";
//   const isEmergencyProcedureValid = modalData.emergencyProcedure.trim() !== "";

//   // Video validation only if not empty
//   // Video validation (only required, no format check)
//   const isVideoLinkValid = modalData.videoLink.trim() !== "";

//   // Check if form is valid
//   const isFormValid =
//     isDocTypeValid &&
//     isCategoryValid &&
//     isSubcategoryValid &&
//     isActivityValid &&
//     isActivityTitleValid &&
//     isDescriptionValid &&
//     isRevisionNoValid &&
//     isStatusValid &&
//     isSequenceValid &&
//     isEquipmentValid &&
//     isMaterialsValid &&
//     isManpowerValid &&
//     isQAMeasuresValid &&
//     isSafetyMeasuresValid &&
//     isReferenceValid &&
//     isEmergencyProcedureValid &&
//     isVideoLinkValid;

//   // Handle field blur (mark as touched)
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//   };

//   // Handle save with validation
//   const handleSaveWithValidation = () => {
//     if (!isFormValid) {
//       setShowAllErrors(true);
//       return;
//     }
//     onSave();
//   };

//   // Check if a field should show error
//   const shouldShowError = (fieldName) => {
//     return showAllErrors || touchedFields[fieldName];
//   };

//   // Handle checklist selection
//   const handleChecklistChange = (checklistId) => {
//     const currentChecklists = modalData.checklistIds || [];
//     const isSelected = currentChecklists.includes(checklistId);

//     const newChecklists = isSelected
//       ? currentChecklists.filter((id) => id !== checklistId)
//       : [...currentChecklists, checklistId];

//     updateModalData("checklistIds", newChecklists);
//   };

//   console.log(activitiesOptions,'activitiesOptions')

//   return (
//     <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[90vh] flex flex-col">
//         {/* Header */}
//         <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//           <h2 className="text-lg sm:text-xl font-medium text-red-400">
//             {editingWMS ? "Edit WMS" : "Add New Work Method Statement"}
//           </h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 text-xl leading-none"
//           >
//             ✕
//           </button>
//         </div>

//         {/* Content */}
//         <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Document Type */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Document Type *
//               </label>
//               <select
//                 value={modalData.docType}
//                 onChange={(e) => updateModalData("docType", e.target.value)}
//                 onBlur={() => handleBlur("docType")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("docType") && !isDocTypeValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//               >
//                 <option value="">Select Document Type</option>
//                 {docTypeOptions.map((option) => (
//                   <option key={option.value} value={option.value}>
//                     {option.label}
//                   </option>
//                 ))}
//               </select>
//               {shouldShowError("docType") && !isDocTypeValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Document type is required
//                 </p>
//               )}
//             </div>

            

// {/* WMS ID */}
// <div>
//   <label className="block text-sm font-medium text-gray-700 mb-1">
//     WMS ID
//   </label>
//   <input
//     type="text"
//     value={modalData.wmsId}
//     readOnly // Add this to make it read-only
//     className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 bg-gray-50 cursor-not-allowed text-sm sm:text-base" // Add bg-gray-50 and cursor-not-allowed for visual indication
//     placeholder="Auto-generated"
//   />
//   <p className="text-xs text-gray-500 mt-1">
//     This ID is auto-generated and cannot be modified
//   </p>
// </div>

//             {/* Revision No */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Revision No. *
//               </label>
//               <input
//                 type="text"
//                 value={modalData.revisionNo}
//                 onChange={(e) => updateModalData("revisionNo", e.target.value)}
//                 onBlur={() => handleBlur("revisionNo")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("revisionNo") && !isRevisionNoValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 placeholder="Rev-0"
//               />
//               {shouldShowError("revisionNo") && !isRevisionNoValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Revision number is required
//                 </p>
//               )}
//             </div>

//             {/* Status */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Status *
//               </label>
//               <select
//                 value={modalData.status}
//                 onChange={(e) => updateModalData("status", e.target.value)}
//                 onBlur={() => handleBlur("status")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("status") && !isStatusValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//               >
//                 <option value="">Select Status</option>
//                 {statusOptions.map((option) => (
//                   <option key={option.value} value={option.value}>
//                     {option.label}
//                   </option>
//                 ))}
//               </select>
//               {shouldShowError("status") && !isStatusValid && (
//                 <p className="text-red-500 text-xs mt-1">Status is required</p>
//               )}
//             </div>

//             {/* Category Selection */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Category *
//               </label>
//               <select
//                 value={modalData.categoryId}
//                 onChange={(e) => updateModalData("categoryId", e.target.value)}
//                 onBlur={() => handleBlur("categoryId")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("categoryId") && !isCategoryValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//               >
//                 <option value="">Select Category</option>
//                 {categoriesOptions.map((category) => (
//                   <option key={category.id} value={category.id}>
//                     {category.name}
//                   </option>
//                 ))}
//               </select>
//               {shouldShowError("categoryId") && !isCategoryValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Category is required
//                 </p>
//               )}
//             </div>

//             {/* Subcategory Selection */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Subcategory *
//               </label>
//               <select
//                 value={modalData.subcategoryId}
//                 onChange={(e) =>
//                   updateModalData("subcategoryId", e.target.value)
//                 }
//                 onBlur={() => handleBlur("subcategoryId")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("subcategoryId") && !isSubcategoryValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 disabled={!modalData.categoryId}
//               >
//                 <option value="">Select Subcategory</option>
//                 {availableSubCategories.map((subCategory) => (
//                   <option key={subCategory.id} value={subCategory.id}>
//                     {subCategory.name}
//                   </option>
//                 ))}
//               </select>
//               {shouldShowError("subcategoryId") && !isSubcategoryValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Subcategory is required
//                 </p>
//               )}
//             </div>

//             {/* Activity Selection */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Activity *
//               </label>
//               <select
//                 value={modalData.activityId}
//                 onChange={(e) => updateModalData("activityId", e.target.value)}
//                 onBlur={() => handleBlur("activityId")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("activityId") && !isActivityValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//               >
//                 <option value="">Select Activity</option>
//                 {activitiesOptions.map((activity) => (
//                   <option key={activity._id} value={activity._id}>
//                     {activity.activityName}
//                   </option>
//                 ))}
//               </select>
//               {shouldShowError("activityId") && !isActivityValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Activity is required
//                 </p>
//               )}
//             </div>

//             {/* Activity Title */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Work Activity Title *
//               </label>
//               <input
//                 type="text"
//                 value={modalData.activityTitle}
//                 onChange={(e) =>
//                   updateModalData("activityTitle", e.target.value)
//                 }
//                 onBlur={() => handleBlur("activityTitle")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("activityTitle") && !isActivityTitleValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 placeholder="Enter activity title"
//               />
//               {shouldShowError("activityTitle") && !isActivityTitleValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Activity title is required
//                 </p>
//               )}
//             </div>

//             {/* Video Link */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Video Link
//               </label>
//               <input
//                 type="url"
//                 value={modalData.videoLink}
//                 onChange={(e) => updateModalData("videoLink", e.target.value)}
//                 onBlur={() => handleBlur("videoLink")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                   shouldShowError("videoLink") && !isVideoLinkValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 placeholder="https://example.com/video"
//               />
//               {shouldShowError("videoLink") && !isVideoLinkValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Video link is required
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Full width fields */}
//           <div className="space-y-4 mt-4">
//             {/* Description of Work */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Description of Work *
//               </label>
//               <textarea
//                 value={modalData.description}
//                 onChange={(e) => updateModalData("description", e.target.value)}
//                 onBlur={() => handleBlur("description")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("description") && !isDescriptionValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="3"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("description") && !isDescriptionValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Description is required
//                 </p>
//               )}
//             </div>

//             {/* Sequence of Work */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Sequence of Work (Step by Step) *
//               </label>
//               <textarea
//                 value={modalData.sequence}
//                 onChange={(e) => updateModalData("sequence", e.target.value)}
//                 onBlur={() => handleBlur("sequence")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("sequence") && !isSequenceValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="3"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("sequence") && !isSequenceValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Sequence of work is required
//                 </p>
//               )}
//             </div>

//             {/* Plant & Equipment Used */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Plant & Equipment Used *
//               </label>
//               <textarea
//                 value={modalData.equipmentUsed}
//                 onChange={(e) =>
//                   updateModalData("equipmentUsed", e.target.value)
//                 }
//                 onBlur={() => handleBlur("equipmentUsed")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("equipmentUsed") && !isEquipmentValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("equipmentUsed") && !isEquipmentValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Plant & equipment information is required
//                 </p>
//               )}
//             </div>

//             {/* Materials Used */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Materials Used *
//               </label>
//               <textarea
//                 value={modalData.materialUsed}
//                 onChange={(e) =>
//                   updateModalData("materialUsed", e.target.value)
//                 }
//                 onBlur={() => handleBlur("materialUsed")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("materialUsed") && !isMaterialsValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("materialUsed") && !isMaterialsValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Materials information is required
//                 </p>
//               )}
//             </div>

//             {/* Manpower Required */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Manpower Required *
//               </label>
//               <textarea
//                 value={modalData.manPowerUsed}
//                 onChange={(e) =>
//                   updateModalData("manPowerUsed", e.target.value)
//                 }
//                 onBlur={() => handleBlur("manPowerUsed")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("manPowerUsed") && !isManpowerValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("manPowerUsed") && !isManpowerValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Manpower information is required
//                 </p>
//               )}
//             </div>

//             {/* Quality Control Measures */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Quality Control Measures *
//               </label>
//               <textarea
//                 value={modalData.qaMeasures}
//                 onChange={(e) => updateModalData("qaMeasures", e.target.value)}
//                 onBlur={() => handleBlur("qaMeasures")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("qaMeasures") && !isQAMeasuresValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("qaMeasures") && !isQAMeasuresValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Quality control measures are required
//                 </p>
//               )}
//             </div>

//             {/* Safety & Risk Assessment */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Safety & Risk Assessment *
//               </label>
//               <textarea
//                 value={modalData.safetyMeasures}
//                 onChange={(e) =>
//                   updateModalData("safetyMeasures", e.target.value)
//                 }
//                 onBlur={() => handleBlur("safetyMeasures")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("safetyMeasures") && !isSafetyMeasuresValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("safetyMeasures") && !isSafetyMeasuresValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   Safety measures are required
//                 </p>
//               )}
//             </div>

//             {/* References */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 References (Standards / Drawings / SOPs) *
//               </label>
//               <textarea
//                 value={modalData.reference}
//                 onChange={(e) => updateModalData("reference", e.target.value)}
//                 onBlur={() => handleBlur("reference")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("reference") && !isReferenceValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="2"
//                 placeholder="With tagging SOPs and other documents"
//               />
//               {shouldShowError("reference") && !isReferenceValid && (
//                 <p className="text-red-500 text-xs mt-1">
//                   References are required
//                 </p>
//               )}
//             </div>

//             {/* Emergency Procedures */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Emergency Procedures *
//               </label>
//               <textarea
//                 value={modalData.emergencyProcedure}
//                 onChange={(e) =>
//                   updateModalData("emergencyProcedure", e.target.value)
//                 }
//                 onBlur={() => handleBlur("emergencyProcedure")}
//                 className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm sm:text-base ${
//                   shouldShowError("emergencyProcedure") &&
//                   !isEmergencyProcedureValid
//                     ? "border-red-500"
//                     : "border-gray-300"
//                 }`}
//                 rows="3"
//                 placeholder="Editor with both text and image pasting"
//               />
//               {shouldShowError("emergencyProcedure") &&
//                 !isEmergencyProcedureValid && (
//                   <p className="text-red-500 text-xs mt-1">
//                     Emergency procedures are required
//                   </p>
//                 )}
//             </div>

//             {/* Attach Checklist */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Attach Checklist
//               </label>
//               <div className="max-h-32 overflow-y-auto border border-gray-300 rounded-md p-3">
//                 {checklistsOptions.map((checklist) => (
//                   <label
//                     key={checklist.id}
//                     className="flex items-center mb-2 cursor-pointer"
//                   >
//                     <input
//                       type="checkbox"
//                       checked={
//                         modalData.checklistIds?.includes(checklist.id) || false
//                       }
//                       onChange={() => handleChecklistChange(checklist.id)}
//                       className="mr-2 h-4 w-4 text-red-500 focus:ring-red-500 border-gray-300 rounded"
//                     />
//                     <span className="text-sm text-gray-700">
//                       {checklist.name}
//                     </span>
//                   </label>
//                 ))}
//                 {checklistsOptions.length === 0 && (
//                   <p className="text-sm text-gray-500">
//                     No checklists available
//                   </p>
//                 )}
//               </div>
//               <p className="text-xs text-gray-50 mt-1">
//                 Drop down to select multiple checklists from the database of
//                 checklist
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Footer with Save Button */}
//         <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
//           <button
//             onClick={handleSaveWithValidation}
//             disabled={loading}
//             className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Saving..." : "Submit"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddSopsModal;