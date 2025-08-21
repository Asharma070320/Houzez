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
} from "lucide-react";
import { useSocmContext } from "./SocmContext";
import { toast } from "react-hot-toast";

const SocmDetail = () => {
  const { projectId, socmId } = useParams();
  const navigate = useNavigate();
  const { getSocm, loading, error } = useSocmContext();

  const [socmData, setSocmData] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  console.log({ socmData });
  console.log(socmData);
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
    navigate(`/report/${projectId}/socm`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "major":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "in progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "resubmitted":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "closed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const isVideoFile = (fileName) => {
    const videoExtensions = [".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm"];
    return videoExtensions.some((ext) => fileName?.toLowerCase().includes(ext));
  };

  const parseComments = (commentString) => {
    if (!commentString) return [];
    return commentString.split("$$#$$").filter((comment) => comment.trim());
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading SOCM details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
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

  if (!socmData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">SOCM not found</p>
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

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleBack}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-3">
                    {socmData.socmNumber}
                    {socmData.isNcr && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                        NCR
                      </span>
                    )}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    {socmData.projectId?.name || "Project Details"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(
                    socmData.severity
                  )}`}
                >
                  {socmData.severity}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    socmData.socmStatus
                  )}`}
                >
                  {socmData.socmStatus}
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
                    Element Name
                  </label>

                  <p className="text-gray-900 mt-1">
                    {socmData?.elementName || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Defect
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.defectId?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.categoryId?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Sub-Category
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.subCategoryId?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Activity
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.activityId?.name ||
                      socmData.activityId?.activityName ||
                      "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Amount to Hold
                  </label>
                  <p className="text-gray-900 mt-1">
                    ${socmData.amountToHold || "0"}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Tower/Building
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.locationId?.towerName || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Floor/Level
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.subLocationId?.floorName || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Personnel Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Personnel
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contractor
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.contractorId?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Sub-Contractor
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.subContractorId?.firstName || "N/A"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector
                  </label>
                  <p className="text-gray-900 mt-1">
                    {socmData.inspectorId?.firstName || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Issue Types */}
            {/* <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Issue Types
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      socmData.issueType?.workmanShip
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <span
                    className={
                      socmData.issueType?.workmanShip
                        ? "text-green-700"
                        : "text-gray-500"
                    }
                  >
                    Workmanship
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      socmData.issueType?.material
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <span
                    className={
                      socmData.issueType?.material
                        ? "text-green-700"
                        : "text-gray-500"
                    }
                  >
                    Material
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      socmData.issueType?.designDeviation
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <span
                    className={
                      socmData.issueType?.designDeviation
                        ? "text-green-700"
                        : "text-gray-500"
                    }
                  >
                    Design Deviation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      socmData.issueType?.method
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <span
                    className={
                      socmData.issueType?.method
                        ? "text-green-700"
                        : "text-gray-500"
                    }
                  >
                    Method
                  </span>
                </div>
              </div>
            </div> */}

            {/* Defect Media */}
            {/* {socmData.defect && socmData.defect.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Defect Evidence
                </h2>
                <div className="space-y-4">
                  {socmData.defect.map((defectItem, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          {isVideoFile(defectItem.fileName) ? (
                            <Video className="w-8 h-8 text-purple-500" />
                          ) : (
                            <ImageIcon className="w-8 h-8 text-blue-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {defectItem.fileName}
                          </h3>
                          {defectItem.comment && (
                            <div className="mt-2">
                              <h4 className="text-sm font-medium text-gray-600 mb-1">
                                Comments:
                              </h4>
                              <div className="space-y-1">
                                {parseComments(defectItem.comment).map(
                                  (comment, commentIndex) => (
                                    <p
                                      key={commentIndex}
                                      className="text-sm text-gray-700 bg-gray-50 p-2 rounded"
                                    >
                                      {comment}
                                    </p>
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
            )} */}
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
                    Observation Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(socmData.observationDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Target Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(socmData.targetDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Created
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(socmData.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(socmData.updatedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Updates */}
            {/* {socmData.reassignedUpdates &&
              socmData.reassignedUpdates.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Progress Updates
                  </h2>
                  <div className="space-y-4">
                    {socmData.reassignedUpdates.map((update, index) => (
                      <div
                        key={index}
                        className="border-l-2 border-blue-200 pl-4"
                      >
                        <div className="text-sm text-gray-500">
                          {formatDate(update.reassignedDate)}
                        </div>
                        {update.remark && (
                          <p className="text-gray-900 mt-1">{update.remark}</p>
                        )}
                        {update.costOfRepair && (
                          <p className="text-sm text-gray-600 mt-1">
                            Cost of Repair: ${update.costOfRepair}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )} */}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl"
            >
              ✕
            </button>
            {/* Add image display logic here if needed */}
          </div>
        </div>
      )}
    </div>
  );
};

export default SocmDetail;
