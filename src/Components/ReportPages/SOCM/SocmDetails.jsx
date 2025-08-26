// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Calendar,
//   MapPin,
//   User,
//   AlertTriangle,
//   FileText,
//   Image as ImageIcon,
//   Video,
//   Download,
//   ExternalLink,
// } from "lucide-react";
// import { useSocmContext } from "./SocmContext";
// import { toast } from "react-hot-toast";

// const SocmDetail = () => {
//   const { projectId, socmId } = useParams();
//   const navigate = useNavigate();
//   const { getSocm, loading, error } = useSocmContext();

//   const [socmData, setSocmData] = useState(null);
//   const [selectedImageIndex, setSelectedImageIndex] = useState(null);
//   console.log({ socmData });
//   console.log(socmData);
//   useEffect(() => {
//     const fetchSocmDetail = async () => {
//       if (socmId) {
//         const result = await getSocm(socmId);
//         if (result.success) {
//           setSocmData(result.data[0]);
//         } else {
//           toast.error(result.error);
//         }
//       }
//     };

//     fetchSocmDetail();
//   }, [socmId]);

//   const handleBack = () => {
//     navigate(`/qms/${projectId}/socm`);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   const getSeverityColor = (severity) => {
//     switch (severity?.toLowerCase()) {
//       case "low":
//         return "bg-green-100 text-green-800 border-green-200";
//       case "medium":
//         return "bg-yellow-100 text-yellow-800 border-yellow-200";
//       case "major":
//         return "bg-orange-100 text-orange-800 border-orange-200";
//       case "critical":
//         return "bg-red-100 text-red-800 border-red-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "pending":
//         return "bg-yellow-100 text-yellow-800 border-yellow-200";
//       case "in progress":
//         return "bg-blue-100 text-blue-800 border-blue-200";
//       case "completed":
//         return "bg-green-100 text-green-800 border-green-200";
//       case "resubmitted":
//         return "bg-purple-100 text-purple-800 border-purple-200";
//       case "closed":
//         return "bg-gray-100 text-gray-800 border-gray-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   const isVideoFile = (fileName) => {
//     const videoExtensions = [".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm"];
//     return videoExtensions.some((ext) => fileName?.toLowerCase().includes(ext));
//   };

