import React, { useState } from "react";
import { X, Image as ImageIcon, ZoomIn, Users } from "lucide-react";

const TrainingImagesModal = ({
  isOpen,
  onClose,
  trainingImages,
  attendanceImage,
  trainingNumber,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Training/`;

  if (!isOpen) return null;

  const handleImageClick = (image) => {
    setSelectedImageIndex(image);
  };

  const closeImageViewer = () => {
    setSelectedImageIndex(null);
  };

  // Combine training images and attendance image
  const allImages = [];

  // Add attendance image first if it exists
  if (attendanceImage) {
    allImages.push({
      image: attendanceImage,
      type: "attendance",
      label: "Attendance Image",
    });
  }

  // Add training images
  if (trainingImages && trainingImages.length > 0) {
    trainingImages.forEach((image, index) => {
      allImages.push({
        image,
        type: "training",
        label: `Training Image ${index + 1}`,
      });
    });
  }

  console.log({ trainingImages, attendanceImage, allImages });

  return (
    <>
      <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Training Images - {trainingNumber}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="space-y-4">
              {allImages && allImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allImages.map((imageData, index) => (
                    <div
                      key={index}
                      className="relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow group"
                    >
                      <img
                        src={`${completeUrl}${imageData.image}`}
                        alt={imageData.label}
                        className="w-full h-48 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => handleImageClick(imageData.image)}
                        onError={(e) => {
                          e.target.src = "/api/placeholder/300/192";
                        }}
                      />

                      {/* Image type badge */}
                      <div className="absolute top-2 right-2">
                        {imageData.type === "attendance" ? (
                          <div className="bg-green-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            Attendance
                          </div>
                        ) : (
                          <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" />
                            Training
                          </div>
                        )}
                      </div>

                      {/* Image number */}
                      <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                        {index + 1}
                      </div>

                      {/* Image label */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs p-2">
                        {imageData.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    No training images found
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Images will appear here when they are uploaded
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600 space-y-1">
                <div>Total Images: {allImages.length}</div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    Attendance: {attendanceImage ? 1 : 0}
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    Training: {trainingImages ? trainingImages.length : 0}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Image Viewer */}
      {selectedImageIndex && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4">
          <div className="relative max-w-full max-h-full">
            <button
              onClick={closeImageViewer}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl z-10 bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <img
              src={`${completeUrl}${selectedImageIndex}`}
              alt="Full size training image"
              className="w-xl object-contain rounded"
              onError={(e) => {
                e.target.src = "/api/placeholder/800/600";
              }}
            />

            {/* Image info */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm">
              Click outside or press ✕ to close
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TrainingImagesModal;
