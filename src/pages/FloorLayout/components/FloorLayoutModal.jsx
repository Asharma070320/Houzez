import React, { useRef } from "react";
import { X, Upload, Image as ImageIcon } from "lucide-react";

const FloorLayoutModal = ({
  isOpen,
  onClose,
  editingLayout,
  modalData,
  updateModalData,
  handleSave,
  loading = false,
}) => {
  const fileInputRef = useRef(null);
  console.log("modalData", modalData);
  if (!isOpen) return null;

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      updateModalData("image", file);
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
  };

  const getImagePreview = () => {
    if (modalData.image) {
      if (typeof modalData.image === "string") {
        return modalData.image; // Existing image URL
      } else if (modalData.image instanceof File) {
        return URL.createObjectURL(modalData.image); // New file
      }
    }
    return null;
  };

  const imagePreview = getImagePreview();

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
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                  placeholder="Enter layout name"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={modalData.type || "residential"}
                  onChange={(e) => updateModalData("type", e.target.value)}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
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
                Layout Image
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Layout preview"
                      className="w-full h-48 object-cover rounded-md"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <button
                        type="button"
                        onClick={handleImageClick}
                        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors"
                        disabled={loading}
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={removeImage}
                        className="bg-red-500 text-white p-2 rounded-md hover:bg-red-600 transition-colors"
                        disabled={loading}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className="text-center cursor-pointer hover:bg-gray-50 rounded-md p-4 transition-colors"
                    onClick={handleImageClick}
                  >
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">
                      Click to upload layout image
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={modalData.description || ""}
                onChange={(e) => updateModalData("description", e.target.value)}
                className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm sm:text-base"
                rows="4"
                placeholder="Enter floor layout description"
                disabled={loading}
              />
            </div>

            {/* Checklist IDs Section - For Future Enhancement */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigned Checklists
              </label>
              <div className="bg-gray-50 rounded-md p-4 text-sm text-gray-600">
                <p className="mb-2">
                  Current assigned checklists:{" "}
                  {modalData.checklist_ids?.length || 0}
                </p>
                {modalData.checklist_ids?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {modalData.checklist_ids.map((checklist, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                      >
                        {checklist.name}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Note: Checklist assignment functionality can be enhanced in
                  the future.
                </p>
              </div>
            </div>

            {/* Status */}
            <div>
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
            onClick={handleSave}
            className="flex-1 py-3 bg-red-400 text-white rounded-md hover:bg-red-500 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 flex items-center justify-center gap-2"
            disabled={loading}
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
