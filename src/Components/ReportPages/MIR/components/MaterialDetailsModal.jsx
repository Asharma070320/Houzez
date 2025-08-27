import React from "react";
import { X } from "lucide-react";

const MaterialDetailsModal = ({ isOpen, onClose, materials, mirNo }) => {
  if (!isOpen) return null;
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Mir/`;
  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Material Details - {mirNo}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-4">
            {materials && materials.length > 0 ? (
              materials.map((material, index) => (
                <div
                  key={material._id || index}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    {/* Material Image */}
                    <div className="flex-shrink-0">
                      {material.image ? (
                        <img
                          src={`${completeUrl}${material.image}`}
                          alt="Material"
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                          onError={(e) => {
                            e.target.src = "/api/placeholder/64/64";
                          }}
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                          <span className="text-gray-400 text-xs">
                            No Image
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Material Details */}
                    <div className="flex-1">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-sm font-medium text-gray-600">
                            Material ID
                          </label>
                          <p className="text-gray-900 mt-1 text-sm">
                            {material.materialId || "N/A"}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">
                            Quantity
                          </label>
                          <p className="text-gray-900 mt-1 text-sm">
                            {material.quantity || 0}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">
                            Unit
                          </label>
                          <p className="text-gray-900 mt-1 text-sm">
                            {material.unit || "N/A"}
                          </p>
                        </div>
                      </div>

                      {/* Combined Quantity and Unit Display */}
                      <div className="mt-3 p-2 bg-gray-50 rounded-md">
                        <span className="text-sm font-medium text-gray-900">
                          Total: {material.quantity} {material.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No materials found</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Total Materials: {materials ? materials.length : 0}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialDetailsModal;
