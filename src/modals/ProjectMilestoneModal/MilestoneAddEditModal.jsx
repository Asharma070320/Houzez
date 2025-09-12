// import React, { useState } from "react";
// import * as Yup from "yup";
// import { X } from "lucide-react";

// // Define Yup validation schema for add mode
// const addValidationSchema = Yup.object().shape({
//   projectId: Yup.string().required("Project is required"),
//   milestone: Yup.string().trim().required("Milestone name is required"),
//   locationId: Yup.string().required("Location is required"),
//   subLocationId: Yup.string().required("Sub location is required"),
//   activityId: Yup.string().required("Activity is required"),
//   startDate: Yup.string().required("Start date is required"),
//   targetDate: Yup.string().required("Target date is required"),
//   contractorId: Yup.string().required("Contractor is required"),
// });

// // Define Yup validation schema for edit mode
// const editValidationSchema = Yup.object().shape({
//   progress: Yup.number()
//     .min(0, "Progress must be at least 0")
//     .max(100, "Progress cannot exceed 100")
//     .required("Progress is required"),
// });

// const MilestoneAddEditModal = ({
//   isOpen,
//   onClose,
//   isEditing,
//   modalData,
//   loading,
//   updateModalData,
//   handleSave,
//   handleProjectChange,
//   handleLocationChange,
//   // Dropdown data
//   projects,
//   locations,
//   subLocations,
//   activities,
//   contractors,
// }) => {
//   const [touchedFields, setTouchedFields] = useState({});
//   const [showAllErrors, setShowAllErrors] = useState(false);
//   const [errors, setErrors] = useState({});

//   if (!isOpen) return null;

//   const validationSchema = isEditing ? editValidationSchema : addValidationSchema;

//   // Handle field blur
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//     validateField(fieldName, modalData[fieldName]);
//   };

//   // Validate a single field
//   const validateField = (fieldName, value) => {
//     Yup.reach(validationSchema, fieldName)
//       .validate(value)
//       .then(() => {
//         setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: "" }));
//       })
//       .catch((err) => {
//         setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: err.message }));
//       });
//   };

//   // Validate all fields on save
//   const handleSaveWithValidation = async () => {
//     try {
//       await validationSchema.validate(modalData, { abortEarly: false });
//       setErrors({});
//       handleSave();
//     } catch (err) {
//       const formattedErrors = {};
//       err.inner.forEach((e) => {
//         formattedErrors[e.path] = e.message;
//       });
//       setErrors(formattedErrors);
//       setShowAllErrors(true);
//     }
//   };

//   const shouldShowError = (fieldName) => {
//     return (showAllErrors || touchedFields[fieldName]) && errors[fieldName];
//   };

//   // Milestone status options
//   const milestoneStatusOptions = [
//     { value: "planned", label: "Planned" },
//     { value: "in-progress", label: "In Progress" },
//     { value: "completed", label: "Completed" },
//     { value: "delayed", label: "Delayed" },
//     { value: "on-hold", label: "On Hold" },
//   ];

//   return (
//     <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
//         <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//           <h2 className="text-lg sm:text-xl font-medium text-red-400">
//             {isEditing ? "Edit Milestone" : "Add New Milestone"}
//           </h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
//           {isEditing ? (
//             /* Edit Mode - Only editable fields */
//             <div className="space-y-4">
//               {/* Milestone Status */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Milestone Status *
//                 </label>
//                 <select
//                   value={modalData.milestoneStatus}
//                   onChange={(e) =>
//                     updateModalData("milestoneStatus", e.target.value)
//                   }
//                   className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
//                 >
//                   {milestoneStatusOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Progress */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Progress (%)
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   value={modalData.progress}
//                   onChange={(e) =>
//                     updateModalData("progress", parseInt(e.target.value) || 0)
//                   }
//                   className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
//                   placeholder="Enter progress percentage (0-100)"
//                 />
//               </div>

