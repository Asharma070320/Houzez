// // // import React from "react";

// // // const ProjectCard = ({ project }) => {
// // //   const getStatusColor = (status) => {
// // //     switch (status.toLowerCase()) {
// // //       case "open":
// // //         return "bg-yellow-200 text-yellow-800";
// // //       case "completed":
// // //         return "bg-green-200 text-green-800";
// // //       default:
// // //         return "bg-gray-200 text-gray-800";
// // //     }
// // //   };

// // //   // const StatusDropdown = ({ status }) => (
// // //   //   <div className="relative">
// // //   //     <select
// // //   //       className={`px-3 py-1 rounded text-sm font-medium border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(
// // //   //         status
// // //   //       )}`}
// // //   //       defaultValue={status}
// // //   //     >
// // //   //       <option value="Open">Open</option>
// // //   //       <option value="Completed">Completed</option>
// // //   //       <option value="In Progress">In Progress</option>
// // //   //     </select>
// // //   //   </div>
// // //   // );

// // //   const StatusCountDiv = ({ title, statusCounts, type }) => {
// // //     // Handle different status key formats for different document types
// // //     const getStatusKeys = () => {
// // //       switch (type) {
// // //         case "wir":
// // //         case "mir":
// // //           return ["pending", "approved", "rejected", "hold"];
// // //         case "mar":
// // //           return ["Pending", "Under Review", "Approved", "Rejected", "On Hold"];
// // //         default: // socm, ncr
// // //           return ["Pending", "Submitted", "Reassigned", "Completed"];
// // //       }
// // //     };

// // //     const getStatusColor = (status, count) => {
// // //       if (count === 0) return "text-gray-400";

// // //       switch (status.toLowerCase()) {
// // //         case "pending":
// // //           return "text-orange-600";
// // //         case "submitted":
// // //           return "text-blue-600";
// // //         case "approved":
// // //         case "completed":
// // //           return "text-green-600";
// // //         case "rejected":
// // //           return "text-red-600";
// // //         case "hold":
// // //         case "on hold":
// // //           return "text-yellow-600";
// // //         case "reassigned":
// // //           return "text-purple-600";
// // //         case "under review":
// // //           return "text-indigo-600";
// // //         default:
// // //           return "text-gray-600";
// // //       }
// // //     };

// // //     const statusKeys = getStatusKeys();

// // //     return (
// // //       <div className="bg-gray-50 rounded-lg p-3 border">
// // //         <div className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
// // //           {title}
// // //         </div>
// // //         <div className="space-y-1">
// // //           {statusKeys.map((status) => {
// // //             const count = statusCounts[status] || 0;
// // //             return (
// // //               <div key={status} className="flex justify-between items-center">
// // //                 <span className="text-xs text-gray-600 capitalize">
// // //                   {status.replace(/([A-Z])/g, " $1").trim()}
// // //                 </span>
// // //                 <span
// // //                   className={`text-xs font-medium ${getStatusColor(
// // //                     status,
// // //                     count
// // //                   )}`}
// // //                 >
// // //                   {count}
// // //                 </span>
// // //               </div>
// // //             );
// // //           })}
// // //         </div>
// // //         <div className="mt-2 pt-2 border-t border-gray-200">
// // //           <div className="flex justify-between items-center">
// // //             <span className="text-xs font-medium text-gray-700">Total</span>
// // //             <span className="text-xs font-bold text-gray-900">
// // //               {Object.values(statusCounts).reduce(
// // //                 (sum, count) => sum + count,
// // //                 0
// // //               )}
// // //             </span>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   return (
// // //     <div className="bg-white rounded-2xl border-2 border-green-300 p-6 shadow-sm">
// // //       {/* Header */}
// // //       <div className="flex justify-between items-start mb-4">
// // //         <div className="flex-1">
// // //           <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
// // //           {/* <p className="text-gray-600 text-sm">{project.location}</p> */}
// // //           {project.inspector && (
// // //             <p className="text-sm text-gray-500">{project.inspector}</p>
// // //           )}
// // //         </div>
// // //         {/* <StatusDropdown status={project.status} /> */}
// // //       </div>

// // //       {/* Status Counts Grid */}
// // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 mb-6">
// // //         {/* SOCM Status Counts */}
// // //         {project.socm && (
// // //           <StatusCountDiv
// // //             title="SOCM"
// // //             statusCounts={project.socm}
// // //             type="socm"
// // //           />
// // //         )}

// // //         {/* NCR Status Counts */}
// // //         {project.ncr && (
// // //           <StatusCountDiv title="NCR" statusCounts={project.ncr} type="ncr" />
// // //         )}

