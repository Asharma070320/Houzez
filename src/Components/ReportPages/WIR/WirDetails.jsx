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
} from "lucide-react";
import { useWirContext } from "./WirContext";
import { useLocation, useNavigate, useParams } from "react-router";

const WirDetail = () => {
  const location = useLocation();
  const wirData = location.state?.wir;
  const { projectId } = useParams();
  console.log({ wirData }, "wir in details");
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Wir/`;
  const handleBack = () => {
    navigate(`/qms/${projectId}/wir`);
  };
  if (!wirData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">WIR not found</p>
          <button
            onClick={handleBack}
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
                {/* <button
                  onClick={handleBack}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button> */}
                <div>
                  <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-3">
                    {wirData?.wirNo}
                  </h1>
                  <p className="text-gray-600 mt-1">Work Inspection Report</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    wirData?.inspectorStatus
                  )}`}
                >
                  {wirData?.inspectorStatus}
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
                    WIR Number
                  </label>
                  <p className="text-gray-900 mt-1">{wirData?.wirNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    WIR Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(wirData?.wirDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Drawing Number
                  </label>
                  <p className="text-gray-900 mt-1">{wirData?.drawingNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Drawing Revision No.
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.drawingRevisionNo}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Visiting Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDateTime(wirData?.visitingDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Status
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.inspectorStatus}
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
                  {wirData?.description || "No description provided"}
                </p>
              </div>
            </div>

            {/* Inspection Images */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Inspection Images ({wirData?.inspectionImages?.length || 0})
              </h2>
              <div className="space-y-4">
                {wirData?.inspectionImages &&
                wirData?.inspectionImages.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {wirData?.inspectionImages.map((image, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-2"
                      >
                        <img
                          src={`${completeUrl}${image}`}
                          alt={`Inspection ${index + 1}`}
                          className="w-full h-48 object-cover rounded cursor-pointer hover:opacity-80"
                          onClick={() => setSelectedImageIndex(image)}
                          onError={(e) => {
                            e.target.src = "/api/placeholder/300/192";
                          }}
                        />
                        <p className="text-center text-sm text-gray-600 mt-2">
                          Image {index + 1}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No inspection images found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Signature */}
            {wirData?.signatureImage && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <PenTool className="w-5 h-5" />
                  Signature
                </h2>
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <img
                    src={`${completeUrl}${wirData?.signatureImage}`}
                    alt="Signature"
                    className="max-w-64 h-32 object-contain mx-auto border border-gray-300 rounded bg-white cursor-pointer hover:opacity-80"
                    onClick={() =>
                      setSelectedImageIndex(wirData?.signatureImage)
                    }
                    onError={(e) => {
                      e.target.src = "/api/placeholder/256/128";
                    }}
                  />
                </div>
              </div>
            )}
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
                    {formatDate(wirData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(wirData?.updatedAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Visiting Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDateTime(wirData?.visitingDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Tower Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.locationName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Floor Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.subLocationName || "Not specified"}
                  </p>
                </div>
                {/* <div>
                  <label className="text-sm font-medium text-gray-600">
                    Floor Layout Component
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.floorLayoutComponent || "Not specified"}
                  </p>
                </div> */}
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
                    {wirData?.categoryName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Sub Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.subCategoryName || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.activityName || "Not specified"}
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
                    {wirData?.inspectorName
                      ? `${wirData.inspectorName}`.trim()
                      : "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.inspectorEmail || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Status
                  </label>
                  <div className="mt-1">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                        wirData?.inspectorStatus
                      )}`}
                    >
                      {wirData?.inspectorStatus}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contributor Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.contributorName
                      ? `${wirData.contributorName} `.trim()
                      : "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contributor Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {wirData?.contributorEmail || "Not specified"}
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
                  <span className="text-sm text-gray-600">
                    Inspection Images:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {wirData?.inspectionImages?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Has Signature:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {wirData?.signatureImage ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Inspector Data:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {wirData?.inspectorData?.length || 0} items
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
              src={`${completeUrl}${selectedImageIndex}`}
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

export default WirDetail;
