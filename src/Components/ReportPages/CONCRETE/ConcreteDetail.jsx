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
  Package,
  TestTube,
  Target,
} from "lucide-react";
import ImageModal from "./components/ImageModal";

const ConcreteDetail = ({ concreteData, onBack }) => {
  const [imageModalData, setImageModalData] = useState({
    isOpen: false,
    images: [],
    title: "",
    currentIndex: 0,
  });

  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/concrete/`;

  if (!concreteData) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Concrete report not found</p>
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
  const handleImageClick = (images, title, index = 0) => {
    setImageModalData({
      isOpen: true,
      images,
      title,
      currentIndex: index,
    });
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

  const getStatusColor = (concrete) => {
    const completedCubes =
      concrete.cubes?.filter((cube) => cube.completed).length || 0;
    const totalCubes = concrete.cubesNo || 0;

    if (completedCubes === 0) {
      return "bg-red-100 text-red-800 border-red-200";
    } else if (completedCubes === totalCubes) {
      return "bg-green-100 text-green-800 border-green-200";
    } else {
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  const getStatusText = (concrete) => {
    const completedCubes =
      concrete.cubes?.filter((cube) => cube.completed).length || 0;
    const totalCubes = concrete.cubesNo || 0;

    if (completedCubes === 0) {
      return "Not Started";
    } else if (completedCubes === totalCubes) {
      return "Completed";
    } else {
      return `${completedCubes}/${totalCubes} Complete`;
    }
  };

  const completedCubes =
    concreteData.cubes?.filter((cube) => cube.completed).length || 0;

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
                    Concrete {concreteData?.serialNo}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Grade {concreteData?.grade} -{" "}
                    {formatDate(concreteData?.concreteDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    concreteData
                  )}`}
                >
                  {getStatusText(concreteData)}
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Serial Number
                  </label>
                  <p className="text-gray-900 mt-1">{concreteData?.serialNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Grade
                  </label>
                  <p className="text-gray-900 mt-1">{concreteData?.grade}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Concrete Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(concreteData?.concreteDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Concrete Quantity
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.concreteQty} m³
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Number of Cubes
                  </label>
                  <p className="text-gray-900 mt-1">{concreteData?.cubesNo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Completed Cubes
                  </label>
                  <p className="text-gray-900 mt-1">
                    {completedCubes}/{concreteData?.cubesNo}
                  </p>
                </div>
              </div>
            </div>

            {/* Cubes Details */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <TestTube className="w-5 h-5" />
                Cube Test Results
              </h2>
              <div className="space-y-4">
                {concreteData?.cubes && concreteData?.cubes.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {concreteData?.cubes.map((cube, index) => (
                      <div
                        key={cube._id || index}
                        className={`border rounded-lg p-4 ${
                          cube.completed
                            ? "border-green-200 bg-green-50"
                            : "border-gray-200 bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-medium text-gray-900">
                              Cube {index + 1}
                              {cube.completed && (
                                <CheckCircle className="w-4 h-4 text-green-600 inline ml-2" />
                              )}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {cube.serialNo || "No serial number"}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              cube.completed
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {cube.completed ? "Completed" : "Pending"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <label className="text-gray-600 font-medium">
                              Test Date
                            </label>
                            <p className="text-gray-900 mt-1">
                              {formatDate(cube.date)}
                            </p>
                          </div>
                          <div>
                            <label className="text-gray-600 font-medium">
                              Day Strength
                            </label>
                            <p className="text-gray-900 mt-1">
                              {cube.dayStrength || "N/A"} days
                            </p>
                          </div>
                          <div>
                            <label className="text-gray-600 font-medium">
                              Result
                            </label>
                            <p className="text-gray-900 mt-1">
                              {cube.result || "No result"}
                            </p>
                          </div>
                        </div>

                        {/* Cube Image */}
                        {cube.image && (
                          <div className="mt-4">
                            <label className="text-gray-600 font-medium text-sm">
                              Test Image
                            </label>
                            <div className="mt-2">
                              <img
                                src={
                                  cube.image.startsWith("http")
                                    ? cube.image
                                    : `${completeUrl}${cube.image}`
                                }
                                alt={`Cube ${index + 1} test result`}
                                className="w-32 h-32 object-cover rounded cursor-pointer hover:opacity-80 border border-gray-200"
                                onClick={() =>
                                  handleImageClick(
                                    [cube.image],
                                    `Cube ${index + 1} Test Result`
                                  )
                                }
                                onError={(e) => {
                                  e.target.src = "/api/placeholder/128/128";
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <TestTube className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No cube test data available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Photos ({concreteData?.photos?.length || 0})
              </h2>
              <div className="space-y-4">
                {concreteData?.photos && concreteData?.photos.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {concreteData?.photos.map((photo, index) => (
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
                          onClick={() =>
                            handleImageClick(
                              concreteData.photos,
                              `Concrete ${concreteData.serialNo} Photos`,
                              index
                            )
                          }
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
                    {formatDate(concreteData?.createdAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Last Updated
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(concreteData?.updatedAt)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Concrete Date
                  </label>
                  <p className="text-gray-900 mt-1">
                    {formatDate(concreteData?.concreteDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* Test Progress */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Test Progress
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Cubes:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.cubesNo || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Completed:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {completedCubes}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pending:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {(concreteData?.cubesNo || 0) - completedCubes}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Progress:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.cubesNo > 0
                      ? (
                          (completedCubes / concreteData?.cubesNo) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{
                      width:
                        concreteData?.cubesNo > 0
                          ? `${(completedCubes / concreteData?.cubesNo) * 100}%`
                          : "0%",
                    }}
                  ></div>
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
                    {concreteData?.inspector?.firstName}{" "}
                    {concreteData?.inspector?.lastName || ""}
                    {!concreteData?.inspector?.firstName && "Not Assigned"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Email
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.inspector?.email || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Inspector Phone
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.inspector?.phone || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Job Title
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.inspector?.jobTitle || "Not specified"}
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
                    {concreteData?.project?.name || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Location Code
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.project?.locationCode || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Project Type
                  </label>
                  <p className="text-gray-900 mt-1 capitalize">
                    {concreteData?.project?.projectType || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Address
                  </label>
                  <p className="text-gray-900 mt-1">
                    {concreteData?.project?.location?.address ||
                      "Not specified"}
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
                  <span className="text-sm text-gray-600">Photos:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.photos?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Cubes:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.cubesNo || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Completed Tests:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {completedCubes}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Concrete Quantity:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.concreteQty || 0} m³
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Inspector Assigned:
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {concreteData?.inspector?.firstName ? "Yes" : "No"}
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

export default ConcreteDetail;