// // //         {/* WIR Status Counts */}
// // //         {project.wir && (
// // //           <StatusCountDiv title="WIR" statusCounts={project.wir} type="wir" />
// // //         )}

// // //         {/* MIR Status Counts */}
// // //         {project.mir && (
// // //           <StatusCountDiv title="MIR" statusCounts={project.mir} type="mir" />
// // //         )}

// // //         {/* MAR Status Counts */}
// // //         {project.mar && (
// // //           <StatusCountDiv title="MAR" statusCounts={project.mar} type="mar" />
// // //         )}
// // //       </div>

// // //       {/* Bottom Section - Additional Info */}
// // //       <div className="border-t pt-4">
// // //         <div className="grid grid-cols-2 gap-4">
// // //           {/* Trainings */}
// // //           {project.trainings && (
// // //             <div className="text-center">
// // //               <div className="text-xs font-medium text-gray-600 mb-1">
// // //                 Trainings
// // //               </div>
// // //               <div className="text-lg font-bold text-gray-900">
// // //                 {project.trainings.sessions || 0}
// // //               </div>
// // //               <div className="text-xs text-gray-500">
// // //                 {project.trainings.hours || 0} hours
// // //               </div>
// // //             </div>
// // //           )}

// // //           {/* Quality Alerts */}
// // //           <div className="text-center">
// // //             <div className="text-xs font-medium text-gray-600 mb-1">
// // //               Quality Alerts
// // //             </div>
// // //             <div className="text-lg font-bold text-blue-600">
// // //               {project.qualityAlerts || 0}
// // //             </div>
// // //             <div className="text-xs text-gray-500">Total</div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ProjectCard;
// // import React from "react";

// // const ProjectCard = ({ project }) => {
// //   const getStatusColor = (status) => {
// //     switch (status.toLowerCase()) {
// //       case "open":
// //         return "bg-yellow-200 text-yellow-800";
// //       case "completed":
// //         return "bg-green-200 text-green-800";
// //       default:
// //         return "bg-gray-200 text-gray-800";
// //     }
// //   };

// //   const StatusCountDiv = ({ title, statusCounts, type }) => {
// //     const getStatusKeys = () => {
// //       switch (type) {
// //         case "wir":
// //         case "mir":
// //           return ["pending", "approved", "rejected", "hold"];
// //         case "mar":
// //           return ["Pending", "Under Review", "Approved", "Rejected", "On Hold"];
// //         default: // socm, ncr
// //           return ["Pending", "Submitted", "Reassigned", "Completed"];
// //       }
// //     };

// //     const getStatusColor = (status, count) => {
// //       if (count === 0) return "text-gray-400";

// //       switch (status.toLowerCase()) {
// //         case "pending":
// //           return "text-orange-600";
// //         case "submitted":
// //           return "text-blue-600";
// //         case "approved":
// //         case "completed":
// //           return "text-green-600";
// //         case "rejected":
// //           return "text-red-600";
// //         case "hold":
// //         case "on hold":
// //           return "text-yellow-600";
// //         case "reassigned":
// //           return "text-purple-600";
// //         case "under review":
// //           return "text-indigo-600";
// //         default:
// //           return "text-gray-600";
// //       }
// //     };

// //     const statusKeys = getStatusKeys();

// //     return (
// //       <div className="bg-gray-50 rounded-xl p-4 border hover:shadow-sm transition">
// //         <div className="text-sm font-semibold text-gray-800 mb-3 border-b pb-1 uppercase tracking-wide">
// //           {title}
// //         </div>
// //         <div className="space-y-1.5">
// //           {statusKeys.map((status) => {
// //             const count = statusCounts[status] || 0;
// //             return (
// //               <div key={status} className="flex justify-between items-center">
// //                 <span className="text-xs text-gray-600 capitalize">
// //                   {status.replace(/([A-Z])/g, " $1").trim()}
// //                 </span>
// //                 <span
// //                   className={`text-sm font-semibold ${getStatusColor(
// //                     status,
// //                     count
// //                   )}`}
// //                 >
// //                   {count}
// //                 </span>
// //               </div>
// //             );
// //           })}
// //         </div>
// //         <div className="mt-3 pt-2 border-t border-gray-200">
// //           <div className="flex justify-between items-center">
// //             <span className="text-xs font-medium text-gray-700">Total</span>
// //             <span className="text-sm font-bold text-gray-900">
// //               {Object.values(statusCounts).reduce(
// //                 (sum, count) => sum + count,
// //                 0
// //               )}
// //             </span>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   };

