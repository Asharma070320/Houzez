import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Image as ImageIcon,
  Building,
  User,
  FileText,
  Clock,
} from "lucide-react";
import ImageModal from "../CONCRETE/components/ImageModal";

const QualityIssueDetail = ({ qualityIssueData, onBack }) => {
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/qualityIssue/`;

  // Image Modal states
  const [imageModalData, setImageModalData] = useState({
    isOpen: false,
    images: [],
    title: "",
    currentIndex: 0,
  });

  // Handle photos click
  const handlePhotosClick = (photos, title) => {
    setImageModalData({
      isOpen: true,
      images: photos,
      title,
      currentIndex: 0,
    });
  };

  // Image modal handlers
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
    return new Date(dateString).toLocaleDateString();
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  if (!qualityIssueData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Quality issue data not found</p>
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Back to List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-4xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              title="Back to List"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Quality Issue Details
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Project: {qualityIssueData.projectName}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Basic Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Issue Information
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start">
                  <FileText className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Issue Description
                    </p>
                    <p className="text-gray-900 mt-1">
                      {qualityIssueData.issues || "No description provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Building className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Project Name
                    </p>
                    <p className="text-gray-900 mt-1">
                      {qualityIssueData.projectName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Location
                    </p>
                    <p className="text-gray-900 mt-1">
                      {qualityIssueData.googleLocation?.address ||
                        "Location not specified"}
                    </p>
                    {qualityIssueData.googleLocation?.lat &&
                      qualityIssueData.googleLocation?.long && (
                        <p className="text-sm text-gray-500 mt-1">
                          Coordinates: {qualityIssueData.googleLocation.lat},{" "}
                          {qualityIssueData.googleLocation.long}
                        </p>
                      )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Created Date
                    </p>
                    <p className="text-gray-900 mt-1">
                      {formatDateTime(qualityIssueData.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Last Updated
                    </p>
                    <p className="text-gray-900 mt-1">
                      {formatDateTime(qualityIssueData.updatedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <ImageIcon className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">Photos</p>
                    {qualityIssueData.photos &&
                    qualityIssueData.photos.length > 0 ? (
                      <button
                        onClick={() =>
                          handlePhotosClick(
                            qualityIssueData.photos,
                            `Quality Issue Photos`
                          )
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium underline mt-1"
                      >
                        View {qualityIssueData.photoCount} photos
                      </button>
                    ) : (
                      <p className="text-gray-900 mt-1">No photos available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Photos Grid Preview */}
          {qualityIssueData.photos && qualityIssueData.photos.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Photo Preview ({qualityIssueData.photoCount} photos)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {qualityIssueData.photos.slice(0, 8).map((photo, index) => (
                  <div
                    key={index}
                    className="relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() =>
                      handlePhotosClick(
                        qualityIssueData.photos,
                        `Quality Issue Photos`
                      )
                    }
                  >
                    <img
                      src={
                        photo.startsWith("http")
                          ? photo
                          : `${completeUrl}${photo}`
                      }
                      alt={`Quality Issue Photo ${index + 1}`}
                      className="w-full h-24 sm:h-32 object-cover hover:opacity-90 transition-opacity"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/200/128";
                      }}
                    />
                    <div className="absolute top-1 left-1 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                      {index + 1}
                    </div>
                  </div>
                ))}
                {qualityIssueData.photos.length > 8 && (
                  <div
                    className="relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer bg-gray-100 flex items-center justify-center"
                    onClick={() =>
                      handlePhotosClick(
                        qualityIssueData.photos,
                        `Quality Issue Photos`
                      )
                    }
                  >
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-1" />
                      <p className="text-sm text-gray-600">
                        +{qualityIssueData.photos.length - 8} more
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Map Link (if coordinates available) */}
          {qualityIssueData.googleLocation?.lat &&
            qualityIssueData.googleLocation?.long && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Location Map
                </h2>
                <div className="space-y-3">
                  <p className="text-gray-600">
                    Address: {qualityIssueData.googleLocation.address}
                  </p>
                  <a
                    href={`https://www.google.com/maps?q=${qualityIssueData.googleLocation.lat},${qualityIssueData.googleLocation.long}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            )}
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

export default QualityIssueDetail;
