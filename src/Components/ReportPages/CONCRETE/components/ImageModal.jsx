// import React from "react";
// import { Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

// const ImageModal = ({
//   isOpen,
//   images,
//   title,
//   currentIndex = 0,
//   onClose,
//   onNext,
//   onPrev,
//   baseUrl,
// }) => {
//   if (!isOpen) return null;

//   const handleKeyPress = (e) => {
//     if (e.key === "Escape") onClose();
//     if (e.key === "ArrowLeft" && onPrev) onPrev();
//     if (e.key === "ArrowRight" && onNext) onNext();
//   };

//   React.useEffect(() => {
//     if (isOpen) {
//       document.addEventListener("keydown", handleKeyPress);
//       document.body.style.overflow = "hidden";
//     }

//     return () => {
//       document.removeEventListener("keydown", handleKeyPress);
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen]);

//   const currentImage = images[currentIndex];
//   const hasMultipleImages = images.length > 1;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
//       {/* Header */}
//       <div className="absolute top-0 left-0 right-0 bg-black bg-opacity-50 p-4 z-10">
//         <div className="flex items-center justify-between text-white">
//           <h3 className="text-lg font-medium">
//             {title}{" "}
//             {hasMultipleImages && `(${currentIndex + 1}/${images.length})`}
//           </h3>
//           <button
//             onClick={onClose}
//             className="text-white hover:text-gray-300 p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-all"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>
//       </div>

//       {/* Navigation arrows for multiple images */}
//       {hasMultipleImages && currentIndex > 0 && (
//         <button
//           onClick={onPrev}
//           className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
//         >
//           <ChevronLeft className="w-6 h-6" />
//         </button>
//       )}

//       {hasMultipleImages && currentIndex < images.length - 1 && (
//         <button
//           onClick={onNext}
//           className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
//         >
//           <ChevronRight className="w-6 h-6" />
//         </button>
//       )}

//       {/* Image container */}
//       <div className="relative max-w-full max-h-full p-16">
//         {currentImage ? (
//           <img
//             src={
//               currentImage.startsWith("http")
//                 ? currentImage
//                 : `${baseUrl}${currentImage}`
//             }
//             alt={`${title} - Image ${currentIndex + 1}`}
//             className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
//             onError={(e) => {
//               e.target.src = "/api/placeholder/800/600";
//             }}
//           />
//         ) : (
//           <div className="flex flex-col items-center justify-center p-12 bg-white bg-opacity-10 rounded-lg">
//             <ImageIcon className="w-16 h-16 text-white text-opacity-50 mb-4" />
//             <p className="text-white text-opacity-70">No image available</p>
//           </div>
//         )}
//       </div>

//       {/* Bottom info */}
//       {hasMultipleImages && (
//         <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4">
//           <div className="flex justify-center">
//             <div className="flex space-x-2">
//               {images.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => onNext && onNext(index)}
//                   className={`w-3 h-3 rounded-full transition-all ${
//                     index === currentIndex
//                       ? "bg-white"
//                       : "bg-white bg-opacity-40 hover:bg-opacity-70"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Click outside to close */}
//       <div className="absolute inset-0 -z-10" onClick={onClose} />
//     </div>
//   );
// };

// export default ImageModal;

// // import React from "react";
// // import { Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

// // const ImageModal = ({
// //   isOpen,
// //   images,
// //   title,
// //   currentIndex = 0,
// //   onClose,
// //   onNext,
// //   onPrev,
// //   baseUrl = "",
// // }) => {
// //   if (!isOpen) return null;

// //   const handleKeyPress = (e) => {
// //     if (e.key === "Escape") onClose();
// //     if (e.key === "ArrowLeft" && onPrev) onPrev();
// //     if (e.key === "ArrowRight" && onNext) onNext();
// //   };

// //   React.useEffect(() => {
// //     if (isOpen) {
// //       document.addEventListener("keydown", handleKeyPress);
// //       document.body.style.overflow = "hidden";
// //     }

// //     return () => {
// //       document.removeEventListener("keydown", handleKeyPress);
// //       document.body.style.overflow = "unset";
// //     };
// //   }, [isOpen]);

// //   const currentImage = images[currentIndex];
// //   const hasMultipleImages = images.length > 1;

// //   return (
// //     <div className="fixed inset-0 bg-black/60 bg-opacity-75 flex items-center justify-center z-50 p-4">
// //       <div className="relative max-w-4xl max-h-full w-full">
// //         {/* Close button */}
// //         <button
// //           onClick={onClose}
// //           className="absolute top-4 right-4 text-white hover:text-gray-300 text-xl z-10 bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center"
// //         >
// //           <X className="w-5 h-5" />
// //         </button>

// //         {/* Navigation arrows for multiple images */}
// //         {hasMultipleImages && currentIndex > 0 && (
// //           <button
// //             onClick={onPrev}
// //             className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
// //           >
// //             <ChevronLeft className="w-6 h-6" />
// //           </button>
// //         )}

// //         {hasMultipleImages && currentIndex < images.length - 1 && (
// //           <button
// //             onClick={onNext}
// //             className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
// //           >
// //             <ChevronRight className="w-6 h-6" />
// //           </button>
// //         )}

