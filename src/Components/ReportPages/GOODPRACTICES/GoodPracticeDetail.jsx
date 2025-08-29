import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  FileText,
  User,
  Activity,
  BookOpen,
  Target,
  Clock,
} from "lucide-react";
import ImageModal from "../CONCRETE/components/ImageModal";

const GoodPracticeDetail = ({ goodPracticeData, onBack }) => {
  const [imageModalData, setImageModalData] = useState({
    isOpen: false,
    images: [],
    title: "",
    currentIndex: 0,
  });

  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/goodpractice/`;

  if (!goodPracticeData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Good practice not found</p>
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
  const handleImageClick = (image, title) => {
    if (image) {
      setImageModalData({
        isOpen: true,
        images: [image],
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
                    Title
                  </label>
                  <p className="text-gray-900 mt-1 text-lg font-medium">
                    {goodPracticeData?.title}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Description
                  </label>
                  <p className="text-gray-900 mt-1 leading-relaxed">
                    {goodPracticeData?.description}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Related Activity
                  </label>
                  <p className="text-gray-900 mt-1">
                    {goodPracticeData?.activityName}
                  </p>
                </div>
              </div>
            </div>

            {/* Image Section */}
            {/* {goodPracticeData?.image && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Practice Image
                </h2>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-2 inline-block">
                    <img
                      src={
                        goodPracticeData.image.startsWith("http")
                          ? goodPracticeData.image
                          : `${completeUrl}${goodPracticeData.image}`
                      }
                      alt={goodPracticeData.title}
                      className="w-full max-w-lg h-64 object-cover rounded cursor-pointer hover:opacity-80"
                      onClick={() =>
                        handleImageClick(
                          goodPracticeData.image,
                          goodPracticeData.title
                        )
                      }
                      onError={(e) => {
                        e.target.src = "/api/placeholder/400/256";
                      }}
                    />
                    <p className="text-center text-sm text-gray-600 mt-2">
                      Click to view full size
                    </p>
                  </div>
                </div>
              </div>
            )} */}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Timeline
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(goodPracticeData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created Time
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDateTime(goodPracticeData?.createdAt)}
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
                    {goodPracticeData?.activityName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity ID
                  </label>
                  <p className="text-gray-900 mt-1 font-mono text-sm">
                    {goodPracticeData?.activityId || "Not specified"}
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
                  <span className="text-sm text-gray-600">Has Image:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {goodPracticeData?.image ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Activity:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {goodPracticeData?.activityName || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Created:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(goodPracticeData?.createdAt)}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-600 block mb-2">
                    Description Length:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {goodPracticeData?.description?.length || 0} characters
                  </span>
                </div>
              </div>
            </div>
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

export default GoodPracticeDetail;
