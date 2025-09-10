// import React, { useState } from "react";
// import {
//   ArrowLeft,
//   Calendar,
//   Image as ImageIcon,
//   User,
//   Users,
//   Clock,
//   Activity,
//   Target,
//   BookOpen,
// } from "lucide-react";
// import ImageModal from "../CONCRETE/components/ImageModal";

// const TrainingDetail = ({ trainingData, onBack }) => {
//   const [imageModalData, setImageModalData] = useState({
//     isOpen: false,
//     images: [],
//     title: "",
//     currentIndex: 0,
//   });
//   console.log({ trainingData });

//   const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
//   const completeUrl = `${imageUrl}/training/`;

//   if (!trainingData) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-500">Training not found</p>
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

//   // Image modal handlers
//   const handleImageClick = (image, title) => {
//     if (image) {
//       setImageModalData({
//         isOpen: true,
//         images: [image],
//         title,
//         currentIndex: 0,
//       });
//     }
//   };

//   const closeImageModal = () => {
//     setImageModalData({
//       isOpen: false,
//       images: [],
//       title: "",
//       currentIndex: 0,
//     });
//   };

//   const handleNextImage = () => {
//     setImageModalData((prev) => ({
//       ...prev,
//       currentIndex: (prev.currentIndex + 1) % prev.images.length,
//     }));
//   };

//   const handlePrevImage = () => {
//     setImageModalData((prev) => ({
//       ...prev,
//       currentIndex:
//         prev.currentIndex === 0
//           ? prev.images.length - 1
//           : prev.currentIndex - 1,
//     }));
//   };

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
//                   <label className="text-sm font-medium text-gray-600">
//                     Training Title
//                   </label>
//                   <p className="text-gray-900 mt-1 text-lg font-medium">
//                     {trainingData?.title}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Description
//                   </label>
//                   <p className="text-gray-900 mt-1 leading-relaxed">
//                     {trainingData?.description}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Related Activity
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {trainingData?.activityName}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Timeline */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Clock className="w-5 h-5" />
//                 Training Timeline
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Training Date
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(trainingData?.trainingDate)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Duration
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {trainingData?.duration || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Created Date
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDate(trainingData?.createdAt)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Created Time
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {formatDateTime(trainingData?.createdAt)}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Training Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <BookOpen className="w-5 h-5" />
//                 Training Details
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Trainer Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {trainingData?.trainerName || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Number of Trainees
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {trainingData?.traineeCount || 0}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Activity Information */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Activity className="w-5 h-5" />
//                 Activity Details
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Activity Name
//                   </label>
//                   <p className="text-gray-900 mt-1">
//                     {trainingData?.activityName || "Not specified"}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     Activity ID
//                   </label>
//                   <p className="text-gray-900 mt-1 font-mono text-sm">
//                     {trainingData?.activityId || "Not specified"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Summary */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                 <Target className="w-5 h-5" />
//                 Summary
//               </h2>
//               <div className="space-y-3">
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Has Image:</span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {trainingData?.image ? "Yes" : "No"}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Trainer:</span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {trainingData?.trainerName || "N/A"}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Trainees:</span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {trainingData?.traineeCount || 0}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Activity:</span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {trainingData?.activityName || "N/A"}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Created:</span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {formatDate(trainingData?.createdAt)}
//                   </span>
//                 </div>
//                 <div>
//                   <span className="text-sm text-gray-600 block mb-2">
//                     Description Length:
//                   </span>
//                   <span className="text-sm font-medium text-gray-900">
//                     {trainingData?.description?.length || 0} characters
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Image Modal */}
//       <ImageModal
//         isOpen={imageModalData.isOpen}
//         images={imageModalData.images}
//         title={imageModalData.title}
//         currentIndex={imageModalData.currentIndex}
//         onClose={closeImageModal}
//         onNext={handleNextImage}
//         onPrev={handlePrevImage}
//         baseUrl={completeUrl}
//       />
//     </div>
//   );
// };

// export default TrainingDetail;
import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  User,
  Users,
  Clock,
  Activity,
  Target,
  BookOpen,
} from "lucide-react";
import ImageModal from "../CONCRETE/components/ImageModal";

const TrainingDetail = ({ trainingData, onBack }) => {
  const [imageModalData, setImageModalData] = useState({
    isOpen: false,
    images: [],
    title: "",
    currentIndex: 0,
  });

  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/trainingRecord/`;

  if (!trainingData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Training not found</p>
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

  // Image modal handlers
  const handleImageClick = (images, title) => {
    if (images && images.length > 0) {
      // If it's a single image (string), convert to array
      const imageArray = Array.isArray(images) ? images : [images];
      setImageModalData({
        isOpen: true,
        images: imageArray,
        title,
        currentIndex: 0,
      });
    }
  };

  const closeImageModal = () => {
    setImageModalData({
      isOpen: false,
      images: [],
      title: "",
      currentIndex: 0,
    });
  };

  const handleNextImage = () => {
    setImageModalData((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
  };

  const handlePrevImage = () => {
    setImageModalData((prev) => ({
      ...prev,
      currentIndex:
        prev.currentIndex === 0
          ? prev.images.length - 1
          : prev.currentIndex - 1,
    }));
  };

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
                  <label className="text-sm font-medium text-gray-600">
                    Training Title
                  </label>
                  <p className="text-gray-900 mt-1 text-lg font-medium">
                    {trainingData?.title}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Description
                  </label>
                  <p className="text-gray-900 mt-1 leading-relaxed">
                    {trainingData?.description}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Related Activity
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.activityName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Training Timeline
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Training Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(trainingData?.trainingDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Duration
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.duration || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(trainingData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created Time
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDateTime(trainingData?.createdAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Contractor Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Contractor Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contractor Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.contractor[0]?.contractorId?.name ||
                      "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contributor Count
                  </label>
                  <p className="text-gray-900 mt-1 font-mono text-sm">
                    {trainingData?.contractor[0]?.contributorCount ||
                      "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Training Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Training Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Trainer Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.trainerName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Number of Participants
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.totalParticipants || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Activity Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Activity Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {trainingData?.activityName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity ID
                  </label>
                  <p className="text-gray-900 mt-1 font-mono text-sm">
                    {trainingData?.activityId || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Has Images:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {trainingData?.trainingImages?.length > 0
                      ? `Yes (${trainingData.trainingImages.length})`
                      : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Total Participants:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {trainingData?.totalParticipants || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Contributors:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {trainingData?.totalContributor || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Contractors:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {trainingData?.contractor?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Activity:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {trainingData?.activityName || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Training Date:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(trainingData?.trainingDate)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Created:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(trainingData?.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Training Images */}
            {trainingData?.trainingImages?.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Training Images
                </h2>
                <div className="space-y-4">
                  <button
                    onClick={() =>
                      handleImageClick(
                        trainingData.trainingImages,
                        trainingData.title
                      )
                    }
                    className="text-blue-600 hover:text-blue-800 font-medium underline flex items-center gap-2"
                  >
                    <ImageIcon className="w-4 h-4" />
                    View All Images ({trainingData.trainingImages.length})
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={imageModalData.isOpen}
        images={imageModalData.images}
        title={imageModalData.title}
        currentIndex={imageModalData.currentIndex}
        onClose={closeImageModal}
        onNext={handleNextImage}
        onPrev={handlePrevImage}
        baseUrl={completeUrl}
      />
    </div>
  );
};

export default TrainingDetail;