// //   return (
// //     <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md hover:shadow-lg transition">
// //       {/* Header */}
// //       <div className="flex justify-between items-start mb-5">
// //         <div className="flex-1">
// //           <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
// //           {project.inspector && (
// //             <p className="text-sm text-gray-500 mt-1">{project.inspector}</p>
// //           )}
// //         </div>
// //       </div>

// //       {/* Status Counts Grid */}
// //       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4 mb-6">
// //         {project.socm && (
// //           <StatusCountDiv
// //             title="SOCM"
// //             statusCounts={project.socm}
// //             type="socm"
// //           />
// //         )}
// //         {project.ncr && (
// //           <StatusCountDiv title="NCR" statusCounts={project.ncr} type="ncr" />
// //         )}
// //         {project.wir && (
// //           <StatusCountDiv title="WIR" statusCounts={project.wir} type="wir" />
// //         )}
// //         {project.mir && (
// //           <StatusCountDiv title="MIR" statusCounts={project.mir} type="mir" />
// //         )}
// //         {project.mar && (
// //           <StatusCountDiv title="MAR" statusCounts={project.mar} type="mar" />
// //         )}
// //       </div>

// //       {/* Bottom Section - Additional Info */}
// //       <div className="border-t pt-4 grid grid-cols-2 gap-4">
// //         {/* Trainings */}
// //         {project.trainings && (
// //           <div className="bg-gray-50 rounded-lg p-3 text-center shadow-sm">
// //             <div className="text-xs font-medium text-gray-600 mb-1 uppercase">
// //               Trainings
// //             </div>
// //             <div className="text-xl font-bold text-gray-900">
// //               {project.trainings.sessions || 0}
// //             </div>
// //             <div className="text-xs text-gray-500">
// //               {project.trainings.hours || 0} hours
// //             </div>
// //           </div>
// //         )}

// //         {/* Quality Alerts */}
// //         <div className="bg-gray-50 rounded-lg p-3 text-center shadow-sm">
// //           <div className="text-xs font-medium text-gray-600 mb-1 uppercase">
// //             Quality Alerts
// //           </div>
// //           <div className="text-xl font-bold text-blue-600">
// //             {project.qualityAlerts || 0}
// //           </div>
// //           <div className="text-xs text-gray-500">Total</div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProjectCard;
// import React from "react";

// const ProjectCard = ({ project }) => {
//   const getStatusColor = (status) => {
//     switch (status.toLowerCase()) {
//       case "open":
//         return "bg-yellow-200 text-yellow-800";
//       case "completed":
//         return "bg-green-200 text-green-800";
//       default:
//         return "bg-gray-200 text-gray-800";
//     }
//   };

//   const StatusCountDiv = ({ title, statusCounts, type }) => {
//     const getStatusKeys = () => {
//       switch (type) {
//         case "wir":
//         case "mir":
//           return ["pending", "approved", "rejected", "hold"];
//         case "mar":
//           return ["Pending", "Under Review", "Approved", "Rejected", "On Hold"];
//         default: // socm, ncr
//           return ["Pending", "Submitted", "Reassigned", "Completed"];
//       }
//     };

//     const getStatusColor = (status, count) => {
//       if (count === 0) return "text-slate-300";

//       switch (status.toLowerCase()) {
//         case "pending":
//           return "text-amber-500 bg-amber-50";
//         case "submitted":
//           return "text-sky-500 bg-sky-50";
//         case "approved":
//         case "completed":
//           return "text-emerald-500 bg-emerald-50";
//         case "rejected":
//           return "text-rose-500 bg-rose-50";
//         case "hold":
//         case "on hold":
//           return "text-orange-500 bg-orange-50";
//         case "reassigned":
//           return "text-violet-500 bg-violet-50";
//         case "under review":
//           return "text-indigo-500 bg-indigo-50";
//         default:
//           return "text-slate-500 bg-slate-50";
//       }
//     };

//     const statusKeys = getStatusKeys();
//     const totalCount = Object.values(statusCounts).reduce(
//       (sum, count) => sum + count,
//       0
//     );

//     return (
//       <div className="relative overflow-hidden">
//         {/* Gradient background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 opacity-80"></div>

//         <div className="relative backdrop-blur-sm border border-slate-200/60 rounded-2xl p-5 hover:border-slate-300/80 transition-all duration-300 hover:scale-[1.02] shadow-sm hover:shadow-lg">
//           {/* Header with icon */}
//           <div className="flex items-center gap-3 mb-4">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
//               {title}
//             </div>
//             <div>
//               <h4 className="font-bold text-slate-800 text-base">{title}</h4>
//               <p className="text-xs text-slate-500">Status Overview</p>
//             </div>
//           </div>

