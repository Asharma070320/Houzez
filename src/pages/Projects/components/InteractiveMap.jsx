import React, { useState, useEffect } from "react";
import { MapPin, RotateCcw, Check, X } from "lucide-react";

const InteractiveMap = ({
  onLocationSelect,
  selectedLocation,
  initialCenter = { lat: 19.076, lng: 72.8777 }, // Mumbai center
  onClose,
}) => {
  const [pinPosition, setPinPosition] = useState(
    selectedLocation || initialCenter
  );
  const [isDragging, setIsDragging] = useState(false);
  const [mapBounds, setMapBounds] = useState({
    north: initialCenter.lat + 0.1,
    south: initialCenter.lat - 0.1,
    east: initialCenter.lng + 0.1,
    west: initialCenter.lng - 0.1,
  });

  // Update pin position when selectedLocation changes
  useEffect(() => {
    if (selectedLocation) {
      setPinPosition(selectedLocation);
    }
  }, [selectedLocation]);

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert pixel coordinates to lat/lng based on current map bounds
    const lat =
      mapBounds.north - (y / rect.height) * (mapBounds.north - mapBounds.south);
    const lng =
      mapBounds.west + (x / rect.width) * (mapBounds.east - mapBounds.west);

    const newLocation = {
      lat: parseFloat(lat.toFixed(6)),
      lng: parseFloat(lng.toFixed(6)),
    };
    setPinPosition(newLocation);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert pixel coordinates to lat/lng
    const lat =
      mapBounds.north - (y / rect.height) * (mapBounds.north - mapBounds.south);
    const lng =
      mapBounds.west + (x / rect.width) * (mapBounds.east - mapBounds.west);

    const newLocation = {
      lat: parseFloat(lat.toFixed(6)),
      lng: parseFloat(lng.toFixed(6)),
    };
    setPinPosition(newLocation);
  };

  const resetToInitialPosition = () => {
    setPinPosition(initialCenter);
  };

  const useCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: parseFloat(position.coords.latitude.toFixed(6)),
            lng: parseFloat(position.coords.longitude.toFixed(6)),
          };
          setPinPosition(newLocation);
          // Update map bounds to center on current location
          setMapBounds({
            north: newLocation.lat + 0.05,
            south: newLocation.lat - 0.05,
            east: newLocation.lng + 0.05,
            west: newLocation.lng - 0.05,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          alert(
            "Unable to get your current location. Please check your browser permissions."
          );
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const confirmLocation = () => {
    if (onLocationSelect) {
      onLocationSelect(pinPosition);
    }
  };

  // Convert lat/lng to pixel position for pin placement
  const getPinPixelPosition = () => {
    const latPercent =
      (mapBounds.north - pinPosition.lat) / (mapBounds.north - mapBounds.south);
    const lngPercent =
      (pinPosition.lng - mapBounds.west) / (mapBounds.east - mapBounds.west);

    return {
      top: `${latPercent * 100}%`,
      left: `${lngPercent * 100}%`,
    };
  };

  const pinStyle = getPinPixelPosition();

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-300 shadow-lg">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-lg font-semibold text-gray-800">
            Select Location
          </h4>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="text-sm text-gray-600 mb-3">
          Scroll and long press to drop a pin, or click anywhere on the map
        </p>

        {/* Location Info */}
        <div className="bg-gray-50 rounded-md p-3 mb-3">
          <div className="text-xs text-gray-500 mb-1">
            <strong>Selected Coordinates:</strong>
          </div>
          <div className="flex gap-4 text-sm text-gray-700">
            <span>
              <strong>Lat:</strong> {pinPosition.lat.toFixed(6)}
            </span>
            <span>
              <strong>Lng:</strong> {pinPosition.lng.toFixed(6)}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div
        className="relative w-full h-80 bg-gradient-to-br from-green-100 via-blue-100 to-blue-200 rounded-lg cursor-crosshair border-2 border-dashed border-gray-300 overflow-hidden"
        onClick={handleMapClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
      >
        {/* Mock map background with roads */}
        <div className="absolute inset-0 opacity-40">
          <div className="w-full h-full bg-gradient-to-br from-green-200 to-blue-300 rounded-lg"></div>

          {/* Mock roads - horizontal */}
          <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-gray-500 opacity-60"></div>
          <div className="absolute top-2/4 left-0 right-0 h-0.5 bg-gray-500 opacity-60"></div>
          <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-gray-500 opacity-60"></div>

          {/* Mock roads - vertical */}
          <div className="absolute top-0 bottom-0 left-1/4 w-0.5 bg-gray-500 opacity-60"></div>
          <div className="absolute top-0 bottom-0 left-2/4 w-0.5 bg-gray-500 opacity-60"></div>
          <div className="absolute top-0 bottom-0 left-3/4 w-0.5 bg-gray-500 opacity-60"></div>

          {/* Mock landmarks */}
          <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-red-400 rounded-full opacity-70"></div>
          <div className="absolute top-2/3 left-2/3 w-2 h-2 bg-blue-400 rounded-full opacity-70"></div>
          <div className="absolute top-1/2 left-1/5 w-2 h-2 bg-green-400 rounded-full opacity-70"></div>
        </div>

        {/* Pin marker */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 z-10"
          style={pinStyle}
        >
          <div className="flex flex-col items-center">
            <div className="animate-bounce">
              <MapPin className="w-8 h-8 text-red-500 fill-current drop-shadow-lg" />
            </div>
            <div className="text-xs bg-white px-2 py-1 rounded shadow-lg border mt-1 whitespace-nowrap">
              Selected Location
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded text-xs text-gray-700 shadow">
          Click anywhere to place pin
        </div>

        {/* Coordinates display */}
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs text-gray-700 shadow">
          {pinPosition.lat.toFixed(4)}, {pinPosition.lng.toFixed(4)}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={useCurrentLocation}
          className="flex items-center gap-2 bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Use My Location
        </button>

        <button
          onClick={resetToInitialPosition}
          className="flex items-center gap-2 bg-gray-500 text-white px-3 py-2 rounded text-sm hover:bg-gray-600 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        <button
          onClick={confirmLocation}
          className="flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded text-sm hover:bg-green-600 transition-colors ml-auto"
        >
          <Check className="w-4 h-4" />
          Use Coordinates
        </button>
      </div>

      {/* Additional Info */}
      <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
        <strong>Tip:</strong> You can click and drag to fine-tune the pin
        position, or use "Use My Location" to get your current coordinates.
      </div>
    </div>
  );
};

export default InteractiveMap;
