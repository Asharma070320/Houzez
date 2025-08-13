import React, { useState, useEffect, useRef } from "react";
import { X, MapPin } from "lucide-react";

const AddPropertyModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    propertyName: "",
    company: "Mahindra",
    locationCode: "",
    timeZone: "GMT +00:00",
    fullAddress: "",
    postcode: "",
    latitude: "",
    longitude: "",
    city: "",
    state: "",
    country: "",
  });

  const [mapOpen, setMapOpen] = useState(false);
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [autocomplete, setAutocomplete] = useState(null);
  const [loading, setLoading] = useState(false);

  const mapRef = useRef(null);
  const searchInputRef = useRef(null);

  // Load Google Maps script
  useEffect(() => {
    if (isOpen && !window.google) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initializeMap;
      document.head.appendChild(script);
    } else if (isOpen && window.google) {
      initializeMap();
    }
  }, [isOpen, mapOpen]);

  const initializeMap = () => {
    if (!mapRef.current || !window.google) return;

    const mapInstance = new window.google.maps.Map(mapRef.current, {
      center: { lat: 26.9124, lng: 75.7873 }, // Jaipur coordinates
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
    });

    setMap(mapInstance);

    // Initialize autocomplete
    if (searchInputRef.current) {
      const autocompleteInstance = new window.google.maps.places.Autocomplete(
        searchInputRef.current,
        {
          fields: [
            "place_id",
            "geometry",
            "name",
            "formatted_address",
            "address_components",
          ],
          types: ["establishment", "geocode"],
        }
      );

      autocompleteInstance.addListener("place_changed", () => {
        const place = autocompleteInstance.getPlace();
        if (place.geometry) {
          handlePlaceSelect(place);
        }
      });

      setAutocomplete(autocompleteInstance);
    }

    // Add click listener to map
    mapInstance.addListener("click", (event) => {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();

      updateMarkerPosition(lat, lng);
      reverseGeocode(lat, lng);
    });
  };

  const handlePlaceSelect = (place) => {
    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    updateMarkerPosition(lat, lng);

    // Extract address components
    const addressComponents = place.address_components || [];
    let city = "",
      state = "",
      country = "",
      postcode = "";

    addressComponents.forEach((component) => {
      const types = component.types;
      if (types.includes("locality")) {
        city = component.long_name;
      } else if (types.includes("administrative_area_level_1")) {
        state = component.long_name;
      } else if (types.includes("country")) {
        country = component.long_name;
      } else if (types.includes("postal_code")) {
        postcode = component.long_name;
      }
    });

    setFormData((prev) => ({
      ...prev,
      fullAddress: place.formatted_address || "",
      latitude: lat.toString(),
      longitude: lng.toString(),
      city,
      state,
      country,
      postcode: postcode || prev.postcode,
    }));

    // Center map on selected location
    if (map) {
      map.setCenter({ lat, lng });
      map.setZoom(15);
    }
  };

  const updateMarkerPosition = (lat, lng) => {
    if (marker) {
      marker.setMap(null);
    }

    const newMarker = new window.google.maps.Marker({
      position: { lat, lng },
      map: map,
      draggable: true,
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
      },
    });

    // Add drag listener
    newMarker.addListener("dragend", (event) => {
      const newLat = event.latLng.lat();
      const newLng = event.latLng.lng();

      setFormData((prev) => ({
        ...prev,
        latitude: newLat.toString(),
        longitude: newLng.toString(),
      }));

      reverseGeocode(newLat, newLng);
    });

    setMarker(newMarker);

    setFormData((prev) => ({
      ...prev,
      latitude: lat.toString(),
      longitude: lng.toString(),
    }));
  };

  const reverseGeocode = (lat, lng) => {
    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === "OK" && results[0]) {
        const addressComponents = results[0].address_components;
        let city = "",
          state = "",
          country = "",
          postcode = "";

        addressComponents.forEach((component) => {
          const types = component.types;
          if (types.includes("locality")) {
            city = component.long_name;
          } else if (types.includes("administrative_area_level_1")) {
            state = component.long_name;
          } else if (types.includes("country")) {
            country = component.long_name;
          } else if (types.includes("postal_code")) {
            postcode = component.long_name;
          }
        });

        setFormData((prev) => ({
          ...prev,
          fullAddress: results[0].formatted_address,
          city,
          state,
          country,
          postcode: postcode || prev.postcode,
        }));
      }
    });
  };

  const getCoordinates = async () => {
    if (!formData.fullAddress) {
      alert("Please enter a full address first");
      return;
    }

    setLoading(true);

    try {
      const geocoder = new window.google.maps.Geocoder();

      geocoder.geocode({ address: formData.fullAddress }, (results, status) => {
        setLoading(false);

        if (status === "OK" && results[0]) {
          const lat = results[0].geometry.location.lat();
          const lng = results[0].geometry.location.lng();

          setFormData((prev) => ({
            ...prev,
            latitude: lat.toString(),
            longitude: lng.toString(),
          }));

          if (map) {
            updateMarkerPosition(lat, lng);
            map.setCenter({ lat, lng });
            map.setZoom(15);
          }
        } else {
          alert("Geocoding failed: " + status);
        }
      });
    } catch (error) {
      setLoading(false);
      console.error("Geocoding error:", error);
      alert("Error getting coordinates");
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.propertyName.trim()) {
      alert("Property name is required");
      return;
    }

    if (!formData.fullAddress.trim()) {
      alert("Full address is required");
      return;
    }

    if (!formData.latitude || !formData.longitude) {
      alert("Please get coordinates for the address");
      return;
    }

    onSave(formData);
  };

  const resetForm = () => {
    setFormData({
      propertyName: "",
      company: "Mahindra",
      locationCode: "",
      timeZone: "GMT +00:00",
      fullAddress: "",
      postcode: "",
      latitude: "",
      longitude: "",
      city: "",
      state: "",
      country: "",
    });
    setMapOpen(false);
    if (marker) {
      marker.setMap(null);
      setMarker(null);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Add New Property
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Form Section */}
          <div className="w-1/2 p-6 overflow-y-auto">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Details</h3>

            <div className="space-y-4">
              {/* Company and Property Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Company
                  </label>
                  <select
                    value={formData.company}
                    onChange={(e) =>
                      handleInputChange("company", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="Mahindra">Mahindra</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location name *
                  </label>
                  <input
                    type="text"
                    value={formData.propertyName}
                    onChange={(e) =>
                      handleInputChange("propertyName", e.target.value)
                    }
                    placeholder="Location name"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Location Code and Time Zone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location Code
                  </label>
                  <input
                    type="text"
                    value={formData.locationCode}
                    onChange={(e) =>
                      handleInputChange("locationCode", e.target.value)
                    }
                    placeholder="Location Code"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Zone
                  </label>
                  <select
                    value={formData.timeZone}
                    onChange={(e) =>
                      handleInputChange("timeZone", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="GMT +00:00">GMT +00:00</option>
                    <option value="GMT +05:30">GMT +05:30</option>
                    <option value="GMT -05:00">GMT -05:00</option>
                  </select>
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Address
                </label>
                <textarea
                  value={formData.fullAddress}
                  onChange={(e) =>
                    handleInputChange("fullAddress", e.target.value)
                  }
                  placeholder="Full Address"
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>

              {/* Postcode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Postcode/Zipcode
                </label>
                <input
                  type="text"
                  value={formData.postcode}
                  onChange={(e) =>
                    handleInputChange("postcode", e.target.value)
                  }
                  placeholder="Postcode/Zipcode"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Latitude
                  </label>
                  <input
                    type="text"
                    value={formData.latitude}
                    onChange={(e) =>
                      handleInputChange("latitude", e.target.value)
                    }
                    placeholder="Latitude"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Longitude
                  </label>
                  <input
                    type="text"
                    value={formData.longitude}
                    onChange={(e) =>
                      handleInputChange("longitude", e.target.value)
                    }
                    placeholder="Longitude"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Get Coordinates Button */}
              <button
                onClick={getCoordinates}
                disabled={loading}
                className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
              >
                <MapPin className="w-4 h-4" />
                {loading ? "Getting Coordinates..." : "Get Coordinates"}
              </button>

              {/* Map Toggle */}
              <button
                onClick={() => setMapOpen(!mapOpen)}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                {mapOpen ? "Hide Map" : "Show Map"}
              </button>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Save Complete
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          {/* Map Section */}
          {mapOpen && (
            <div className="w-1/2 border-l">
              <div className="h-full flex flex-col">
                <div className="p-4 border-b bg-teal-600 text-white">
                  <h4 className="font-medium">
                    Coordinates - Scroll and long press to drop a pin
                  </h4>
                  <div className="mt-2">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search location..."
                      className="w-full p-2 rounded border text-gray-900"
                    />
                  </div>

                  {/* Coordinates Display */}
                  <div className="mt-2 text-sm">
                    <div>Latitude: {formData.latitude || "N/A"}</div>
                    <div>Longitude: {formData.longitude || "N/A"}</div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="flex-1 relative">
                  <div ref={mapRef} className="w-full h-full" />

                  {/* Loading Overlay */}
                  {loading && (
                    <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                      <div className="text-gray-600">Loading map...</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddPropertyModal;