//   const parseComments = (commentString) => {
//     if (!commentString) return [];
//     return commentString.split("$$#$$").filter((comment) => comment.trim());
//   };

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading SOCM details...</p>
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
//             onClick={handleBack}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!socmData) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-500">SOCM not found</p>
//           <button
//             onClick={handleBack}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-sm mb-6">
//           <div className="p-4 sm:p-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 <button
//                   onClick={handleBack}
//                   className="text-gray-500 hover:text-gray-700 p-1"
//                 >
//                   <ArrowLeft className="w-5 h-5" />
//                 </button>
//                 <div>
//                   <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-3">
//                     {socmData.socmNumber}
//                     {socmData.isNcr && (
//                       <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
//                         NCR
//                       </span>
//                     )}
//                   </h1>
//                   <p className="text-gray-600 mt-1">
//                     {socmData.projectId?.name || "Project Details"}
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(
//                     socmData.severity
//                   )}`}
//                 >
//                   {socmData.severity}
//                 </span>
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
//                     socmData.socmStatus
//                   )}`}
//                 >
//                   {socmData.socmStatus}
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
//                     Element Name
//                   </label>

//                   <p className="text-gray-900 mt-1">
//                     {socmData?.elementName || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Defect
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.defectId?.name || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Category
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.categoryId?.name || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Sub-Category
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.subCategoryId?.name || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Activity
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.activityId?.name ||
//                       socmData.activityId?.activityName ||
//                       "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Amount to Hold
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     ${socmData.amountToHold || "0"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Location Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <MapPin className="w-5 h-5" />
//                 Location Details
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Tower/Building
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.locationId?.towerName || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Floor/Level
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.subLocationId?.floorName || "N/A"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Personnel Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <User className="w-5 h-5" />
//                 Personnel
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Contractor
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.contractorId?.name || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Sub-Contractor
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.subContractorId?.firstName || "N/A"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Inspector
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {socmData.inspectorId?.firstName || "N/A"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Issue Types */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4">
//                 Issue Types
//               </h2>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       socmData.issueType?.workmanShip
//                         ? "bg-green-500"
//                         : "bg-gray-300"
//                     }`}
//                   ></div>
//                   <span
//                     className={
//                       socmData.issueType?.workmanShip
//                         ? "text-green-700"
//                         : "text-gray-500"
//                     }
//                   >
//                     Workmanship
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       socmData.issueType?.material
//                         ? "bg-green-500"
//                         : "bg-gray-300"
//                     }`}
//                   ></div>
//                   <span
//                     className={
//                       socmData.issueType?.material
//                         ? "text-green-700"
//                         : "text-gray-500"
//                     }
//                   >
//                     Material
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       socmData.issueType?.designDeviation
//                         ? "bg-green-500"
//                         : "bg-gray-300"
//                     }`}
//                   ></div>
//                   <span
//                     className={
//                       socmData.issueType?.designDeviation
//                         ? "text-green-700"
//                         : "text-gray-500"
//                     }
//                   >
//                     Design Deviation
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       socmData.issueType?.method
//                         ? "bg-green-500"
//                         : "bg-gray-300"
//                     }`}
//                   ></div>
//                   <span
//                     className={
//                       socmData.issueType?.method
//                         ? "text-green-700"
//                         : "text-gray-500"
//                     }
//                   >
//                     Method
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Defect Media */}
//             {socmData.defect && socmData.defect.length > 0 && (
//               <div className="bg-white rounded-lg shadow-sm p-6">
//                 <h2 className="text-lg font-semibold text-gray-900 mb-4">
//                   Defect Evidence
//                 </h2>
//                 <div className="space-y-4">
//                   {socmData.defect.map((defectItem, index) => (
//                     <div
//                       key={index}
//                       className="border border-gray-200 rounded-lg p-4"
//                     >
//                       <div className="flex items-start gap-4">
//                         <div className="flex-shrink-0">
//                           {isVideoFile(defectItem.fileName) ? (
//                             <Video className="w-8 h-8 text-purple-500" />
//                           ) : (
//                             <ImageIcon className="w-8 h-8 text-blue-500" />
//                           )}
//                         </div>
//                         <div className="flex-1">
//                           <h3 className="font-medium text-gray-900">
//                             {defectItem.fileName}
//                           </h3>
//                           {defectItem.comment && (
//                             <div className="mt-2">
//                               <h4 className="text-sm font-medium text-gray-600 mb-1">
//                                 Comments:
//                               </h4>
//                               <div className="space-y-1">
//                                 {parseComments(defectItem.comment).map(
//                                   (comment, commentIndex) => (
//                                     <p
//                                       key={commentIndex}
//                                       className="text-sm text-gray-700 bg-gray-50 p-2 rounded"
//                                     >
//                                       {comment}
//                                     </p>
//                                   )
//                                 )}
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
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
//                     Observation Date
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(socmData.observationDate)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Target Date
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(socmData.targetDate)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Created
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(socmData.createdAt)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Last Updated
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(socmData.updatedAt)}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Progress Updates */}
//             {socmData.reassignedUpdates &&
//               socmData.reassignedUpdates.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-sm p-6">
//                   <h2 className="text-lg font-semibold text-gray-900 mb-4">
//                     Progress Updates
//                   </h2>
//                   <div className="space-y-4">
//                     {socmData.reassignedUpdates.map((update, index) => (
//                       <div
//                         key={index}
//                         className="border-l-2 border-blue-200 pl-4"
//                       >
//                         <div className="text-sm text-gray-500">
//                           {formatDate(update.reassignedDate)}
//                         </div>
//                         {update.remark && (
//                           <p className="text-gray-900 mt-1">{update.remark}</p>
//                         )}
//                         {update.costOfRepair && (
//                           <p className="text-sm text-gray-600 mt-1">
//                             Cost of Repair: ${update.costOfRepair}
//                           </p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//           </div>
//         </div>
//       </div>