// //         {/* Image container */}
// //         <div className="w-full h-full flex items-center justify-center">
// //           {currentImage ? (
// //             <img
// //               src={
// //                 currentImage.startsWith("http")
// //                   ? currentImage
// //                   : `${baseUrl}${currentImage}`
// //               }
// //               alt={`${title} - Image ${currentIndex + 1}`}
// //               className="max-w-full max-h-full object-contain rounded"
// //               onError={(e) => {
// //                 e.target.src = "/api/placeholder/800/600";
// //               }}
// //             />
// //           ) : (
// //             <div className="flex flex-col items-center justify-center p-12 bg-white bg-opacity-10 rounded-lg">
// //               <ImageIcon className="w-16 h-16 text-white text-opacity-50 mb-4" />
// //               <p className="text-white text-opacity-70">No image available</p>
// //             </div>
// //           )}
// //         </div>

// //         {/* Title and counter */}
// //         <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-md text-sm">
// //           {title}{" "}
// //           {hasMultipleImages && `(${currentIndex + 1}/${images.length})`}
// //         </div>

// //         {/* Bottom indicators for multiple images */}
// //         {hasMultipleImages && (
// //           <div className="absolute bottom-4 left-0 right-0">
// //             <div className="flex justify-center">
// //               <div className="flex space-x-2 bg-black bg-opacity-50 px-3 py-2 rounded-md">
// //                 {images.map((_, index) => (
// //                   <button
// //                     key={index}
// //                     onClick={() => {
// //                       if (index > currentIndex) {
// //                         const steps = index - currentIndex;
// //                         for (let i = 0; i < steps; i++) onNext();
// //                       } else if (index < currentIndex) {
// //                         const steps = currentIndex - index;
// //                         for (let i = 0; i < steps; i++) onPrev();
// //                       }
// //                     }}
// //                     className={`w-2 h-2 rounded-full transition-all ${
// //                       index === currentIndex
// //                         ? "bg-white"
// //                         : "bg-white bg-opacity-40 hover:bg-opacity-70"
// //                     }`}
// //                   />
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       {/* Click outside to close */}
// //       <div className="absolute inset-0 -z-10" onClick={onClose} />
// //     </div>
// //   );
// // };

// // export default ImageModal;

import React, { useState, useEffect } from "react";
import {
  X,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";

const ImageModal = ({
  isOpen,
  images,
  title,
  currentIndex = 0,
  onClose,
  baseUrl,
  showThumbnailGrid = true,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(currentIndex);
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "viewer"

  useEffect(() => {
    if (isOpen) {
      setSelectedImageIndex(currentIndex);
      setViewMode("grid");
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, currentIndex]);

  const handleKeyPress = (e) => {
    if (e.key === "Escape") {
      if (viewMode === "viewer") {
        setViewMode("grid");
      } else {
        onClose();
      }
    }
    if (e.key === "ArrowLeft" && viewMode === "viewer") handlePrev();
    if (e.key === "ArrowRight" && viewMode === "viewer") handleNext();
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyPress);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [isOpen, viewMode]);

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
    setViewMode("viewer");
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const closeImageViewer = () => {
    setViewMode("grid");
  };

  if (!isOpen) return null;

  const currentImage = images[selectedImageIndex];
  const hasMultipleImages = images.length > 1;

  // Full screen image viewer
  if (viewMode === "viewer") {
    return (
      <div className="fixed inset-0 bg-black/60 bg-opacity-90 flex items-center justify-center z-50">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 bg-black/60 bg-opacity-50 p-4 z-10">
          <div className="flex items-center justify-between text-white">
            <h3 className="text-lg font-medium">
              {title}{" "}
              {hasMultipleImages &&
                `(${selectedImageIndex + 1}/${images.length})`}
            </h3>
            <button
              onClick={closeImageViewer}
              className="text-white hover:text-gray-300 p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation arrows for multiple images */}
        {hasMultipleImages && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/60 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/60 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Image container */}
        <div className="relative max-w-full max-h-full p-16">
          {currentImage ? (
            <img
              src={
                currentImage.startsWith("http")
                  ? currentImage
                  : `${baseUrl}${currentImage}`
              }
              alt={`${title} - Image ${selectedImageIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onError={(e) => {
                e.target.src = "/api/placeholder/800/600";
              }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-12 bg-white bg-opacity-10 rounded-lg">
              <ImageIcon className="w-16 h-16 text-white text-opacity-50 mb-4" />
              <p className="text-white text-opacity-70">No image available</p>
            </div>
          )}
        </div>

        {/* Bottom info */}
        {hasMultipleImages && (
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4">
            <div className="flex justify-center">
              <div className="flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === selectedImageIndex
                        ? "bg-white"
                        : "bg-white bg-opacity-40 hover:bg-opacity-70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Click outside to close */}
        <div className="absolute inset-0 -z-10" onClick={closeImageViewer} />
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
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
            {images && images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow group cursor-pointer"
                    onClick={() => handleImageClick(index)}
                  >
                    <img
                      src={
                        image.startsWith("http") ? image : `${baseUrl}${image}`
                      }
                      alt={`${title} ${index + 1}`}
                      className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/192";
                      }}
                    />
                    {/* Overlay with zoom icon */}
                    <div className="absolute inset-0 bg-black/20 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                      <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    {/* Image number */}
                    <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                      {index + 1}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No images found</p>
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
            <div className="text-sm text-gray-600">
              Total Images: {images ? images.length : 0}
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
  );
};

export default ImageModal;
