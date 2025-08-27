import React, { useState } from "react";
import { X } from "lucide-react";

const PredictiveDictionaryAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  loading,
  updateModalData,
  handleSave,
}) => {
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  if (!isOpen) return null;

  // Check if form is valid
  const isFormValid =
    modalData.shortCode.trim() !== "" && modalData.description.trim() !== "";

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
  const isShortCodeValid = modalData.shortCode.trim() !== "";
  const isDescriptionValid = modalData.description.trim() !== "";

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing
              ? "Edit Predictive Dictionary"
              : "Add New Predictive Dictionary"}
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
                Short Code *
              </label>
              <input
                type="text"
                value={modalData.shortCode}
                onChange={(e) => updateModalData("shortCode", e.target.value)}
                onBlur={() => handleBlur("shortCode")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  shouldShowError("shortCode") && !isShortCodeValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter short code (e.g., Sh-01)"
                required
              />
              {shouldShowError("shortCode") && !isShortCodeValid && (
                <p className="text-red-500 text-xs mt-1">
                  Short code is required
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                value={modalData.description}
                onChange={(e) => updateModalData("description", e.target.value)}
                onBlur={() => handleBlur("description")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base min-h-[100px] resize-vertical ${
                  shouldShowError("description") && !isDescriptionValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter description"
                rows={4}
                required
              />
              {shouldShowError("description") && !isDescriptionValid && (
                <p className="text-red-500 text-xs mt-1">
                  Description is required
                </p>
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
              "Update Dictionary"
            ) : (
              "Save Dictionary"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PredictiveDictionaryAddEditModal;