//               {/* Remark */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Remark
//                 </label>
//                 <textarea
//                   value={modalData.remark}
//                   onChange={(e) => updateModalData("remark", e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base min-h-[80px] resize-vertical"
//                   placeholder="Enter remark (optional)"
//                   rows={3}
//                 />
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Save Button */}
//         <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
//           <button
//             onClick={handleSaveWithValidation}
//             disabled={loading}
//             className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg
//                   className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     className="opacity-25"
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   ></circle>
//                   <path
//                     className="opacity-75"
//                     fill="currentColor"
//                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   ></path>
//                 </svg>
//                 Saving...
//               </span>
//             ) : isEditing ? (
//               "Update Milestone"
//             ) : (
//               "Save Milestone"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MilestoneAddEditModal;option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Progress */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Progress (%) *
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   value={modalData.progress}
//                   onChange={(e) =>
//                     updateModalData("progress", parseInt(e.target.value) || 0)
//                   }
//                   onBlur={() => handleBlur("progress")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("progress")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   placeholder="Enter progress percentage (0-100)"
//                   required
//                 />
//                 {shouldShowError("progress") && (
//                   <p className="text-red-500 text-xs mt-1">{errors.progress}</p>
//                 )}
//               </div>
//             </div>
//           ) : (
//             /* Add Mode - All fields */
//             <div className="space-y-4">
//               {/* Project Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Project *
//                 </label>
//                 <select
//                   value={modalData.projectId}
//                   onChange={(e) => handleProjectChange(e.target.value)}
//                   onBlur={() => handleBlur("projectId")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("projectId")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   required
//                 >
//                   <option value="">Select Project</option>
//                   {projects.map((project) => (
//                     <option key={project._id} value={project._id}>
//                       {project.projectName}
//                     </option>
//                   ))}
//                 </select>
//                 {shouldShowError("projectId") && (
//                   <p className="text-red-500 text-xs mt-1">{errors.projectId}</p>
//                 )}
//               </div>

//               {/* Milestone Name */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Milestone Name *
//                 </label>
//                 <input
//                   type="text"
//                   value={modalData.milestone}
//                   onChange={(e) => updateModalData("milestone", e.target.value)}
//                   onBlur={() => handleBlur("milestone")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("milestone")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   placeholder="Enter milestone name"
//                   required
//                 />
//                 {shouldShowError("milestone") && (
//                   <p className="text-red-500 text-xs mt-1">{errors.milestone}</p>
//                 )}
//               </div>

//               {/* Location Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Location *
//                 </label>
//                 <select
//                   value={modalData.locationId}
//                   onChange={(e) => handleLocationChange(e.target.value)}
//                   onBlur={() => handleBlur("locationId")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("locationId")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   required
//                   disabled={!modalData.projectId}
//                 >
//                   <option value="">Select Location</option>
//                   {locations.map((location) => (
//                     <option key={location._id} value={location._id}>
//                       {location.locationName}
//                     </option>
//                   ))}
//                 </select>
//                 {shouldShowError("locationId") && (
//                   <p className="text-red-500 text-xs mt-1">{errors.locationId}</p>
//                 )}
//               </div>

//               {/* Sub Location Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Sub Location *
//                 </label>
//                 <select
//                   value={modalData.subLocationId}
//                   onChange={(e) =>
//                     updateModalData("subLocationId", e.target.value)
//                   }
//                   onBlur={() => handleBlur("subLocationId")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("subLocationId")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   required
//                   disabled={!modalData.locationId}
//                 >
//                   <option value="">Select Sub Location</option>
//                   {subLocations.map((subLocation) => (
//                     <option key={subLocation._id} value={subLocation._id}>
//                       {subLocation.floorName}
//                     </option>
//                   ))}
//                 </select>
//                 {shouldShowError("subLocationId") && (
//                   <p className="text-red-500 text-xs mt-1">
//                     {errors.subLocationId}
//                   </p>
//                 )}
//               </div>

//               {/* Activity Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Activity *
//                 </label>
//                 <select
//                   value={modalData.activityId}
//                   onChange={(e) => updateModalData("activityId", e.target.value)}
//                   onBlur={() => handleBlur("activityId")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("activityId")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   required
//                 >
//                   <option value="">Select Activity</option>
//                   {activities.map((activity) => (
//                     <option key={activity._id} value={activity._id}>
//                       {activity.activityName}
//                     </option>
//                   ))}
//                 </select>
//                 {shouldShowError("activityId") && (
//                   <p className="text-red-500 text-xs mt-1">{errors.activityId}</p>
//                 )}
//               </div>

//               {/* Date Fields */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Start Date *
//                   </label>
//                   <input
//                     type="date"
//                     value={modalData.startDate}
//                     onChange={(e) => updateModalData("startDate", e.target.value)}
//                     onBlur={() => handleBlur("startDate")}
//                     className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                       shouldShowError("startDate")
//                         ? "border-red-500"
//                         : "border-gray-300"
//                     }`}
//                     required
//                   />
//                   {shouldShowError("startDate") && (
//                     <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Target Date *
//                   </label>
//                   <input
//                     type="date"
//                     value={modalData.targetDate}
//                     onChange={(e) => updateModalData("targetDate", e.target.value)}
//                     onBlur={() => handleBlur("targetDate")}
//                     className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                       shouldShowError("targetDate")
//                         ? "border-red-500"
//                         : "border-gray-300"
//                     }`}
//                     required
//                   />
//                   {shouldShowError("targetDate") && (
//                     <p className="text-red-500 text-xs mt-1">{errors.targetDate}</p>
//                   )}
//                 </div>
//               </div>

