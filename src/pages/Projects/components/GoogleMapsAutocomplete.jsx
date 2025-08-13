import React, { useState, useEffect, useRef } from "react";
import { MapPin, Loader } from "lucide-react";

const GoogleMapsAutocomplete = ({
  value,
  onChange,
  onPlaceSelect,
  onSearch,
  placeholder = "Full Address",
  disabled = false,
}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const timeoutRef = useRef(null);
  const inputRef = useRef(null);

  // Mock suggestions for demo - replace with actual Google Places API
  const mockSuggestions = [
    {
      place_id: "1",
      description: "Andheri West, Mumbai, Maharashtra, India",
      formatted_address: "Andheri West, Mumbai, Maharashtra 400058, India",
      geometry: {
        location: {
          lat: 19.1334,
          lng: 72.8267,
        },
      },
      address_components: [
        {
          long_name: "400058",
          short_name: "400058",
          types: ["postal_code"],
        },
        {
          long_name: "Mumbai",
          short_name: "Mumbai",
          types: ["locality", "political"],
        },
        {
          long_name: "Maharashtra",
          short_name: "MH",
          types: ["administrative_area_level_1", "political"],
        },
      ],
    },
    {
      place_id: "2",
      description: "Electronic City, Bangalore, Karnataka, India",
      formatted_address: "Electronic City, Bangalore, Karnataka 560100, India",
      geometry: {
        location: {
          lat: 12.8456,
          lng: 77.6632,
        },
      },
      address_components: [
        {
          long_name: "560100",
          short_name: "560100",
          types: ["postal_code"],
        },
        {
          long_name: "Bangalore",
          short_name: "Bangalore",
          types: ["locality", "political"],
        },
        {
          long_name: "Karnataka",
          short_name: "KA",
          types: ["administrative_area_level_1", "political"],
        },
      ],
    },
    {
      place_id: "3",
      description: "Connaught Place, New Delhi, Delhi, India",
      formatted_address: "Connaught Place, New Delhi, Delhi 110001, India",
      geometry: {
        location: {
          lat: 28.6304,
          lng: 77.2177,
        },
      },
      address_components: [
        {
          long_name: "110001",
          short_name: "110001",
          types: ["postal_code"],
        },
        {
          long_name: "New Delhi",
          short_name: "New Delhi",
          types: ["locality", "political"],
        },
        {
          long_name: "Delhi",
          short_name: "DL",
          types: ["administrative_area_level_1", "political"],
        },
      ],
    },
    {
      place_id: "4",
      description: "Hitech City, Hyderabad, Telangana, India",
      formatted_address: "Hitech City, Hyderabad, Telangana 500081, India",
      geometry: {
        location: {
          lat: 17.4435,
          lng: 78.3772,
        },
      },
      address_components: [
        {
          long_name: "500081",
          short_name: "500081",
          types: ["postal_code"],
        },
        {
          long_name: "Hyderabad",
          short_name: "Hyderabad",
          types: ["locality", "political"],
        },
        {
          long_name: "Telangana",
          short_name: "TS",
          types: ["administrative_area_level_1", "political"],
        },
      ],
    },
    {
      place_id: "5",
      description: "Park Street, Kolkata, West Bengal, India",
      formatted_address: "Park Street, Kolkata, West Bengal 700016, India",
      geometry: {
        location: {
          lat: 22.5533,
          lng: 88.3517,
        },
      },
      address_components: [
        {
          long_name: "700016",
          short_name: "700016",
          types: ["postal_code"],
        },
        {
          long_name: "Kolkata",
          short_name: "Kolkata",
          types: ["locality", "political"],
        },
        {
          long_name: "West Bengal",
          short_name: "WB",
          types: ["administrative_area_level_1", "political"],
        },
      ],
    },
  ];

  // Debounced search function
  const debouncedSearch = async (query) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(async () => {
      if (!query || query.length < 3) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      setLoading(true);
      try {
        // Use the onSearch prop if provided, otherwise use mock data
        if (onSearch && typeof onSearch === "function") {
          const results = await onSearch(query);
          setSuggestions(results || []);
        } else {
          // Mock search functionality
          const filtered = mockSuggestions.filter((suggestion) =>
            suggestion.description.toLowerCase().includes(query.toLowerCase())
          );
          setSuggestions(filtered);
        }
        setShowSuggestions(true);
        setSelectedIndex(-1);
      } catch (error) {
        console.error("Error searching places:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);
    debouncedSearch(newValue);
  };

  const handleSuggestionClick = (suggestion) => {
    if (onPlaceSelect) {
      onPlaceSelect(suggestion);
    }
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
      default:
        break;
    }
  };

  const handleBlur = () => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }, 150);
  };

  const handleFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="relative">
      <div className="relative">
        <textarea
          ref={inputRef}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onFocus={handleFocus}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white resize-none text-sm disabled:opacity-50 disabled:cursor-not-allowed pr-10"
          rows="3"
        />
        {loading && (
          <div className="absolute right-3 top-3">
            <Loader className="w-4 h-4 text-gray-400 animate-spin" />
          </div>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto mt-1">
          {suggestions.map((suggestion, index) => (
            <div
              key={suggestion.place_id}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors ${
                index === selectedIndex ? "bg-gray-100" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {suggestion.description}
                  </div>
                  {suggestion.formatted_address &&
                    suggestion.formatted_address !== suggestion.description && (
                      <div className="text-xs text-gray-500 mt-1 truncate">
                        {suggestion.formatted_address}
                      </div>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results message */}
      {showSuggestions &&
        !loading &&
        suggestions.length === 0 &&
        value.length >= 3 && (
          <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-50 mt-1">
            <div className="px-4 py-3 text-center text-gray-500 text-sm">
              No places found
            </div>
          </div>
        )}
    </div>
  );
};

export default GoogleMapsAutocomplete;