//           {/* Status items as pills */}
//           <div className="space-y-2.5 mb-4">
//             {statusKeys.map((status) => {
//               const count = statusCounts[status] || 0;
//               const colorClass = getStatusColor(status, count);

//               return (
//                 <div
//                   key={status}
//                   className="flex items-center justify-between group"
//                 >
//                   <div className="flex items-center gap-2">
//                     <div
//                       className={`w-2 h-2 rounded-full ${
//                         count > 0 ? colorClass.split(" ")[1] : "bg-slate-200"
//                       }`}
//                     ></div>
//                     <span className="text-sm text-slate-600 capitalize font-medium">
//                       {status.replace(/([A-Z])/g, " $1").trim()}
//                     </span>
//                   </div>
//                   <div
//                     className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
//                       count > 0 ? colorClass : "text-slate-300 bg-slate-100"
//                     }`}
//                   >
//                     {count}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Total with progress bar */}
//           <div className="pt-3 border-t border-slate-200/60">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
//                 Total Items
//               </span>
//               <span className="text-lg font-bold text-slate-800">
//                 {totalCount}
//               </span>
//             </div>
//             <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
//               <div
//                 className="h-full bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full transition-all duration-500"
//                 style={{ width: `${Math.min((totalCount / 50) * 100, 100)}%` }}
//               ></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="group relative">
//       {/* Animated background gradient */}
//       <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>

//       <div className="relative bg-white backdrop-blur-xl border border-slate-200/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
//         {/* Decorative top border */}
//         <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

//         <div className="p-8">
//           {/* Header Section */}
//           <div className="mb-8">
//             <div className="flex items-start justify-between mb-4">
//               <div className="flex-1">
//                 <div className="flex items-center gap-3 mb-2">
//                   <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
//                     <svg
//                       className="w-6 h-6 text-white"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
//                       />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-slate-800 leading-tight">
//                       {project.name}
//                     </h3>
//                     {project.inspector && (
//                       <p className="text-sm text-slate-500 font-medium mt-1">
//                         Inspector: {project.inspector}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg"></div>
//                 <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
//                   Active
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Status Counts Grid */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//             {project.socm && (
//               <StatusCountDiv
//                 title="SOCM"
//                 statusCounts={project.socm}
//                 type="socm"
//               />
//             )}
//             {project.ncr && (
//               <StatusCountDiv
//                 title="NCR"
//                 statusCounts={project.ncr}
//                 type="ncr"
//               />
//             )}
//             {project.wir && (
//               <StatusCountDiv
//                 title="WIR"
//                 statusCounts={project.wir}
//                 type="wir"
//               />
//             )}
//             {project.mir && (
//               <StatusCountDiv
//                 title="MIR"
//                 statusCounts={project.mir}
//                 type="mir"
//               />
//             )}
//             {project.mar && (
//               <StatusCountDiv
//                 title="MAR"
//                 statusCounts={project.mar}
//                 type="mar"
//               />
//             )}
//           </div>

//           {/* Bottom Section - Metrics Cards */}
//           <div className="grid grid-cols-2 gap-4">
//             {/* Trainings */}
//             {project.trainings && (
//               <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 p-5 border border-blue-200/50 hover:shadow-lg transition-all duration-300">
//                 <div className="absolute top-0 right-0 w-20 h-20 bg-blue-400/10 rounded-full -translate-y-4 translate-x-4"></div>
//                 <div className="relative">
//                   <div className="flex items-center gap-2 mb-3">
//                     <svg
//                       className="w-5 h-5 text-blue-600"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                       />
//                     </svg>
//                     <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
//                       Training Sessions
//                     </span>
//                   </div>
//                   <div className="text-2xl font-bold text-blue-800 mb-1">
//                     {project.trainings.sessions || 0}
//                   </div>
//                   <div className="text-xs text-blue-600 font-medium">
//                     {project.trainings.hours || 0} hours completed
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Quality Alerts */}
//             <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 to-pink-100 p-5 border border-rose-200/50 hover:shadow-lg transition-all duration-300">
//               <div className="absolute top-0 right-0 w-20 h-20 bg-rose-400/10 rounded-full -translate-y-4 translate-x-4"></div>
//               <div className="relative">
//                 <div className="flex items-center gap-2 mb-3">
//                   <svg
//                     className="w-5 h-5 text-rose-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
//                     />
//                   </svg>
//                   <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
//                     Quality Alerts
//                   </span>
//                 </div>
//                 <div className="text-2xl font-bold text-rose-800 mb-1">
//                   {project.qualityAlerts || 0}
//                 </div>
//                 <div className="text-xs text-rose-600 font-medium">
//                   Total notifications
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;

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
