import React from "react";
import { X } from "lucide-react";

const PreventionVideoModal = ({ isOpen, onClose, videoUrl }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl">
        <div className="flex items-center justify-between py-3 px-6 border-b border-gray-200">
          <h3 className="text-lg font-medium">Video Preview</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-4">
          {videoUrl ? (
            <video 
              controls 
              autoPlay 
              className="w-full max-h-[70vh]"
              src={videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="w-full h-64 flex items-center justify-center bg-gray-100">
              <p className="text-gray-500">No video available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreventionVideoModal;