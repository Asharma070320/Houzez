import React, { useState, useEffect } from "react";
import * as Yup from "yup";
import { X } from "lucide-react";
import { authApi } from "../../api/axiosConfig";

// Define Yup validation schema
const validationSchema = Yup.object().shape({
  month: Yup.number()
    .min(1, "Month must be between 1 and 12")
    .max(12, "Month must be between 1 and 12")
    .required("Month is required"),
  year: Yup.number()
    .min(2020, "Year must be 2020 or later")
    .max(2050, "Year must be 2050 or earlier")
    .required("Year is required"),
  contractorId: Yup.string().required("Contractor is required"),
  rating: Yup.number()
    .min(0, "Rating must be between 0 and 100")
    .max(100, "Rating must be between 0 and 100")
    .required("Rating is required"),
});

const AddConquasModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  loading,
  updateModalData,
  handleSave,
  contractors,
  contractorsLoading,
}) => {
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  // Handle field blur
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, modalData[fieldName]);
  };

  // Validate a single field
  const validateField = (fieldName, value) => {
    Yup.reach(validationSchema, fieldName)
      .validate(value)
      .then(() => {
        setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: "" }));
      })
      .catch((err) => {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [fieldName]: err.message,
        }));
      });
  };

  // Validate all fields on save
  const handleSaveWithValidation = async () => {
    try {
      await validationSchema.validate(modalData, { abortEarly: false });
      setErrors({});
      handleSave();
    } catch (err) {
      const formattedErrors = {};
      err.inner.forEach((e) => {
        formattedErrors[e.path] = e.message;
      });
      setErrors(formattedErrors);
      setShowAllErrors(true);
    }
  };

  const shouldShowError = (fieldName) => {
    return (showAllErrors || touchedFields[fieldName]) && errors[fieldName];
  };

  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing ? "Edit CONQUAS Score" : "Add New CONQUAS Score"}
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
            {/* Month and Year Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Month */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Month *
                </label>
                <select
                  value={modalData.month}
                  onChange={(e) => updateModalData("month", e.target.value)}
                  onBlur={() => handleBlur("month")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("month")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                >
                  <option value="">Select Month</option>
                  {months.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
                {shouldShowError("month") && (
                  <p className="text-red-500 text-xs mt-1">{errors.month}</p>
                )}
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year *
                </label>
                <select
                  value={modalData.year}
                  onChange={(e) => updateModalData("year", e.target.value)}
                  onBlur={() => handleBlur("year")}
                  className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                    shouldShowError("year")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  required
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                {shouldShowError("year") && (
                  <p className="text-red-500 text-xs mt-1">{errors.year}</p>
                )}
              </div>
            </div>

            {/* Contractor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contractor *
              </label>
              <select
                value={modalData.contractorId}
                onChange={(e) =>
                  updateModalData("contractorId", e.target.value)
                }
                onBlur={() => handleBlur("contractorId")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  shouldShowError("contractorId")
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                disabled={contractorsLoading}
                required
              >
                <option value="">
                  {contractorsLoading ? "Loading..." : "Select Contractor"}
                </option>
                {contractors.map((contractor) => (
                  <option key={contractor._id} value={contractor._id}>
                    {contractor.name} ({contractor.email})
                  </option>
                ))}
              </select>
              {shouldShowError("contractorId") && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.contractorId}
                </p>
              )}
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CONQUAS Score (%) *
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={modalData.rating}
                onChange={(e) => updateModalData("rating", e.target.value)}
                onBlur={() => handleBlur("rating")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base ${
                  shouldShowError("rating")
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter score (0-100)"
                required
              />
              {shouldShowError("rating") && (
                <p className="text-red-500 text-xs mt-1">{errors.rating}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Enter the CONQUAS score as a percentage (0-100)
              </p>
            </div>

            {/* Status */}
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
                ? "Active (visible in reports)"
                : "Inactive (hidden from reports)"}
            </p>
          </div>
        </div>

        {/* Save Button */}
        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleSaveWithValidation}
            disabled={loading || contractorsLoading}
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
              "Update Score"
            ) : (
              "Save Score"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddConquasModal;
