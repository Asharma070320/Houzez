import React from "react";
import { Video, Paperclip, Eye, X } from "lucide-react";

const PreventionAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  activities,
  loading,
  updateModalData,
  handleSave,
  handlePdfUpload,
  handleVideoUpload,
  openVideoPreview,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing ? "Edit Preventive Action" : "Add New Preventive Action"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={modalData.title}
                onChange={(e) => updateModalData("title", e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                placeholder="Enter preventive action title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity
              </label>
              <select
                value={modalData.activityId || ""}
                onChange={(e) => updateModalData("activityId", e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
              >
                <option value="">Select an activity</option>
                {activities?.map((activity) => (
                  <option key={activity._id} value={activity._id}>
                    {activity.activityName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={modalData.videoLink || ""}
                  onChange={(e) => updateModalData("videoLink", e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Enter video URL"
                />
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-md flex items-center">
                  <Video className="w-4 h-4 mr-2" />
                  Upload
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {modalData.videoLink && (
                <button
                  type="button"
                  onClick={() => openVideoPreview(modalData.videoLink)}
                  className="mt-2 text-blue-500 text-sm flex items-center gap-1"
                >
                  <Eye className="w-4 h-4" />
                  Preview video
                </button>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PDF File
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={modalData.pdfFile || ""}
                  onChange={(e) => updateModalData("pdfFile", e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Enter PDF URL"
                />
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-md flex items-center">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Upload
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Checklists (Comma separated)
              </label>
              <textarea
                value={modalData.checklistId.join(", ")}
                onChange={(e) => updateModalData("checklistId", e.target.value.split(",").map(item => item.trim()))}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                placeholder="Enter checklist items, separated by commas"
                rows="3"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <button
                type="button"
                onClick={() => updateModalData("status", modalData.status === "active" ? "inactive" : "active")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  modalData.status === "active" ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    modalData.status === "active" ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-gray-500 -mt-4">
              {modalData.status === "active" ? "Active (visible to users)" : "Inactive (hidden from users)"}
            </p>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleSave}
            disabled={loading || !modalData.title.trim()}
            className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </span>
            ) : (
              "Save Preventive Action"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreventionAddEditModal;