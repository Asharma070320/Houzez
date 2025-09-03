import React, { useRef, useEffect, useState } from "react";
import {
  X,
  Upload,
  Image as ImageIcon,
  ChevronDown,
  Check,
} from "lucide-react";
import UploadToSpace from "../../../utils/uploadToSpace";

const FloorLayoutModal = ({
  isOpen,
  onClose,
  handleImageUpload,
  editingLayout,
  modalData,
  checklists, // Add checklists prop
  updateModalData,
  handleSave,
  handleUploadSuccess,
  handleUploadError,
  handleUploadStart,
  imageUploading,
  uploadedImageUrl,
  file,
  setFile,
  previewUrl,
  setPreviewUrl,
  loading = false,
}) => {
  const fileInputRef = useRef(null);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  console.log("modalData", modalData);
  console.log("checklists in modal", checklists);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownOpen &&
        !event.target.closest(".checklist-dropdown-container")
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  if (!isOpen) return null;

  // Check if form is valid
  const isFormValid =
    (modalData.name || "").trim() !== "" &&
    // (modalData.image || uploadedImageUrl) &&
    (modalData.description || "").trim();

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
    handleUploadSuccess();
  };

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isNameValid = (modalData.name || "").trim() !== "";
  const isImageValid = modalData.image || uploadedImageUrl;
  const isDescriptionValid = (modalData.description || "").trim();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Store the file object directly
      updateModalData("image", file);
      setTouchedFields((prev) => ({ ...prev, image: true }));
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    updateModalData("image", null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setTouchedFields((prev) => ({ ...prev, image: true }));
  };

  const getImagePreview = () => {
    if (modalData.image) {
      if (typeof modalData.image === "string") {
        return modalData.image; // Existing image URL or base64 string
      } else if (modalData.image instanceof File) {
        return URL.createObjectURL(modalData.image); // New file
      }
    }
    return null;
  };

  // Fixed: Ensure checklist_ids is always an array of strings/IDs only
  const toggleChecklist = (checklistId) => {
    const currentChecklists = [...(modalData.checklist_ids || [])];

    // Ensure we're working with string IDs only
    const cleanedChecklists = currentChecklists
      .map((id) => (typeof id === "object" && id._id ? id._id : id))
      .filter((id) => typeof id === "string");

    const index = cleanedChecklists.indexOf(checklistId);

    if (index === -1) {
      cleanedChecklists.push(checklistId);
    } else {
      cleanedChecklists.splice(index, 1);
    }

    updateModalData("checklist_ids", cleanedChecklists);
  };

  const getChecklistName = (id) => {
    // Handle both string IDs and objects
    const checklistId = typeof id === "object" && id._id ? id._id : id;
    const checklist = checklists?.find((c) => c._id === checklistId);
    return checklist
      ? checklist.title || checklist.name || checklist.categoryName
      : "Unknown Checklist";
  };

  // Get clean array of selected checklist IDs
  const getSelectedChecklistIds = () => {
    if (!modalData.checklist_ids) return [];
    return modalData.checklist_ids
      .map((id) => (typeof id === "object" && id._id ? id._id : id))
      .filter((id) => typeof id === "string");
  };

  const selectedIds = getSelectedChecklistIds();
  const imagePreview = getImagePreview();
  const descriptionLength = (modalData.description || "").trim();
  console.log("previewUrl", previewUrl);
  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {editingLayout ? "Edit Floor Layout" : "Add New Floor Layout"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Layout Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={modalData.name || ""}
                  onChange={(e) => updateModalData("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  className={`w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base ${
                    shouldShowError("name") && !isNameValid
                      ? "border border-red-500"
                      : ""
                  }`}
                  placeholder="Enter layout name"
                  disabled={loading}
                />
                {shouldShowError("name") && !isNameValid && (
                  <p className="text-red-500 text-xs mt-1">
                    Layout name is required
                  </p>
                )}
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={modalData.type || "residential"}
                  onChange={(e) => updateModalData("type", e.target.value)}
                  className="min-w-full h-12 px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  disabled={loading}
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Layout Image <span className="text-red-500">*</span>
              </label>
              <div className={`border-2 border-dashed rounded-lg p-6`}>
                <UploadToSpace
                  fileTypeRestriction="image"
                  file={file}
                  setFile={setFile}
                  previewUrl={previewUrl}
                  setPreviewUrl={setPreviewUrl}
                  onUploadSuccess={handleUploadSuccess}
                  onUploadError={handleUploadError}
                  onUploadStart={handleUploadStart}
                  initialImage={modalData.image}
                  className="flex justify-center "
                />
              </div>
              {/* {shouldShowError("image") && !file && (
                <p className="text-red-500 text-xs mt-1">
                  Layout image is required
                </p>
              )} */}
            </div>
            {/* {imageUploading && (
              <div className="text-center mb-4">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-red-500"></div>
                <p className="text-sm text-gray-600 mt-2">Uploading image...</p>
              </div>
            )} */}

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={modalData.description || ""}
                onChange={(e) => updateModalData("description", e.target.value)}
                onBlur={() => handleBlur("description")}
                className={`w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base ${
                  shouldShowError("description") && !isDescriptionValid
                    ? "border border-red-500"
                    : ""
                }`}
                rows="4"
                placeholder="Enter floor layout description"
                disabled={loading}
              />
              <div className="flex justify-between mt-1">
                {shouldShowError("description") && !isDescriptionValid ? (
                  <p className="text-red-500 text-xs">
                    Description must be required
                  </p>
                ) : (
                  <div></div> // Empty div for spacing
                )}
                {/* <p className={`text-xs ${
                  descriptionLength < 100 ? "text-red-500" : "text-green-600"
                }`}>
                  {descriptionLength}/100 characters
                </p> */}
              </div>
            </div>

            {/* Checklists Selection - Fixed dropdown and selection issues */}
            <div className="relative checklist-dropdown-container">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Checklists
              </label>
              <div
                className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base cursor-pointer flex items-center justify-between min-h-[48px]"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span>
                  {selectedIds.length > 0
                    ? `${selectedIds.length} checklist${
                        selectedIds.length > 1 ? "s" : ""
                      } selected`
                    : "Select checklists"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform flex-shrink-0 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {dropdownOpen && (
                <div className="absolute z-50 mt-1 w-full bg-white shadow-lg rounded-md py-1 border border-gray-200 max-h-60 overflow-auto">
                  {checklists && checklists.length > 0 ? (
                    checklists.map((checklist) => {
                      const isSelected = selectedIds.includes(checklist._id);
                      return (
                        <div
                          key={checklist._id}
                          className="px-4 py-3 hover:bg-gray-100 cursor-pointer flex items-center transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleChecklist(checklist._id);
                          }}
                        >
                          <div
                            className={`w-4 h-4 border rounded-sm mr-3 flex items-center justify-center flex-shrink-0 ${
                              isSelected
                                ? "bg-red-500 border-red-500"
                                : "border-gray-300 hover:border-red-300"
                            }`}
                          >
                            {isSelected && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span className="flex-1 text-sm">
                            {checklist.title ||
                              checklist.name ||
                              checklist.categoryName ||
                              "Unnamed Checklist"}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="px-4 py-3 text-gray-500 text-sm">
                      No checklists available
                    </div>
                  )}
                </div>
              )}

              {/* Selected checklists display */}
              {selectedIds.length > 0 && (
                <div className="mt-3">
                  <div className="flex flex-wrap gap-2">
                    {selectedIds.map((id) => (
                      <span
                        key={id}
                        className="inline-flex items-center bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {getChecklistName(id)}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleChecklist(id);
                          }}
                          className="ml-2 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Status */}
            {/* <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={modalData.status === true}
                  onChange={(e) => updateModalData("status", e.target.checked)}
                  className="form-checkbox h-4 w-4 text-red-500 rounded focus:ring-red-500"
                  disabled={loading}
                />
                <span className="ml-2 text-sm text-gray-700">
                  Active Floor Layout
                </span>
              </label>
            </div> */}
            {/* Status Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <button
                type="button"
                onClick={() => updateModalData("status", !modalData.status)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  modalData.status ? "bg-green-500" : "bg-gray-300"
                }`}
                disabled={loading}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    modalData.status ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium text-sm sm:text-base disabled:opacity-50"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSaveWithValidation}
            className="flex-1 py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 flex items-center justify-center gap-2"
            // disabled={loading || imageUploading}
          >
            {loading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            {loading ? "Saving..." : "Save Floor Layout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloorLayoutModal;
