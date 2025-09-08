import React, { useState } from "react";
import { X, User, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const InspectorAssignmentModal = ({
  isOpen,
  onClose,
  inspectors,
  currentInspectorId,
  mirNo,
  onAssign,
}) => {
  const [selectedInspectorId, setSelectedInspectorId] = useState(
    currentInspectorId || ""
  );
  console.log({ inspectors }, "inspectors");
  console.log({ currentInspectorId }, "currentId");

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!selectedInspectorId) return;

    setLoading(true);
    try {
      const success = await onAssign(selectedInspectorId);
      if (success) {
        onClose();
      }
    } catch (error) {
      toast.error(error);
      console.error("Error assigning inspector:", error);
    } finally {
      setLoading(false);
    }
  };

  const currentInspector = inspectors.find(
    (inspector) => inspector._id === currentInspectorId
  );

  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Assign Inspector
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={loading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              MIR Number
            </label>
            <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
              {mirNo}
            </p>
          </div>

          {currentInspector && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">
                  Current Inspector
                </span>
              </div>
              <p className="text-blue-700 mt-1">
                {currentInspector.firstName} {currentInspector.lastName}
              </p>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Inspector *
            </label>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {inspectors && inspectors.length > 0 ? (
                inspectors.map((inspector) => (
                  <label
                    key={inspector._id}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedInspectorId === inspector._id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="inspector"
                      value={inspector._id}
                      checked={selectedInspectorId === inspector._id}
                      onChange={(e) => setSelectedInspectorId(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {inspector.firstName} {inspector.lastName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {inspector.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </label>
                ))
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500">No inspectors available</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!selectedInspectorId || loading}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Assigning..." : "Assign Inspector"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InspectorAssignmentModal;
