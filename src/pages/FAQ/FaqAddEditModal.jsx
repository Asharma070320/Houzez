import React from "react";
import { X } from "lucide-react";

const FaqAddEditModal = ({
  isOpen,
  onClose,
  isEditing,
  modalData,
  loading,
  updateModalData,
  handleSave,
}) => {
  if (!isOpen) return null;

  const onSubmit = (e) => {
    e.preventDefault();
    handleSave();
  };

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {isEditing ? "Edit FAQ" : "Add New FAQ"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          {/* Question Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question <span className="text-red-500">*</span>
            </label>
            <textarea
              value={modalData.question}
              onChange={(e) => updateModalData("question", e.target.value)}
              placeholder="Enter the frequently asked question..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              rows="3"
              disabled={loading}
              required
            />
          </div>

          {/* Answer Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Answer <span className="text-red-500">*</span>
            </label>
            <textarea
              value={modalData.answer}
              onChange={(e) => updateModalData("answer", e.target.value)}
              placeholder="Enter the answer to the question..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              rows="6"
              disabled={loading}
              required
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {isEditing ? "Updating..." : "Adding..."}
                </div>
              ) : isEditing ? (
                "Update FAQ"
              ) : (
                "Add FAQ"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FaqAddEditModal;
