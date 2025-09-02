import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Calendar,
  Package,
  Building,
  User,
  FileText,
  Image as ImageIcon,
  Download,
  ExternalLink,
} from "lucide-react";
import { useMirContext } from "./MirContext";
import { useLocation, useNavigate, useParams } from "react-router";

const MirDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { projectId } = useParams();
  const mirData = location.state?.mir;
  console.log({ mirData }, "mir in detials");
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Mir/`;
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const handleBack = () => {
    navigate(`/qms/${projectId}/mir`);
  };
  if (!mirData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">MIR not found</p>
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

  const getMaterialByColor = (materialBy) => {
    switch (materialBy?.toLowerCase()) {
      case "contractor":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "client":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "vendor":
        return "bg-orange-100 text-orange-800 border-orange-200";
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
                    {mirData?.mirNo}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Material Inspection Report
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getMaterialByColor(
                    mirData?.materialBy
                  )}`}
                >
                  {mirData?.materialBy}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    mirData?.inspectorStatus
                  )}`}
                >
                  {mirData?.inspectorStatus}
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
                    MIR Number
                  </label>
                  <p className="text-gray-900 mt-1">{mirData?.mirNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Material Provided By
                  </label>
                  <p className="text-gray-900 mt-1">{mirData?.materialBy}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Supplier
                  </label>
                  <p className="text-gray-900 mt-1">{mirData?.supplier}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Source
                  </label>
                  <p className="text-gray-900 mt-1">{mirData?.source}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Invoice Number
                  </label>
                  <p className="text-gray-900 mt-1">{mirData?.invoiceNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Status
                  </label>
                  <p className="text-gray-900 mt-1">
                    {mirData?.inspectorStatus}
                  </p>
                </div>
              </div>
            </div>

            {/* Materials List */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Materials ({mirData?.material?.length || 0})
              </h2>
              <div className="space-y-4">
                {mirData?.material && mirData?.material.length > 0 ? (
                  mirData?.material.map((material, index) => (
                    <div
                      key={material?._id || index}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-start gap-4">
                        {/* Material Image */}
                        <div className="flex-shrink-0">
                          {material?.image ? (
                            <img
                              src={`${completeUrl}${material?.image}`}
                              alt="Material"
                              className="w-20 h-20 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80"
                              onClick={() =>
                                setSelectedImageIndex(material?.image)
                              }
                              onError={(e) => {
                                e.target.src = "/api/placeholder/80/80";
                              }}
                            />
                          ) : (
                            <div className="w-20 h-20 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                              <Package className="w-8 h-8 text-gray-400" />
                            </div>
                          )}
                        </div>

                        {/* Material Details */}
                        <div className="flex-1">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                Material ID
                              </label>
                              <p className="text-gray-900 mt-1 text-sm">
                                {material?.materialId || "N/A"}
                              </p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                Quantity
                              </label>
                              <p className="text-gray-900 mt-1 text-sm">
                                {material?.quantity || 0}
                              </p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-gray-600">
                                Unit
                              </label>
                              <p className="text-gray-900 mt-1 text-sm">
                                {material?.unit || "N/A"}
                              </p>
                            </div>
                          </div>

                          {/* Total Display */}
                          <div className="mt-3 p-3 bg-blue-50 rounded-md border border-blue-200">
                            <span className="text-sm font-medium text-blue-900">
                              Total: {material?.quantity} {material?.unit}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No materials found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Certificates */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Certificates & Documents
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-gray-900">
                      MTC Certificate
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    {mirData?.mtcCertificate}
                  </p>
                  {mirData?.mtcImage && (
                    <img
                      src={`${completeUrl}${mirData?.mtcImage}`}
                      alt="MTC Certificate"
                      className="w-full h-32 object-cover rounded border border-gray-200 cursor-pointer hover:opacity-80"
                      onClick={() => setSelectedImageIndex(mirData?.mtcImage)}
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/128";
                      }}
                    />
                  )}
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-green-500" />
                    <span className="font-medium text-gray-900">
                      TPC Certificate
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    {mirData?.tpcCertificate}
                  </p>
                  {mirData?.tpcImage && (
                    <img
                      src={`${completeUrl}${mirData?.tpcImage}`}
                      alt="TPC Certificate"
                      className="w-full h-32 object-cover rounded border border-gray-200 cursor-pointer hover:opacity-80"
                      onClick={() => setSelectedImageIndex(mirData?.tpcImage)}
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/128";
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Invoice Images */}
            {mirData?.invoiceImage && mirData?.invoiceImage.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Invoice Documents
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mirData?.invoiceImage.map((image, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-2"
                    >
                      <img
                        src={`${completeUrl}${image}`}
                        alt={`Invoice ${index + 1}`}
                        className="w-full h-48 object-cover rounded cursor-pointer hover:opacity-80"
                        onClick={() => setSelectedImageIndex(image)}
                        onError={(e) => {
                          e.target.src = "/api/placeholder/300/192";
                        }}
                      />
                      <p className="text-center text-sm text-gray-600 mt-2">
                        Invoice {index + 1}
                      </p>
                    </div>
                  ))}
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
                    {formatDate(mirData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(mirData?.updatedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Contributer Information */}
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
                    {mirData?.inspectorName || "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {mirData?.inspectorEmail || "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Status
                  </label>
                  <div className="mt-1">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                        mirData?.inspectorStatus
                      )}`}
                    >
                      {mirData?.inspectorStatus}
                    </span>
                  </div>
                </div>
                {mirData?.inspectorRemark && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Inspector Remarks
                    </label>
                    <p className="text-gray-900 mt-1 bg-gray-50 p-3 rounded-md">
                      {mirData?.inspectorRemark}
                    </p>
                  </div>
                )}
                {mirData?.inspectorSign && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Inspector Signature
                    </label>
                    <img
                      src={`${completeUrl}${mirData?.inspectorSign}`}
                      alt="Inspector Signature"
                      className="mt-2 w-full max-w-32 h-16 object-contain border border-gray-200 rounded"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/128/64";
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Contributor Details
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contributer Name
                  </label>
                  <p className="text-gray-900 mt-1">
                    {mirData?.contributorName || "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Contributor Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {mirData?.contributorEmail || "Not Assigned"}
                  </p>
                </div>

                {mirData?.contributorSign && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Contributor Signature
                    </label>
                    <img
                      src={`${completeUrl}${mirData?.contributorSign}`}
                      alt="Contributor Signature"
                      className="mt-2 w-full max-w-32 h-16 object-contain border border-gray-200 rounded"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/128/64";
                      }}
                    />
                  </div>
                )}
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
                    Total Materials:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {mirData?.material?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Invoice Images:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {mirData?.invoiceImage?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Has MTC:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {mirData?.mtcImage ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Has TPC:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {mirData?.tpcImage ? "Yes" : "No"}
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

export default MirDetail;