//       {/* Image Modal */}
//       {selectedImageIndex !== null && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
//           <div className="relative max-w-4xl max-h-full">
//             <button
//               onClick={() => setSelectedImageIndex(null)}
//               className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl"
//             >
//               ✕
//             </button>
//             {/* Add image display logic here if needed */}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SocmDetail;

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  User,
  AlertTriangle,
  FileText,
  Image as ImageIcon,
  Video,
  Download,
  ExternalLink,
  Building,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Users,
  Tag,
  Layers,
  Activity,
  MessageSquare,
  History,
  Info,
  Play,
  Share2,
  IndianRupee,
} from "lucide-react";
import { useSocmContext } from "./SocmContext";

// Mock data structure based on your API response
// const mockSocmData = {
//   _id: "68a46b021b669f656d97dbb6",
//   socmNumber: "SOCM-001",
//   projectId: {
//     name: "New Construction Pro5",
//     locationCode: "NC-101",
//     location: {
//       address: "123 Main Street, Downtown",
//       latitude: 28.7041,
//       longitude: 77.1025,
//     },
//     zipcode: "110001",
//     projectType: "commercial",
//     status: "active",
//   },
//   observationDate: "2025-08-19T00:00:00.000Z",
//   locationId: {
//     structure: "component-5",
//     towerName: "TOWER IMG",
//     floors: 10,
//   },
//   subLocationId: {
//     structure: "floor-8",
//     floorName: "floor-8",
//   },
//   categoryId: {
//     name: "Structural Works",
//     color: "#55353d",
//   },
//   subCategoryId: {
//     name: "Shuttering works",
//     color: "#325cae",
//   },
//   activityId: {
//     activityName: "Shuttering",
//     name: "Shuttering",
//   },
//   elementName: "test",
//   defectId: {
//     name: "Alignment/ Line Issue",
//     videoLink: "https://www.youtube.com/watch?v=usH06OP-Tto",
//     issueType: "Workmanship",
//     severity: "Major",
//   },
//   defect: [
//     {
//       fileName: "image_with_points_1755605738494.png",
//       comment: "ffg$$#$$cfg$$#$$fggg",
//     },
//   ],
//   contractorId: {
//     name: "Martha Contractor",
//     email: "sam.doe@example.com",
//     phone: "8888888888",
//   },
//   subContractorId: {
//     firstName: "aman",
//     email: "aman@gmail.com",
//     phone: 9876543214,
//     role: "contributor",
//   },
//   inspectorId: {
//     firstName: "Tech Nove Inspector",
//     email: "tninspectornew@gmail.com",
//     phone: 8273838387,
//     role: "inspector",
//   },
//   targetDate: "2025-08-19T00:00:00.000Z",
//   amountToHold: "500",
//   isNcr: true,
//   severity: "Major",
//   socmStatus: "Reassigned",
//   issueType: {
//     workmanShip: true,
//     material: false,
//     designDeviation: false,
//     method: false,
//   },
//   reassignedUpdates: [
//     {
//       assignedTo: "689d94679028e557090997d0",
//       reassignedReason: "Test\nfhfjf",
//       remark: "vsvsvv",
//       costOfRepair: "558",
//       reassignedDate: "2025-08-19T12:16:02.518Z",
//     },
//     {
//       assignedTo: "689d89f19028e55709096c65",
//       reassignedReason: "Test Rejection",
//       reassignedDate: "2025-08-20T12:17:52.117Z",
//     },
//   ],
//   createdAt: "2025-08-19T12:16:02.524Z",
//   updatedAt: "2025-08-20T12:26:00.057Z",
// };