//               {/* Contractor Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Contractor *
//                 </label>
//                 <select
//                   value={modalData.contractorId}
//                   onChange={(e) =>
//                     updateModalData("contractorId", e.target.value)
//                   }
//                   onBlur={() => handleBlur("contractorId")}
//                   className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
//                     shouldShowError("contractorId")
//                       ? "border-red-500"
//                       : "border-gray-300"
//                   }`}
//                   required
//                   disabled={!modalData.projectId}
//                 >
//                   <option value="">Select Contractor</option>
//                   {contractors.map((contractor) => (
//                     <option key={contractor._id} value={contractor._id}>
//                       {contractor.name}
//                     </option>
//                   ))}
//                 </select>
//                 {shouldShowError("contractorId") && (
//                   <p className="text-red-500 text-xs mt-1">
//                     {errors.contractorId}
//                   </p>
//                 )}
//               </div>

//               {/* Milestone Status */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Milestone Status
//                 </label>
//                 <select
//                   value={modalData.milestoneStatus}
//                   onChange={(e) =>
//                     updateModalData("milestoneStatus", e.target.value)
//                   }
//                   className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
//                 >
//                   {milestoneStatusOptions.map((option) => (
//                     <option key={option.value} value={

import React, { useState, useEffect } from "react";
import * as Yup from "yup";
import { X } from "lucide-react";

// Define Yup validation schema for add mode
const addValidationSchema = Yup.object().shape({
  projectId: Yup.string().required("Project is required"),
  milestone: Yup.string().trim().required("Milestone name is required"),
  locationId: Yup.string().required("Location is required"),
  subLocationId: Yup.string().required("Sub location is required"),
  activityId: Yup.string().required("Activity is required"),
  startDate: Yup.string().required("Start date is required"),
  targetDate: Yup.string().required("Target date is required"),
  contractorId: Yup.string().required("Contractor is required"),
});

// Define Yup validation schema for edit mode
const editValidationSchema = Yup.object().shape({
  progress: Yup.number()
    .min(0, "Progress must be at least 0")
    .max(100, "Progress cannot exceed 100")
    .required("Progress is required"),
});

const MilestoneAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  loading,
  updateModalData,
  handleSave,
  handleProjectChange,
  handleLocationChange,
  // Dropdown data
  projects,
  locations,
  subLocations,
  activities,
  contractors,
}) => {
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [errors, setErrors] = useState({});
  console.log({ projects });

  // Reset states when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setTouchedFields({});
      setShowAllErrors(false);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const validationSchema = isEditing
    ? editValidationSchema
    : addValidationSchema;

  // Handle field blur
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, modalData[fieldName]);
  };
  console.log({ modalData });

  // Validate a single field
  const validateField = (fieldName, value) => {
    Yup.reach(validationSchema, fieldName)
      .validate(value)
      .then(() => {
        setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: "" }));
      })
      .catch((err) => {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [fieldName]: err.message,
        }));
      });
  };

  // Validate all fields on save
  const handleSaveWithValidation = async () => {
    try {
      await validationSchema.validate(modalData, { abortEarly: false });
      setErrors({});
      handleSave();
    } catch (err) {
      const formattedErrors = {};
      err.inner.forEach((e) => {
        formattedErrors[e.path] = e.message;
      });
      setErrors(formattedErrors);
      setShowAllErrors(true);
    }
  };

  const shouldShowError = (fieldName) => {
    return (showAllErrors || touchedFields[fieldName]) && errors[fieldName];
  };

  // Milestone status options
  const milestoneStatusOptions = [
    { value: "planned", label: "Planned" },
    { value: "in-progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "delayed", label: "Delayed" },
    { value: "on-hold", label: "On Hold" },
  ];

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing ? "Edit Milestone" : "Add New Milestone"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
          {isEditing ? (
            /* Edit Mode - Only editable fields */
            <div className="space-y-4">
              {/* Milestone Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Milestone Status
                </label>
                <select
                  value={modalData.milestoneStatus}
                  onChange={(e) =>
                    updateModalData("milestoneStatus", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                >
                  {milestoneStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Progress */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Progress (%) *
                </label>
                <input
                  type="number"
                  value={modalData.progress}
                  onChange={(e) =>
                    updateModalData("progress", parseInt(e.target.value) || 0)
                  }
                  onBlur={() => handleBlur("progress")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("progress")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter progress percentage (0-100)"
                  required
                />
                {shouldShowError("progress") && (
                  <p className="text-red-500 text-xs mt-1">{errors.progress}</p>
                )}
              </div>

              {/* Remark */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Remark
                </label>
                <textarea
                  value={modalData.remark || ""}
                  onChange={(e) => updateModalData("remark", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base min-h-[80px] resize-vertical"
                  placeholder="Enter remark (optional)"
                  rows={3}
                />
              </div>
            </div>
          ) : (
            /* Add Mode - All fields */
            <div className="space-y-4">
              {/* Project Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project *
                </label>
                <select
                  value={modalData.projectId}
                  onChange={(e) => handleProjectChange(e.target.value)}
                  onBlur={() => handleBlur("projectId")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("projectId")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project._id} value={project._id}>
                      {project.name}
                    </option>
                  ))}
                </select>
                {shouldShowError("projectId") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.projectId}
                  </p>
                )}
              </div>

              {/* Milestone Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Milestone Name *
                </label>
                <input
                  type="text"
                  value={modalData.milestone}
                  onChange={(e) => updateModalData("milestone", e.target.value)}
                  onBlur={() => handleBlur("milestone")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("milestone")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter milestone name"
                  required
                />
                {shouldShowError("milestone") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.milestone}
                  </p>
                )}
              </div>

              {/* Location Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <select
                  value={modalData.locationId}
                  onChange={(e) => handleLocationChange(e.target.value)}
                  onBlur={() => handleBlur("locationId")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("locationId")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                  disabled={!modalData.projectId}
                >
                  <option value="">Select Location</option>
                  {locations.map((location) => (
                    <option key={location._id} value={location._id}>
                      {location.towerName}
                    </option>
                  ))}
                </select>
                {shouldShowError("locationId") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.locationId}
                  </p>
                )}
              </div>

              {/* Sub Location Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sub Location *
                </label>
                <select
                  value={modalData.subLocationId}
                  onChange={(e) =>
                    updateModalData("subLocationId", e.target.value)
                  }
                  onBlur={() => handleBlur("subLocationId")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("subLocationId")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                  disabled={!modalData.locationId}
                >
                  <option value="">Select Sub Location</option>
                  {subLocations.map((subLocation) => (
                    <option key={subLocation._id} value={subLocation._id}>
                      {subLocation.floorName}
                    </option>
                  ))}
                </select>
                {shouldShowError("subLocationId") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.subLocationId}
                  </p>
                )}
              </div>

              {/* Activity Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Activity *
                </label>
                <select
                  value={modalData.activityId}
                  onChange={(e) =>
                    updateModalData("activityId", e.target.value)
                  }
                  onBlur={() => handleBlur("activityId")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("activityId")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                >
                  <option value="">Select Activity</option>
                  {activities.map((activity) => (
                    <option key={activity._id} value={activity._id}>
                      {activity.activityName}
                    </option>
                  ))}
                </select>
                {shouldShowError("activityId") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.activityId}
                  </p>
                )}
              </div>

              {/* Date Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={modalData.startDate}
                    onChange={(e) =>
                      updateModalData("startDate", e.target.value)
                    }
                    onBlur={() => handleBlur("startDate")}
                    className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("startDate")
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    required
                  />
                  {shouldShowError("startDate") && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.startDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Target Date *
                  </label>
                  <input
                    type="date"
                    value={modalData.targetDate}
                    onChange={(e) =>
                      updateModalData("targetDate", e.target.value)
                    }
                    onBlur={() => handleBlur("targetDate")}
                    className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                      shouldShowError("targetDate")
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    required
                  />
                  {shouldShowError("targetDate") && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.targetDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Contractor Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contractor *
                </label>
                <select
                  value={modalData.contractorId}
                  onChange={(e) =>
                    updateModalData("contractorId", e.target.value)
                  }
                  onBlur={() => handleBlur("contractorId")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("contractorId")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                  disabled={!modalData.projectId}
                >
                  <option value="">Select Contractor</option>
                  {contractors.map((contractor) => (
                    <option key={contractor._id} value={contractor._id}>
                      {contractor.name}
                    </option>
                  ))}
                </select>
                {shouldShowError("contractorId") && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.contractorId}
                  </p>
                )}
              </div>

              {/* Milestone Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Milestone Status
                </label>
                <select
                  value={modalData.milestoneStatus}
                  onChange={(e) =>
                    updateModalData("milestoneStatus", e.target.value)
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                >
                  {milestoneStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Progress (for add mode, defaults to 0) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Progress (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={modalData.progress || 0}
                  onChange={(e) =>
                    updateModalData("progress", parseInt(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Enter progress percentage (0-100)"
                />
              </div>

              {/* Remark */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Remark
                </label>
                <textarea
                  value={modalData.remark || ""}
                  onChange={(e) => updateModalData("remark", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base min-h-[80px] resize-vertical"
                  placeholder="Enter remark (optional)"
                  rows={3}
                />
              </div>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleSaveWithValidation}
            disabled={loading}
            className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </span>
            ) : isEditing ? (
              "Update Milestone"
            ) : (
              "Save Milestone"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MilestoneAddEditModal;
