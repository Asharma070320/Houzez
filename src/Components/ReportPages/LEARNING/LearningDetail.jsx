// import React from "react";
// import {
//   ArrowLeft,
//   Calendar,
//   BookOpen,
//   MapPin,
//   FileText,
//   User,
//   Activity,
//   Layers,
//   Target,
//   Building,
//   Clock,
//   CheckCircle,
//   XCircle,
//   Lightbulb,
// } from "lucide-react";

// const LearningDetail = ({ learningData, onBack }) => {
//   if (!learningData) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-500">Learning not found</p>
//           <button
//             onClick={onBack}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   const formatDateTime = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const getImpactColor = (impact) => {
//     switch (impact?.toLowerCase()) {
//       case "low":
//         return "bg-green-100 text-green-800 border-green-200";
//       case "medium":
//         return "bg-yellow-100 text-yellow-800 border-yellow-200";
//       case "high":
//         return "bg-red-100 text-red-800 border-red-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-sm mb-6">
//           <div className="p-4 sm:p-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 <button
//                   onClick={onBack}
//                   className="text-gray-500 hover:text-gray-700 p-1"
//                 >
//                   <ArrowLeft className="w-5 h-5" />
//                 </button>
//                 <div>
//                   <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-3">
//                     <Lightbulb className="w-6 h-6 text-yellow-500" />
//                     {learningData?.activityId?.activityName || "Learning Report"}
//                   </h1>
//                   <p className="text-gray-600 mt-1">
//                     Learning Documentation
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm font-medium border ${getImpactColor(
//                     learningData?.impact
//                   )}`}
//                 >
//                   {learningData?.impact} Impact
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Main Information */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Basic Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4">
//                 Basic Information
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Activity Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.activityId?.activityName || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Project Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.projectName || learningData?.projectId?.name || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Impact Level
//                   </label>
//                   <p className="text-gray-900 mt-1">{learningData?.impact || "N/A"}</p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Created Date
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(learningData?.createdAt)}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Description */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <FileText className="w-5 h-5" />
//                 Description
//               </h2>
//               <div className="bg-gray-50 p-4 rounded-md">
//                 <p className="text-gray-900 whitespace-pre-wrap">
//                   {learningData?.description || "No description provided"}
//                 </p>
//               </div>
//             </div>

//             {/* Work Stages */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Activity className="w-5 h-5" />
//                 Work Stages
//               </h2>
//               <div className="space-y-3">
//                 {learningData?.workStages && learningData?.workStages.length > 0 ? (
//                   learningData.workStages.map((stage, index) => (
//                     <div
//                       key={stage._id || index}
//                       className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
//                     >
//                       <span className="text-gray-900 font-medium">
//                         {stage.title}
//                       </span>
//                       <div className="flex items-center gap-2">
//                         {stage.status ? (
//                           <CheckCircle className="w-5 h-5 text-green-500" />
//                         ) : (
//                   <div className="text-center py-4">
//                     <p className="text-gray-500">No work stages defined</p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Learning Sources */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <BookOpen className="w-5 h-5" />
//                 Learning Sources
//               </h2>
//               <div className="space-y-3">
//                 {learningData?.learningSources && learningData?.learningSources.length > 0 ? (
//                   learningData.learningSources.map((source, index) => (
//                     <div
//                       key={source._id || index}
//                       className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
//                     >
//                       <span className="text-gray-900 font-medium">
//                         {source.title}
//                       </span>
//                       <div className="flex items-center gap-2">
//                         {source.status ? (
//                           <CheckCircle className="w-5 h-5 text-green-500" />
//                         ) : (
//                           <XCircle className="w-5 h-5 text-red-500" />
//                         )}
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             source.status
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }`}
//                         >
//                           {source.status ? "Used" : "Not Used"}
//                         </span>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div className="text-center py-4">
//                     <p className="text-gray-500">No learning sources defined</p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Timeline */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Calendar className="w-5 h-5" />
//                 Timeline
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Created
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(learningData?.createdAt)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Last Updated
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(learningData?.updatedAt)}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Activity Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Target className="w-5 h-5" />
//                 Activity Details
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Activity Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.activityId?.activityName || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Category
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.activityId?.category || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Subcategory
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.activityId?.subcategory || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Status
//                   </label>
//                   <p className="text-gray-900 mt-1 capitalize">
//                     {learningData?.activityId?.status || "Not specified"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Project Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Building className="w-5 h-5" />
//                 Project Details
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Project Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.projectName || learningData?.projectId?.name || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Location Code
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.projectId?.locationCode || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Project Type
//                   </label>
//                   <p className="text-gray-900 mt-1 capitalize">
//                     {learningData?.projectId?.projectType || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Address
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.projectId?.location?.address || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Time Zone
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {learningData?.projectId?.timeZone || "Not specified"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Summary Statistics */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4">
//                 Summary
//               </h2>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="text-center p-4 bg-blue-50 rounded-lg">
//                   <div className="text-2xl font-bold text-blue-600">
//                     {learningData?.workStages?.filter(stage => stage.status).length || 0}
//                   </div>
//                   <div className="text-sm text-blue-600 mt-1">
//                     Active Work Stages
//                   </div>
//                 </div>
//                 <div className="text-center p-4 bg-green-50 rounded-lg">
//                   <div className="text-2xl font-bold text-green-600">
//                     {learningData?.learningSources?.filter(source => source.status).length || 0}
//                   </div>
//                   <div className="text-sm text-green-600 mt-1">
//                     Learning Sources Used
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LearningDetail;

import React from "react";
import {
  ArrowLeft,
  Calendar,
  BookOpen,
  MapPin,
  FileText,
  User,
  Activity,
  Layers,
  Target,
  Building,
  Clock,
  CheckCircle,
  XCircle,
  Lightbulb,
} from "lucide-react";

const LearningDetail = ({ learningData, onBack }) => {
  if (!learningData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Learning not found</p>
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getImpactColor = (impact) => {
    switch (impact?.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={onBack}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-yellow-500" />
                    {learningData?.activityId?.activityName ||
                      "Learning Report"}
                  </h1>
                  <p className="text-gray-600 mt-1">Learning Documentation</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getImpactColor(
                    learningData?.impact
                  )}`}
                >
                  {learningData?.impact} Impact
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.activityId?.activityName || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Project Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.projectName ||
                      learningData?.projectId?.name ||
                      "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Impact Level
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.impact || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(learningData?.createdAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Description
              </h2>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-gray-900 whitespace-pre-wrap">
                  {learningData?.description || "No description provided"}
                </p>
              </div>
            </div>

            {/* Work Stages */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Work Stages
              </h2>
              <div className="space-y-3">
                {learningData?.workStages &&
                learningData?.workStages.length > 0 ? (
                  learningData.workStages.map((stage, index) => (
                    <div
                      key={stage._id || index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                    >
                      <span className="text-gray-900 font-medium">
                        {stage.title}
                      </span>
                      <div className="flex items-center gap-2">
                        {stage.status ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            stage.status
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {stage.status ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500">No work stages defined</p>
                  </div>
                )}
              </div>
            </div>

            {/* Learning Sources */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Learning Sources
              </h2>
              <div className="space-y-3">
                {learningData?.learningSources &&
                learningData?.learningSources.length > 0 ? (
                  learningData.learningSources.map((source, index) => (
                    <div
                      key={source._id || index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                    >
                      <span className="text-gray-900 font-medium">
                        {source.title}
                      </span>
                      <div className="flex items-center gap-2">
                        {source.status ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            source.status
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {source.status ? "Used" : "Not Used"}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500">No learning sources defined</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Timeline
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(learningData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(learningData?.updatedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Activity Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Activity Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.activityId?.activityName || "Not specified"}
                  </p>
                </div>
                {/* <div>
                  <label className="text-sm font-medium text-gray-600">
                    Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.activityId?.category || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Subcategory
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.activityId?.subcategory || "Not specified"}
                  </p>
                </div> */}
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Status
                  </label>
                  <p className="text-gray-900 mt-1 capitalize">
                    {learningData?.activityId?.status || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Project Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building className="w-5 h-5" />
                Project Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Project Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.projectName ||
                      learningData?.projectId?.name ||
                      "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Location Code
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.projectId?.locationCode || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Project Type
                  </label>
                  <p className="text-gray-900 mt-1 capitalize">
                    {learningData?.projectId?.projectType || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Address
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.projectId?.location?.address ||
                      "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Time Zone
                  </label>
                  <p className="text-gray-900 mt-1">
                    {learningData?.projectId?.timeZone || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Summary Statistics */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Summary
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {learningData?.workStages?.filter((stage) => stage.status)
                      .length || 0}
                  </div>
                  <div className="text-sm text-blue-600 mt-1">
                    Active Work Stages
                  </div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {learningData?.learningSources?.filter(
                      (source) => source.status
                    ).length || 0}
                  </div>
                  <div className="text-sm text-green-600 mt-1">
                    Learning Sources Used
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningDetail;