const EnhancedSocmDetail = () => {
  const { projectId, socmId } = useParams();
  const navigate = useNavigate();
  const { getSocm, loading, error } = useSocmContext();
  // Using mock data for demonstration
  const [socmData, setSocmData] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchSocmDetail = async () => {
      if (socmId) {
        const result = await getSocm(socmId);
        if (result.success) {
          setSocmData(result.data[0]);
        } else {
          toast.error(result.error);
        }
      }
    };

    fetchSocmDetail();
  }, [socmId]);

  const handleBack = () => {
    navigate(`/qms/${projectId}/socm`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDateOnly = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: "bg-green-100 text-green-800 border-green-200",
      medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
      major: "bg-orange-100 text-orange-800 border-orange-200",
      critical: "bg-red-100 text-red-800 border-red-200",
    };
    return (
      colors[severity?.toLowerCase()] ||
      "bg-gray-100 text-gray-800 border-gray-200"
    );
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      "in progress": "bg-blue-100 text-blue-800 border-blue-200",
      completed: "bg-green-100 text-green-800 border-green-200",
      reassigned: "bg-purple-100 text-purple-800 border-purple-200",
      closed: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return (
      colors[status?.toLowerCase()] ||
      "bg-gray-100 text-gray-800 border-gray-200"
    );
  };

  const isVideoFile = (fileName) => {
    const videoExtensions = [".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm"];
    return videoExtensions.some((ext) => fileName?.toLowerCase().includes(ext));
  };

  const parseComments = (commentString) => {
    if (!commentString) return [];
    return commentString.split("$$#$$").filter((comment) => comment.trim());
  };

  const getIssueTypeCount = () => {
    const types = socmData?.issueType || {};
    return Object.values(types).filter(Boolean).length;
  };

  const getDaysOverdue = () => {
    if (!socmData?.targetDate) return null;
    const target = new Date(socmData.targetDate);
    const today = new Date();
    const diffTime = today - target;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : null;
  };

  if (!socmData) {
    return (
      <div className="bg-gray-50 min-h-screen p-4 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">SOCM not found</p>
          <button
            onClick={handleBack}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const overdueDays = getDaysOverdue();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            {/* Navigation */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Back to SOCMs</span>
              </button>
              <div className="text-sm text-gray-500">
                {socmData.projectId?.name} / SOCMs / {socmData.socmNumber}
              </div>
            </div>

            {/* Header Content */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {socmData.socmNumber}
                  </h1>
                  {socmData.isNcr && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-200">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      NCR
                    </span>
                  )}
                </div>
                <p className="text-lg text-gray-600 mb-4">
                  {socmData.elementName}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    {socmData.locationId?.towerName} -{" "}
                    {socmData.subLocationId?.floorName}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Created {formatDateOnly(socmData.createdAt)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Activity className="w-4 h-4" />
                    {socmData.categoryId?.name}
                  </div>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-4 py-2 rounded-lg text-sm font-medium border ${getSeverityColor(
                      socmData.severity
                    )}`}
                  >
                    {socmData.severity} Severity
                  </span>
                  <span
                    className={`px-4 py-2 rounded-lg text-sm font-medium border ${getStatusColor(
                      socmData.socmStatus
                    )}`}
                  >
                    {socmData.socmStatus}
                  </span>
                </div>
                {overdueDays && (
                  <span className="px-4 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-700 border border-red-200">
                    {overdueDays} days overdue
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "overview", label: "Overview", icon: Info },
                { id: "media", label: "Evidence", icon: ImageIcon },
                { id: "timeline", label: "Timeline", icon: History },
                { id: "personnel", label: "Personnel", icon: Users },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Project Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <Building className="w-5 h-5 text-blue-500" />
                    Project Information
                  </h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Project Name
                        </label>
                        <p className="text-lg font-medium text-gray-900 mt-1">
                          {socmData.projectId?.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Location Code
                        </label>
                        <p className="text-gray-900 mt-1 font-mono">
                          {socmData.projectId?.locationCode}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Project Type
                        </label>
                        <span className="inline-block mt-1 ml-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize">
                          {socmData.projectId?.projectType}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Address
                        </label>
                        <p className="text-gray-900 mt-1">
                          {socmData.projectId?.location?.address}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Zip Code
                        </label>
                        <p className="text-gray-900 mt-1">
                          {socmData.projectId?.zipcode}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Coordinates
                        </label>
                        <p className="text-gray-900 mt-1 font-mono text-sm">
                          {socmData.projectId?.location?.latitude},{" "}
                          {socmData.projectId?.location?.longitude}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Issue Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    Issue Details
                  </h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Defect Type
                        </label>
                        <p className="text-lg font-medium text-gray-900 mt-1">
                          {socmData.defectId?.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Category
                        </label>
                        <div className="mt-1 flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{
                              backgroundColor: socmData.categoryId?.color,
                            }}
                          ></div>
                          <span className="font-medium text-gray-900">
                            {socmData.categoryId?.name}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Sub-Category
                        </label>
                        <div className="mt-1 flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{
                              backgroundColor: socmData.subCategoryId?.color,
                            }}
                          ></div>
                          <span className="font-medium text-gray-900">
                            {socmData.subCategoryId?.name}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Activity
                        </label>
                        <p className="text-lg font-medium text-gray-900 mt-1">
                          {socmData.activityId?.activityName ||
                            socmData.activityId?.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Element Name
                        </label>
                        <p className="text-gray-900 mt-1">
                          {socmData.elementName}
                        </p>
                      </div>
                      {socmData.defectId?.videoLink && (
                        <div>
                          <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            Reference Video
                          </label>
                          <a
                            href={socmData.defectId.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 pl-5 inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            <Play className="w-4 h-4" />
                            Watch Video
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Issue Types */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <label className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3 block">
                      Issue Classification ({getIssueTypeCount()} types)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        {
                          key: "workmanShip",
                          label: "Workmanship",
                          icon: "🔨",
                        },
                        { key: "material", label: "Material", icon: "📦" },
                        {
                          key: "designDeviation",
                          label: "Design Deviation",
                          icon: "📐",
                        },
                        { key: "method", label: "Method", icon: "⚙️" },
                      ].map(({ key, label, icon }) => (
                        <div
                          key={key}
                          className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                            socmData.issueType?.[key]
                              ? "bg-green-50 border-green-200 text-green-800"
                              : "bg-gray-50 border-gray-200 text-gray-500"
                          }`}
                        >
                          <span className="text-lg">{icon}</span>
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                socmData.issueType?.[key]
                                  ? "bg-green-500"
                                  : "bg-gray-300"
                              }`}
                            ></div>
                            <span className="font-medium text-sm">{label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    Location Details
                  </h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Building className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block">
                        Tower/Building
                      </label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {socmData.locationId?.towerName}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {socmData.locationId?.floors} floors
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Layers className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block">
                        Floor/Level
                      </label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {socmData.subLocationId?.floorName}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Structure: {socmData.subLocationId?.structure}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Tag className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <label className="text-sm font-medium text-gray-500 uppercase tracking-wide block">
                        Element
                      </label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {socmData.elementName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Key Metrics */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Key Metrics
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-5 h-5 text-yellow-600" />
                      <span className="font-medium text-gray-700">
                        Amount to Hold
                      </span>
                    </div>
                    <span className="text-xl font-bold text-yellow-700">
                      ₹{socmData.amountToHold || "0"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <History className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-700">Updates</span>
                    </div>
                    <span className="text-xl font-bold text-blue-700">
                      {socmData.reassignedUpdates?.length || 0}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-gray-700">
                        Evidence Files
                      </span>
                    </div>
                    <span className="text-xl font-bold text-purple-700">
                      {socmData.defect?.length || 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* Timeline Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-500" />
                    Timeline Summary
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Observed</span>
                    <span className="font-medium text-gray-900">
                      {formatDateOnly(socmData.observationDate)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Target Date</span>
                    <span
                      className={`font-medium ${
                        overdueDays ? "text-red-600" : "text-gray-900"
                      }`}
                    >
                      {formatDateOnly(socmData.targetDate)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Created</span>
                    <span className="font-medium text-gray-900">
                      {formatDateOnly(socmData.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Last Updated</span>
                    <span className="font-medium text-gray-900">
                      {formatDateOnly(socmData.updatedAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "media" && (
          <div className="space-y-8">
            {/* Evidence Files */}
            {socmData.defect && socmData.defect.length > 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-blue-500" />
                    Defect Evidence ({socmData.defect.length} files)
                  </h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {socmData.defect.map((defectItem, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <div
                              className={`p-3 rounded-lg ${
                                isVideoFile(defectItem.fileName)
                                  ? "bg-purple-100"
                                  : "bg-blue-100"
                              }`}
                            >
                              {isVideoFile(defectItem.fileName) ? (
                                <Video className="w-8 h-8 text-purple-600" />
                              ) : (
                                <ImageIcon className="w-8 h-8 text-blue-600" />
                              )}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2">
                              {defectItem.fileName}
                            </h3>
                            <div className="flex items-center gap-2 mb-3">
                              <span
                                className={`px-2 py-1 rounded text-xs font-medium ${
                                  isVideoFile(defectItem.fileName)
                                    ? "bg-purple-100 text-purple-800"
                                    : "bg-blue-100 text-blue-800"
                                }`}
                              >
                                {isVideoFile(defectItem.fileName)
                                  ? "Video"
                                  : "Image"}
                              </span>
                              <button className="text-blue-600 hover:text-blue-800 transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="text-gray-600 hover:text-gray-800 transition-colors">
                                <Download className="w-4 h-4" />
                              </button>
                            </div>

                            {defectItem.comment && (
                              <div>
                                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                                  <MessageSquare className="w-4 h-4" />
                                  Comments (
                                  {parseComments(defectItem.comment).length})
                                </h4>
                                <div className="space-y-2">
                                  {parseComments(defectItem.comment).map(
                                    (comment, commentIndex) => (
                                      <div
                                        key={commentIndex}
                                        className="bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500"
                                      >
                                        <p className="text-sm text-gray-700">
                                          {comment}
                                        </p>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Evidence Files
                </h3>
                <p className="text-gray-500">
                  No images or videos have been uploaded for this SOCM.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="space-y-8">
            {/* Progress Updates Timeline */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <History className="w-5 h-5 text-indigo-500" />
                  Progress Timeline ({socmData.reassignedUpdates?.length ||
                    0}{" "}
                  updates)
                </h2>
              </div>
              <div className="p-6">
                {socmData.reassignedUpdates &&
                socmData.reassignedUpdates.length > 0 ? (
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                    <div className="space-y-8">
                      {socmData.reassignedUpdates.map((update, index) => (
                        <div
                          key={index}
                          className="relative flex items-start gap-6"
                        >
                          {/* Timeline node */}
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center relative z-10">
                            <span className="text-white font-bold text-sm">
                              {index + 1}
                            </span>
                          </div>

                          {/* Update content */}
                          <div className="flex-1 bg-gray-50 rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="font-semibold text-gray-900">
                                Update #{index + 1}
                              </h3>
                              <span className="text-sm text-gray-500">
                                {formatDate(update.reassignedDate)}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {update.reassignedReason && (
                                <div>
                                  <label className="text-sm font-medium text-gray-600">
                                    Reason
                                  </label>
                                  <p className="text-gray-900 mt-1 whitespace-pre-line">
                                    {update.reassignedReason}
                                  </p>
                                </div>
                              )}
                              {update.remark && (
                                <div>
                                  <label className="text-sm font-medium text-gray-600">
                                    Remarks
                                  </label>
                                  <p className="text-gray-900 mt-1">
                                    {update.remark}
                                  </p>
                                </div>
                              )}
                              {update.costOfRepair && (
                                <div>
                                  <label className="text-sm font-medium text-gray-600">
                                    Cost of Repair
                                  </label>
                                  <p className="text-green-700 font-semibold mt-1">
                                    ${update.costOfRepair}
                                  </p>
                                </div>
                              )}
                              {update.assignedTo && (
                                <div>
                                  <label className="text-sm font-medium text-gray-600">
                                    Assigned To
                                  </label>
                                  <p className="text-gray-900 mt-1 font-mono text-sm">
                                    {update.assignedTo}
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Photos */}
                            {/* {(update.reassignedIssuePhoto?.length > 0 ||
                              update.coorectivePhoto?.length > 0) && (
                              <div className="mt-4 pt-4 border-t border-gray-200">
                                <label className="text-sm font-medium text-gray-600 mb-2 block">
                                  Attached Photos
                                </label>
                                <div className="flex flex-wrap gap-2">
                                  {update.reassignedIssuePhoto?.map(
                                    (photo, photoIndex) => (
                                      <span
                                        key={photoIndex}
                                        className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs"
                                      >
                                        Issue Photo {photoIndex + 1}
                                      </span>
                                    )
                                  )}
                                  {update.coorectivePhoto?.map(
                                    (photo, photoIndex) => (
                                      <span
                                        key={photoIndex}
                                        className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs"
                                      >
                                        Corrective Photo {photoIndex + 1}
                                      </span>
                                    )
                                  )}
                                </div>
                              </div>
                            )} */}
                            {(update.reassignedIssuePhoto?.length > 0 ||
                              update.coorectivePhoto?.length > 0) && (
                              <div className="mt-4 pt-4 border-t border-gray-200">
                                <label className="text-sm font-medium text-gray-600 mb-2 block">
                                  Attached Photos
                                </label>
                                <div className="flex flex-wrap gap-4">
                                  {update.reassignedIssuePhoto?.map(
                                    (photo, photoIndex) => (
                                      <div
                                        key={photoIndex}
                                        className="flex flex-col items-center"
                                      >
                                        <img
                                          src={photo}
                                          alt={`Issue Photo ${photoIndex + 1}`}
                                          className="w-24 h-24 object-cover rounded border"
                                        />
                                        <span className="mt-1 text-xs text-red-600">
                                          Issue {photoIndex + 1}
                                        </span>
                                      </div>
                                    )
                                  )}

                                  {update.coorectivePhoto?.map(
                                    (photo, photoIndex) => (
                                      <div
                                        key={photoIndex}
                                        className="flex flex-col items-center"
                                      >
                                        <img
                                          src={photo}
                                          alt={`Corrective Photo ${
                                            photoIndex + 1
                                          }`}
                                          className="w-24 h-24 object-cover rounded border"
                                        />
                                        <span className="mt-1 text-xs text-green-600">
                                          Corrective {photoIndex + 1}
                                        </span>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Updates Yet
                    </h3>
                    <p className="text-gray-500">
                      This SOCM has no progress updates recorded.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "personnel" && (
          <div className="space-y-8">
            {/* Personnel Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Inspector */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-blue-500" />
                    Inspector
                  </h3>
                </div>
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User className="w-8 h-8 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">
                      {socmData.inspectorId?.firstName}
                    </h4>
                    <p className="text-sm text-gray-500 capitalize">
                      {socmData.inspectorId?.role}
                    </p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Email:</span>
                      <span className="text-gray-900">
                        {socmData.inspectorId?.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Phone:</span>
                      <span className="text-gray-900">
                        {socmData.inspectorId?.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contractor */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Building className="w-5 h-5 text-green-500" />
                    Contractor
                  </h3>
                </div>
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">
                      {socmData.contractorId?.name}
                    </h4>
                    <p className="text-sm text-gray-500">Primary Contractor</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Email:</span>
                      <span className="text-gray-900">
                        {socmData.contractorId?.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Phone:</span>
                      <span className="text-gray-900">
                        {socmData.contractorId?.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sub-Contractor */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-500" />
                    Sub-Contractor
                  </h3>
                </div>
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User className="w-8 h-8 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">
                      {socmData.subContractorId?.firstName}
                    </h4>
                    <p className="text-sm text-gray-500 capitalize">
                      {socmData.subContractorId?.role}
                    </p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Email:</span>
                      <span className="text-gray-900">
                        {socmData.subContractorId?.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Phone:</span>
                      <span className="text-gray-900">
                        {socmData.subContractorId?.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full bg-white rounded-lg">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {socmData.defect[selectedImageIndex]?.fileName}
              </h3>
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4">
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Image preview would appear here
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    File: {socmData.defect[selectedImageIndex]?.fileName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedSocmDetail;
