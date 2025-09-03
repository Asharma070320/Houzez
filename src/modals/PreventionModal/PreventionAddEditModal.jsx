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
import * as yup from "yup";
import UploadToSpace from "../../utils/uploadToSpace"; // Import the component

// Define validation schema
const validationSchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  activityId: yup.string().required("Activity is required"),
  videoLink: yup
    .string()
    .url("Video link must be a valid URL")
    .required("Video link is required"),
  pdfFile: yup.string().required("PDF file is required"),
});

const PreventionAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  activities,
  checklists,
  loading,
  updateModalData,
  handleSave,
  handleVideoUpload,
  openVideoPreview,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState(modalData.pdfFile || "");

  if (!isOpen) return null;

  // Handle PDF upload success
  const handlePdfUploadSuccess = (uploadedKey, file) => {
    const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${uploadedKey}`;

    updateModalData("pdfFile", uploadedKey); // Store only the key
    setPdfPreviewUrl(fullUrl); // Store full URL for preview
    setPdfFile(file);

    // Clear any PDF errors
    setErrors((prev) => ({ ...prev, pdfFile: "" }));
  };

  // Handle PDF upload error
  const handlePdfUploadError = (error) => {
    console.error("PDF upload error:", error);
    setErrors((prev) => ({ ...prev, pdfFile: "PDF upload failed" }));
  };

  // Handle PDF upload start
  const handlePdfUploadStart = () => {
    // You can show loading state if needed
  };

  // Validate form using Yup
  const validateField = async (field, value) => {
    try {
      await validationSchema.validateAt(field, { [field]: value });
      setErrors((prev) => ({ ...prev, [field]: "" }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, [field]: error.message }));
    }
  };

  // Handle field blur
  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, modalData[fieldName]);
  };

  // Handle field change with validation
  const handleChange = (field, value) => {
    updateModalData(field, value);
    if (touched[field]) {
      validateField(field, value);
    }
  };

  // Handle save with validation
  const handleSaveWithValidation = async () => {
    const allTouched = Object.keys(validationSchema.fields).reduce(
      (acc, field) => {
        acc[field] = true;
        return acc;
      },
      {}
    );
    setTouched(allTouched);

    try {
      await validationSchema.validate(modalData, { abortEarly: false });
      handleSave();
    } catch (error) {
      const newErrors = {};
      error.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
    }
  };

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
                onChange={(e) => handleChange("title", e.target.value)}
                onBlur={() => handleBlur("title")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter preventive action title"
                required
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">{errors.title}</p>
              )}
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity *
              </label>
              <select
                value={modalData.activityId || ""}
                onChange={(e) => handleChange("activityId", e.target.value)}
                onBlur={() => handleBlur("activityId")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  errors.activityId ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select an activity</option>
                {activities?.map((activity) => (
                  <option key={activity._id} value={activity._id}>
                    {activity.activityName}
                  </option>
                ))}
              </select>
              {errors.activityId && (
                <p className="text-red-500 text-xs mt-1">{errors.activityId}</p>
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
                  onChange={(e) => handleChange("videoLink", e.target.value)}
                  onBlur={() => handleBlur("videoLink")}
                  className={`flex-1 px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    errors.videoLink ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter video URL"
                />
              </div>
              {errors.videoLink && (
                <p className="text-red-500 text-xs mt-1">{errors.videoLink}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PDF File *
              </label>
              <UploadToSpace
                fileTypeRestriction="pdf"
                file={pdfFile}
                setFile={setPdfFile}
                previewUrl={pdfPreviewUrl}
                setPreviewUrl={setPdfPreviewUrl}
                onUploadSuccess={handlePdfUploadSuccess}
                onUploadError={handlePdfUploadError}
                onUploadStart={handlePdfUploadStart}
                initialImage={modalData.pdfFile}
                className="flex justify-center mb-2"
                acceptFileTypes="application/pdf"
                maxFileSize={10 * 1024 * 1024} // 10MB for PDFs
              />
              {errors.pdfFile && (
                <p className="text-red-500 text-xs mt-1">{errors.pdfFile}</p>
              )}
              {pdfPreviewUrl && (
                <a
                  href={pdfPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 text-sm flex items-center gap-1 hover:underline mt-2"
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
            disabled={loading}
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
