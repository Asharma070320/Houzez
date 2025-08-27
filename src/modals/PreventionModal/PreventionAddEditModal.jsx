import React, { useState } from "react";
import {
  Video,
  Paperclip,
  Eye,
  X,
  ChevronDown,
  Check,
  Loader2,
} from "lucide-react";

const PreventionAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  activities,
  checklists,
  loading,
  uploadingPdf,
  updateModalData,
  handleSave,
  handlePdfUpload,
  handleVideoUpload,
  openVideoPreview,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  if (!isOpen) return null;

  // Check if form is valid (all fields are required)
  const isFormValid =
    modalData.title.trim() !== "" &&
    modalData.activityId !== "" &&
    modalData.videoLink !== "" &&
    (modalData.pdfFile !== "" || modalData.pdfFileObject !== null);

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Handle save with validation
  const handleSaveWithValidation = () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }
    handleSave();
  };

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isTitleValid = modalData.title.trim() !== "";
  const isActivityValid = modalData.activityId !== "";
  const isVideoValid = modalData.videoLink !== "";
  const isPdfValid =
    modalData.pdfFile !== "" || modalData.pdfFileObject !== null;

  const toggleChecklist = (checklistId) => {
    const currentChecklists = [...modalData.checklistId];
    const index = currentChecklists.indexOf(checklistId);

    if (index === -1) {
      currentChecklists.push(checklistId);
    } else {
      currentChecklists.splice(index, 1);
    }

    updateModalData("checklistId", currentChecklists);
  };

  const getChecklistName = (id) => {
    const checklist = checklists?.find((c) => c._id === id);
    return checklist ? checklist.title : "Unknown Checklist";
  };

  // Function to handle manual PDF URL input
  const handlePdfUrlChange = (e) => {
    const url = e.target.value;
    updateModalData("pdfFile", url);
    // Clear the file object if user is typing a URL
    if (url && modalData.pdfFileObject) {
      updateModalData("pdfFileObject", null);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing ? "Edit Preventive Action" : "Add New Preventive Action"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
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
                onBlur={() => handleBlur("title")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  shouldShowError("title") && !isTitleValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter preventive action title"
                required
              />
              {shouldShowError("title") && !isTitleValid && (
                <p className="text-red-500 text-xs mt-1">Title is required</p>
              )}
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity *
              </label>
              <select
                value={modalData.activityId || ""}
                onChange={(e) => updateModalData("activityId", e.target.value)}
                onBlur={() => handleBlur("activityId")}
                className={`min-w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  shouldShowError("activityId") && !isActivityValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="">Select an activity</option>
                {activities?.map((activity) => (
                  <option key={activity._id} value={activity._id}>
                    {activity.activityName}
                  </option>
                ))}
              </select>
              {shouldShowError("activityId") && !isActivityValid && (
                <p className="text-red-500 text-xs mt-1">
                  Activity is required
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Link *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={modalData.videoLink || ""}
                  onChange={(e) => updateModalData("videoLink", e.target.value)}
                  onBlur={() => handleBlur("videoLink")}
                  className={`flex-1 px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("videoLink") && !isVideoValid
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter video URL"
                />
                {/* <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                  id="video-upload"
                />
                <label 
                  htmlFor="video-upload" 
                  className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-md flex items-center"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Upload
                </label> */}
              </div>
              {shouldShowError("videoLink") && !isVideoValid && (
                <p className="text-red-500 text-xs mt-1">
                  Video link is required
                </p>
              )}
              {/* {modalData.videoLink && (
                <button
                  type="button"
                  onClick={() => openVideoPreview(modalData.videoLink)}
                  className="mt-2 text-blue-500 text-sm flex items-center gap-1 hover:underline"
                >
                  <Eye className="w-4 h-4" />
                  Preview Video
                </button>
              )} */}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PDF File *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={modalData.pdfFile || ""}
                  onChange={handlePdfUrlChange}
                  onBlur={() => handleBlur("pdfFile")}
                  className={`flex-1 px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("pdfFile") && !isPdfValid
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter PDF URL or upload a file"
                  disabled={uploadingPdf}
                />
                <label
                  className={`cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-md flex items-center ${
                    uploadingPdf ? "opacity-50" : ""
                  }`}
                >
                  {uploadingPdf ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Paperclip className="w-4 h-4 mr-2" />
                  )}
                  {uploadingPdf ? "Uploading..." : "Upload"}
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                    disabled={uploadingPdf}
                  />
                </label>
              </div>
              {shouldShowError("pdfFile") && !isPdfValid && (
                <p className="text-red-500 text-xs mt-1">
                  PDF file is required
                </p>
              )}
              {modalData.pdfFileObject && (
                <div className="mt-2 text-green-600 text-sm flex items-center gap-1">
                  <Paperclip className="w-4 h-4" />
                  File ready for upload: {modalData.pdfFile}
                </div>
              )}
              {modalData.pdfFile &&
                !modalData.pdfFileObject &&
                modalData.pdfFile.startsWith("http") && (
                  <a
                    href={modalData.pdfFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-blue-500 text-sm flex items-center gap-1 hover:underline"
                  >
                    <Eye className="w-4 h-4" />
                    View PDF
                  </a>
                )}
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Checklists
              </label>
              <div
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base cursor-pointer flex items-center justify-between"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span>
                  {modalData.checklistId.length > 0
                    ? `${modalData.checklistId.length} selected`
                    : "Select checklists"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {dropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 border border-gray-200 max-h-60 overflow-auto">
                  {checklists?.length > 0 ? (
                    checklists.map((checklist) => (
                      <div
                        key={checklist._id}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                        onClick={() => toggleChecklist(checklist._id)}
                      >
                        <div
                          className={`w-4 h-4 border rounded-sm mr-2 flex items-center justify-center ${
                            modalData.checklistId.includes(checklist._id)
                              ? "bg-red-500 border-red-500"
                              : "border-gray-300"
                          }`}
                        >
                          {modalData.checklistId.includes(checklist._id) && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        {checklist.name}
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-gray-500">
                      No checklists available
                    </div>
                  )}
                </div>
              )}

              {/* {modalData.checklistId.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {modalData.checklistId.map((id) => (
                    <span
                      key={id}
                      className="bg-gray-100 px-2 py-1 rounded-full text-xs"
                    >
                      {getChecklistName(id)}
                    </span>
                  ))}
                </div>
              )} */}
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <button
                type="button"
                onClick={() =>
                  updateModalData(
                    "status",
                    modalData.status === "active" ? "inactive" : "active"
                  )
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  modalData.status === "active" ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    modalData.status === "active"
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-gray-500 -mt-4">
              {modalData.status === "active"
                ? "Active (visible to users)"
                : "Inactive (hidden from users)"}
            </p>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleSaveWithValidation}
            disabled={loading || uploadingPdf}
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
            ) : isEditing ? (
              "Update Preventive Action"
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
