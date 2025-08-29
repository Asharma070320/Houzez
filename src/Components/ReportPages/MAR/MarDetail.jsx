import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  MapPin,
  FileText,
  User,
  Activity,
  Layers,
  PenTool,
  Eye,
  Building,
  Clock,
  CheckCircle,
} from "lucide-react";

const MarDetail = ({ marData, onBack }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Mar/`;

  if (!marData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">MAR not found</p>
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

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      case "under review":
        return "bg-blue-100 text-blue-800 border-blue-200";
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
                    {marData?.marNo}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Material Approval Request
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    marData?.status
                  )}`}
                >
                  {marData?.status}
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
                    MAR Number
                  </label>
                  <p className="text-gray-900 mt-1">{marData?.marNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Format Number
                  </label>
                  <p className="text-gray-900 mt-1">{marData?.formatNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    MAR Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(marData?.marDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Closing Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(marData?.closingDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Days Taken
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.daysTaken} days
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Status
                  </label>
                  <p className="text-gray-900 mt-1">{marData?.status}</p>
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
                  {marData?.description || "No description provided"}
                </p>
              </div>
            </div>

            {/* Remarks */}
            {marData?.remarks && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <PenTool className="w-5 h-5" />
                  Remarks
                </h2>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-gray-900 whitespace-pre-wrap">
                    {marData?.remarks}
                  </p>
                </div>
              </div>
            )}

            {/* Photos */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Photos ({marData?.photos?.length || 0})
              </h2>
              <div className="space-y-4">
                {marData?.photos && marData?.photos.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {marData?.photos.map((photo, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-2"
                      >
                        <img
                          src={
                            photo.startsWith("http")
                              ? photo
                              : `${completeUrl}${photo}`
                          }
                          alt={`Photo ${index + 1}`}
                          className="w-full h-48 object-cover rounded cursor-pointer hover:opacity-80"
                          onClick={() => setSelectedImageIndex(photo)}
                          onError={(e) => {
                            e.target.src = "/api/placeholder/300/192";
                          }}
                        />
                        <p className="text-center text-sm text-gray-600 mt-2">
                          Photo {index + 1}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No photos found</p>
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
                    {formatDate(marData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(marData?.updatedAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    MAR Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(marData?.marDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Closing Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(marData?.closingDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* Category Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Category Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.category?.name || "Not specified"}
                  </p>
                  {marData?.category?.description && (
                    <p className="text-gray-600 text-sm mt-1">
                      {marData?.category?.description}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Sub Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.subcategory?.name || "Not specified"}
                  </p>
                  {marData?.subcategory?.description && (
                    <p className="text-gray-600 text-sm mt-1">
                      {marData?.subcategory?.description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Material Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building className="w-5 h-5" />
                Material Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Material Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.material?.name || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Material Description
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.material?.description || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Materials & Type
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.material?.materialsAndType || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Inspector Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Inspector Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.inspector?.firstName}{" "}
                    {marData?.inspector?.lastName || ""}
                    {!marData?.inspector?.firstName && "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.inspector?.email || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Phone
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.inspector?.phone || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Job Title
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.inspector?.jobTitle || "Not specified"}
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
                    {marData?.project?.name || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Location Code
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.project?.locationCode || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Project Type
                  </label>
                  <p className="text-gray-900 mt-1 capitalize">
                    {marData?.project?.projectType || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Address
                  </label>
                  <p className="text-gray-900 mt-1">
                    {marData?.project?.location?.address || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Photos:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {marData?.photos?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Days Taken:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {marData?.daysTaken || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Has Remarks:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {marData?.remarks ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Inspector Assigned:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {marData?.inspector?.firstName ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImageIndex && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl z-10 bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
            <img
              src={
                selectedImageIndex.startsWith("http")
                  ? selectedImageIndex
                  : `${completeUrl}${selectedImageIndex}`
              }
              alt="Full size view"
              className="max-w-full max-h-full object-contain rounded"
              onError={(e) => {
                e.target.src = "/api/placeholder/800/600";
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MarDetail;
