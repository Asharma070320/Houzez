import React, { useState } from "react";
import { MapPin, X } from "lucide-react";

const AddProjectModal = ({ isOpen, onClose, onSave, loading }) => {
  const [formData, setFormData] = useState({
    propertyName: "",
    company: "Mahindra",
    locationCode: "",
    timeZone: "GMT +05:30",
    fullAddress: "",
    postcode: "",
    latitude: "",
    longitude: "",
  });

  const [showMap, setShowMap] = useState(false);
  const [showAddressSuggestions, setShowAddressSuggestions] = useState(false);
  const [addressQuery, setAddressQuery] = useState("");
  // Mock address suggestions - in real app, this would come from Google Places API
  const addressSuggestions = [
    "New Delhi 110001",
    "New Delhi 110002, Kashmere Gate",
    "New Delhi 110003, Subzi Mandi",
    "New Delhi 110004, Raghubir Nagar",
    "New Delhi (Capital Region), Delhi 110005",
  ];

  const handleSubmit = async () => {
    if (!formData.propertyName.trim()) {
      alert("Property name is required");
      return;
    }

    try {
      await onSave({
        propertyName: formData.propertyName,
        company: formData.company,
        city: formData.locationCode,
        address: formData.fullAddress,
        postcode: formData.postcode,
        latitude: formData.latitude,
        longitude: formData.longitude,
        timeZone: formData.timeZone,
      });

      // Reset form
      setFormData({
        propertyName: "",
        company: "Mahindra",
        locationCode: "",
        timeZone: "GMT +05:30",
        fullAddress: "",
        postcode: "",
        latitude: "",
        longitude: "",
      });
      setAddressQuery("");
      onClose();
    } catch (error) {
      console.error("Failed to create project:", error);
      alert("Failed to create project. Please try again.");
    }
  };

  const handleGetCoordinates = () => {
    setShowMap(true);
  };

  const handleMapConfirm = () => {
    // In real implementation, get coordinates from map
    setFormData((prev) => ({
      ...prev,
      latitude: "28.4595",
      longitude: "77.0266",
    }));
    setShowMap(false);
  };

  const handleAddressSelect = (address) => {
    setFormData((prev) => ({ ...prev, fullAddress: address }));
    setAddressQuery(address);
    setShowAddressSuggestions(false);

    // In real implementation, get coordinates from selected address
    setFormData((prev) => ({
      ...prev,
      latitude: "28.4595",
      longitude: "77.0266",
    }));
  };

  const handleAddressSearch = (value) => {
    setAddressQuery(value);
    setShowAddressSuggestions(value.length > 0);
    setFormData((prev) => ({ ...prev, fullAddress: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Add New Property</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4">
            <div className="text-sm font-medium mb-4">Details</div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Company
                </label>
                <select
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      company: e.target.value,
                    }))
                  }
                >
                  <option>Mahindra</option>
                  <option>Residential</option>
                  <option>Commercial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Property Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter property name"
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.propertyName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      propertyName: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Location Code
                </label>
                <input
                  type="text"
                  placeholder="Enter location code"
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.locationCode}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      locationCode: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Time Zone
                </label>
                <select
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.timeZone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      timeZone: e.target.value,
                    }))
                  }
                >
                  <option>GMT +05:30</option>
                  <option>GMT +00:00</option>
                  <option>GMT +01:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Full Address
              </label>
              <textarea
                placeholder="Enter full address"
                rows={3}
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                value={formData.fullAddress}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    fullAddress: e.target.value,
                  }))
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Postcode/Zipcode
              </label>
              <input
                type="text"
                placeholder="Enter postcode"
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                value={formData.postcode}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, postcode: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Latitude
                </label>
                <input
                  type="text"
                  placeholder="Enter latitude"
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.latitude}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      latitude: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Longitude
                </label>
                <input
                  type="text"
                  placeholder="Enter longitude"
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={formData.longitude}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      longitude: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handleGetCoordinates}
                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 flex items-center gap-2"
              >
                <MapPin size={16} />
                Get Coordinates from Map
              </button>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">
                Search Address
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for address..."
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={addressQuery}
                  onChange={(e) => handleAddressSearch(e.target.value)}
                  onFocus={() =>
                    setShowAddressSuggestions(addressQuery.length > 0)
                  }
                />
                {showAddressSuggestions && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-t-0 border-gray-300 max-h-40 overflow-y-auto z-10 rounded-b">
                    {addressSuggestions
                      .filter((address) =>
                        address
                          .toLowerCase()
                          .includes(addressQuery.toLowerCase())
                      )
                      .map((address, index) => (
                        <div
                          key={index}
                          className="p-2 hover:bg-gray-100 cursor-pointer text-sm border-b last:border-b-0"
                          onClick={() => handleAddressSelect(address)}
                        >
                          <div className="font-medium">
                            {address.split(",")[0]}
                          </div>
                          <div className="text-gray-500 text-xs">{address}</div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6 pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? "Saving..." : "Save Property"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Map Modal */}
      {showMap && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-60">
          <div className="bg-white rounded-lg w-full max-w-lg">
            <div className="bg-teal-500 text-white p-4 rounded-t-lg">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">
                  Select Location - Drag to choose coordinates
                </h3>
                <button
                  onClick={() => setShowMap(false)}
                  className="hover:bg-teal-600 p-1 rounded"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Latitude
                  </label>
                  <input
                    type="text"
                    value="28.4595"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Longitude
                  </label>
                  <input
                    type="text"
                    value="77.0266"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                    readOnly
                  />
                </div>
              </div>
              <div className="h-64 bg-gray-200 rounded mb-4 relative border-2 border-dashed border-gray-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-red-500 mx-auto mb-2" />
                    <div className="text-sm text-gray-600 font-medium">
                      Interactive Map
                    </div>
                    <div className="text-xs text-gray-500">
                      Jaipur, Rajasthan
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                      Drag the pin to select location
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowMap(false)}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMapConfirm}
                  className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition-colors"
                >
                  Use These Coordinates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddProjectModal;
