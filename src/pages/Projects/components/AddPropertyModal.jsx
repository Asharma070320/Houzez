// import React, { useState, useEffect, useRef } from "react";
// import { X, MapPin, Search } from "lucide-react";
// import { toast } from "react-hot-toast";

// // Google Maps components (you'll need to install @googlemaps/js-api-loader)
// const AddPropertyModal = ({
//   isOpen,
//   onClose,
//   onSave,
//   companies,
//   userInfo,
//   loading,
// }) => {
//   console.log("userInfo", userInfo);
//   const [formData, setFormData] = useState({
//     name: "",
//     companyId: userInfo.companyId, // Keep this if you still need it for your logic
//     locationCode: "",
//     timeZone: "GMT +00:00",
//     location: {
//       address: "",
//       latitude: "",
//       longitude: "",
//     },
//     zipcode: "",
//     projectType: "residential", // default value
//     status: "Active", // or "Inactive"
//   });

//   const [addressSuggestions, setAddressSuggestions] = useState([]);
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [showMap, setShowMap] = useState(false);
//   const mapRef = useRef(null);
//   const autocompleteRef = useRef(null);
//   const mapInstance = useRef(null);
//   const markerInstance = useRef(null);

//   // Timezone options
//   const timezones = [
//     "GMT -12:00",
//     "GMT -11:00",
//     "GMT -10:00",
//     "GMT -09:00",
//     "GMT -08:00",
//     "GMT -07:00",
//     "GMT -06:00",
//     "GMT -05:00",
//     "GMT -04:00",
//     "GMT -03:00",
//     "GMT -02:00",
//     "GMT -01:00",
//     "GMT +00:00",
//     "GMT +01:00",
//     "GMT +02:00",
//     "GMT +03:00",
//     "GMT +04:00",
//     "GMT +05:00",
//     "GMT +06:00",
//     "GMT +07:00",
//     "GMT +08:00",
//     "GMT +09:00",
//     "GMT +10:00",
//     "GMT +11:00",
//     "GMT +12:00",
//   ];

//   // Set company for superuser
//   useEffect(() => {
//     if (userInfo?.role === "superuser" && userInfo?.companyId) {
//       setFormData((prev) => ({
//         ...prev,
//         companyId: userInfo.companyId,
//       }));
//     }
//   }, [userInfo]);

//   // Initialize Google Maps when modal opens
//   useEffect(() => {
//     if (isOpen && showMap) {
//       initializeMap();
//     }
//   }, [isOpen, showMap]);

//   const initializeMap = async () => {
//     if (!window.google) {
//       // Load Google Maps API if not already loaded
//       const script = document.createElement("script");
//       script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`;
//       script.onload = () => {
//         createMap();
//       };
//       document.head.appendChild(script);
//     } else {
//       createMap();
//     }
//   };

//   const createMap = () => {
//     if (mapRef.current && window.google) {
//       const mapOptions = {
//         center:
//           formData.latitude && formData.longitude
//             ? {
//                 lat: parseFloat(formData.latitude),
//                 lng: parseFloat(formData.longitude),
//               }
//             : { lat: 26.9124, lng: 75.7873 }, // Default to Jaipur
//         zoom: 15,
//         mapTypeId: window.google.maps.MapTypeId.ROADMAP,
//       };

//       mapInstance.current = new window.google.maps.Map(
//         mapRef.current,
//         mapOptions
//       );

//       // Add click listener to map
//       mapInstance.current.addListener("click", (event) => {
//         const lat = event.latLng.lat();
//         const lng = event.latLng.lng();
//         updateMarkerPosition(lat, lng);
//         reverseGeocode(lat, lng);
//       });

//       // Add existing marker if coordinates exist
//       if (formData.latitude && formData.longitude) {
//         updateMarkerPosition(
//           parseFloat(formData.latitude),
//           parseFloat(formData.longitude)
//         );
//       }
//     }
//   };

//   const updateMarkerPosition = (lat, lng) => {
//     if (markerInstance.current) {
//       markerInstance.current.setMap(null);
//     }

//     markerInstance.current = new window.google.maps.Marker({
//       position: { lat, lng },
//       map: mapInstance.current,
//       draggable: true,
//     });

//     // Update form data
//     setFormData((prev) => ({
//       ...prev,
//       latitude: lat.toString(),
//       longitude: lng.toString(),
//     }));

//     // Add drag listener to marker
//     markerInstance.current.addListener("dragend", (event) => {
//       const newLat = event.latLng.lat();
//       const newLng = event.latLng.lng();
//       setFormData((prev) => ({
//         ...prev,
//         latitude: newLat.toString(),
//         longitude: newLng.toString(),
//       }));
//       reverseGeocode(newLat, newLng);
//     });
//   };

//   // const reverseGeocode = (lat, lng) => {
//   //   if (window.google) {
//   //     const geocoder = new window.google.maps.Geocoder();
//   //     const latlng = { lat, lng };

//   //     geocoder.geocode({ location: latlng }, (results, status) => {
//   //       if (status === "OK" && results[0]) {
//   //         const address = results[0].formatted_address;
//   //         let city = "";
//   //         let postcode = "";

//   //         // Extract city and postal code from address components
//   //         results[0].address_components.forEach((component) => {
//   //           if (
//   //             component.types.includes("locality") ||
//   //             component.types.includes("administrative_area_level_2")
//   //           ) {
//   //             city = component.long_name;
//   //           }
//   //           if (component.types.includes("postal_code")) {
//   //             postcode = component.long_name;
//   //           }
//   //         });

//   //         setFormData((prev) => ({
//   //           ...prev,
//   //           fullAddress: address,
//   //           city: city || prev.city,
//   //           postcode: postcode || prev.postcode,
//   //         }));
//   //       }
//   //     });
//   //   }
//   // };
//   const reverseGeocode = (lat, lng) => {
//     if (window.google) {
//       const geocoder = new window.google.maps.Geocoder();
//       const latlng = { lat, lng };

//       geocoder.geocode({ location: latlng }, (results, status) => {
//         if (status === "OK" && results[0]) {
//           let city = "";
//           let postcode = "";

//           // Extract city and postal code from address components
//           results[0].address_components.forEach((component) => {
//             if (
//               component.types.includes("locality") ||
//               component.types.includes("administrative_area_level_2")
//             ) {
//               city = component.long_name;
//             }
//             if (component.types.includes("postal_code")) {
//               postcode = component.long_name;
//             }
//           });

//           setFormData((prev) => ({
//             ...prev,
//             location: {
//               address: results[0].formatted_address,
//               latitude: lat.toString(),
//               longitude: lng.toString(),
//             },
//             zipcode: postcode || prev.zipcode,
//             // Keep city if you need it for other purposes
//             city: city || prev.city,
//           }));
//         }
//       });
//     }
//   };
//   const handleAddressSearch = async (query) => {
//     if (!query.trim() || !window.google) return;

//     const service = new window.google.maps.places.AutocompleteService();
//     service.getPlacePredictions(
//       { input: query, componentRestrictions: { country: "in" } },
//       (predictions, status) => {
//         if (
//           status === window.google.maps.places.PlacesServiceStatus.OK &&
//           predictions
//         ) {
//           setAddressSuggestions(predictions.slice(0, 5));
//           setShowSuggestions(true);
//         } else {
//           setAddressSuggestions([]);
//         }
//       }
//     );
//   };

//   // const selectAddress = (prediction) => {
//   //   const service = new window.google.maps.places.PlacesService(
//   //     document.createElement("div")
//   //   );

//   //   service.getDetails({ placeId: prediction.place_id }, (place, status) => {
//   //     if (status === window.google.maps.places.PlacesServiceStatus.OK) {
//   //       const location = place.geometry.location;
//   //       let city = "";
//   //       let postcode = "";

//   //       // Extract city and postal code
//   //       place.address_components.forEach((component) => {
//   //         if (
//   //           component.types.includes("locality") ||
//   //           component.types.includes("administrative_area_level_2")
//   //         ) {
//   //           city = component.long_name;
//   //         }
//   //         if (component.types.includes("postal_code")) {
//   //           postcode = component.long_name;
//   //         }
//   //       });

//   //       setFormData((prev) => ({
//   //         ...prev,
//   //         fullAddress: place.formatted_address,
//   //         latitude: location.lat().toString(),
//   //         longitude: location.lng().toString(),
//   //         city: city || prev.city,
//   //         postcode: postcode || prev.postcode,
//   //       }));

//   //       // Update map if visible
//   //       if (showMap && mapInstance.current) {
//   //         mapInstance.current.setCenter(location);
//   //         updateMarkerPosition(location.lat(), location.lng());
//   //       }

//   //       setShowSuggestions(false);
//   //     }
//   //   });
//   // };
//   const selectAddress = (prediction) => {
//     const service = new window.google.maps.places.PlacesService(
//       document.createElement("div")
//     );

//     service.getDetails({ placeId: prediction.place_id }, (place, status) => {
//       if (status === window.google.maps.places.PlacesServiceStatus.OK) {
//         const location = place.geometry.location;
//         let city = "";
//         let postcode = "";

//         place.address_components.forEach((component) => {
//           if (
//             component.types.includes("locality") ||
//             component.types.includes("administrative_area_level_2")
//           ) {
//             city = component.long_name;
//           }
//           if (component.types.includes("postal_code")) {
//             postcode = component.long_name;
//           }
//         });

//         setFormData((prev) => ({
//           ...prev,
//           location: {
//             address: place.formatted_address,
//             latitude: location.lat().toString(),
//             longitude: location.lng().toString(),
//           },
//           zipcode: postcode || prev.zipcode,
//           city: city || prev.city,
//         }));

//         // Update map if visible
//         if (showMap && mapInstance.current) {
//           mapInstance.current.setCenter(location);
//           updateMarkerPosition(location.lat(), location.lng());
//         }

//         setShowSuggestions(false);
//       }
//     });
//   };

//   const getCoordinates = () => {
//     if (!formData.location.address.trim()) {
//       toast.error("Please enter an address first");
//       return;
//     }

//     if (!window.google) {
//       toast.error("Google Maps is not loaded");
//       return;
//     }

//     const geocoder = new window.google.maps.Geocoder();
//     geocoder.geocode(
//       { address: formData.location.address },
//       (results, status) => {
//         if (status === "OK" && results[0]) {
//           const location = results[0].geometry.location;
//           setFormData((prev) => ({
//             ...prev,
//             latitude: location.lat().toString(),
//             longitude: location.lng().toString(),
//           }));
//           toast.success("Coordinates fetched successfully");
//         } else {
//           toast.error("Could not find coordinates for this address");
//         }
//       }
//     );
//   };

//   // const handleInputChange = (field, value) => {
//   //   setFormData((prev) => ({ ...prev, [field]: value }));

//   //   // Handle address autocomplete
//   //   if (field === "fullAddress") {
//   //     handleAddressSearch(value);
//   //   }
//   // };

//   const handleInputChange = (field, value) => {
//     if (field === "address" || field === "latitude" || field === "longitude") {
//       setFormData((prev) => ({
//         ...prev,
//         location: {
//           ...prev.location,
//           [field]: value,
//         },
//       }));
//     } else {
//       setFormData((prev) => ({ ...prev, [field]: value }));
//     }

//     // Handle address autocomplete
//     if (field === "address") {
//       handleAddressSearch(value);
//     }
//   };

//   // const handleSubmit = async () => {
//   //   // Validation
//   //   if (!formData.name.trim()) {
//   //     toast.error("Property name is required");
//   //     return;
//   //   }

//   //   if (!formData.companyId) {
//   //     toast.error("Please select a company");
//   //     return;
//   //   }

//   //   if (!formData.fullAddress.trim()) {
//   //     toast.error("Full address is required");
//   //     return;
//   //   }

//   //   try {
//   //     const propertyData = {
//   //       ...formData,
//   //       typeName: "property",
//   //     };

//   //     await onSave(propertyData);
//   //     onClose();
//   //     resetForm();
//   //   } catch (error) {
//   //     console.error("Error saving property:", error);
//   //   }
//   // };

//   const handleSubmit = async () => {
//     // Validation
//     if (!formData.name.trim()) {
//       toast.error("Property name is required");
//       return;
//     }

//     if (!formData.companyId) {
//       toast.error("Please select a company");
//       return;
//     }

//     console.log("form data", formData.location.address);
//     if (!formData.location.address.trim()) {
//       toast.error("Full address is required");
//       return;
//     }

//     try {
//       const propertyData = {
//         name: formData.name,
//         locationCode: formData.locationCode,
//         timeZone: formData.timeZone.replace(" ", ""), // Remove space to match API format
//         location: {
//           address: formData.location.address,
//           latitude: parseFloat(formData.location.latitude),
//           longitude: parseFloat(formData.location.longitude),
//         },
//         zipcode: formData.zipcode,
//         projectType: formData.projectType,
//         status: formData.isActive ? "Active" : "Inactive",
//         // Include companyId if your backend needs it
//         // companyId: formData.companyId,
//       };

//       await onSave(propertyData);
//       onClose();
//       resetForm();
//     } catch (error) {
//       console.error("Error saving property:", error);
//     }
//   };
//   // const resetForm = () => {
//   //   setFormData({
//   //     name: "",
//   //     companyId: userInfo?.role === "superuser" ? userInfo.companyId : "",
//   //     locationCode: "",
//   //     fullAddress: "",
//   //     postcode: "",
//   //     latitude: "",
//   //     longitude: "",
//   //     city: "",
//   //     timeZone: "GMT +00:00",
//   //     isActive: true,
//   //   });
//   //   setAddressSuggestions([]);
//   //   setShowSuggestions(false);
//   //   setShowMap(false);
//   // };
//   const resetForm = () => {
//     setFormData({
//       name: "",
//       companyId: userInfo?.role === "superuser" ? userInfo.companyId : "",
//       locationCode: "",
//       timeZone: "GMT +00:00",
//       location: {
//         address: "",
//         latitude: "",
//         longitude: "",
//       },
//       zipcode: "",
//       projectType: "residential",
//       status: "Active",
//     });
//     setAddressSuggestions([]);
//     setShowSuggestions(false);
//     setShowMap(false);
//   };
//   const handleClose = () => {
//     resetForm();
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[95vh] flex flex-col">
//         {/* Header */}
//         <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//           <h2 className="text-xl font-semibold text-gray-900">
//             Add New Property
//           </h2>
//           <button
//             onClick={handleClose}
//             className="text-gray-400 hover:text-gray-600 text-xl leading-none"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex-1 overflow-y-auto">
//           <div className="p-6">
//             <div className="space-y-6">
//               {/* Details Section */}
//               <div>
//                 <h3 className="text-lg font-medium text-gray-900 mb-4">
//                   Details
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {/* Company Select */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Select Company
//                     </label>
//                     <select
//                       value={formData.companyId}
//                       onChange={(e) =>
//                         handleInputChange("companyId", e.target.value)
//                       }
//                       disabled={userInfo?.role === "superuser"}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
//                     >
//                       <option value="">
//                         {userInfo?.role === "clientadmin"
//                           ? "NA"
//                           : "Select Company"}
//                       </option>
//                       {userInfo?.role === "superadmin" &&
//                         companies.map((company) => (
//                           <option key={company.id} value={company.id}>
//                             {company.name}
//                           </option>
//                         ))}
//                     </select>
//                   </div>

//                   {/* Location Name */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Location name*
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.name}
//                       onChange={(e) =>
//                         handleInputChange("name", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                       placeholder="Enter property name"
//                     />
//                   </div>

//                   {/* Location Code */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Location Code
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.locationCode}
//                       onChange={(e) =>
//                         handleInputChange("locationCode", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                       placeholder="Enter location code"
//                     />
//                   </div>

//                   {/* Timezone */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Time Zone
//                     </label>
//                     <select
//                       value={formData.timeZone}
//                       onChange={(e) =>
//                         handleInputChange("timeZone", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                     >
//                       {timezones.map((tz) => (
//                         <option key={tz} value={tz}>
//                           {tz}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 {/* Full Address with Autocomplete */}
//                 <div className="mt-4">
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Full Address
//                   </label>
//                   <div className="relative">
//                     <textarea
//                       value={formData.location.address}
//                       onChange={(e) =>
//                         handleInputChange("address", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
//                       rows="3"
//                       placeholder="Enter full address"
//                     />

//                     {/* Address Suggestions */}
//                     {showSuggestions && addressSuggestions.length > 0 && (
//                       <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 mt-1 max-h-48 overflow-y-auto">
//                         {addressSuggestions.map((suggestion, index) => (
//                           <button
//                             key={index}
//                             onClick={() => selectAddress(suggestion)}
//                             className="w-full px-3 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-sm"
//                           >
//                             {suggestion.description}
//                           </button>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Location Details Row */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//                   {/* Postcode */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Postcode/Zipcode
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.zipcode}
//                       onChange={(e) =>
//                         handleInputChange("zipcode", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                       placeholder="Enter postcode"
//                     />
//                   </div>

//                   {/* Latitude */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Latitude
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.latitude}
//                       onChange={(e) =>
//                         handleInputChange("latitude", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                       placeholder="Enter latitude"
//                     />
//                   </div>

//                   {/* Longitude */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Longitude
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.longitude}
//                       onChange={(e) =>
//                         handleInputChange("longitude", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                       placeholder="Enter longitude"
//                     />
//                   </div>
//                 </div>

//                 {/* Get Coordinates Button */}
//                 <div className="flex justify-center mt-4">
//                   <button
//                     onClick={getCoordinates}
//                     className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
//                     type="button"
//                   >
//                     <Search className="w-4 h-4" />
//                     Get Coordinates
//                   </button>
//                 </div>
//               </div>

//               {/* Map Section */}
//               <div>
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Coordinates - Scroll and long press to drop a pin
//                   </h3>
//                   <button
//                     onClick={() => setShowMap(!showMap)}
//                     className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
//                     type="button"
//                   >
//                     <MapPin className="w-4 h-4" />
//                     {showMap ? "Hide Map" : "Show Map"}
//                   </button>
//                 </div>

//                 {showMap && (
//                   <div className="border border-gray-300 rounded-lg overflow-hidden">
//                     <div
//                       ref={mapRef}
//                       className="w-full h-64"
//                       style={{ minHeight: "256px" }}
//                     />
//                     <div className="p-3 bg-gray-50 text-sm text-gray-600">
//                       Click on the map to place a pin or drag the existing pin
//                       to update coordinates
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* City Input */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   City
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.city}
//                   onChange={(e) => handleInputChange("city", e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                   placeholder="Enter city"
//                 />
//               </div>

//               {/* Status Toggle */}
//               <div className="flex items-center justify-between">
//                 <label className="text-sm font-medium text-gray-700">
//                   Status
//                 </label>
//                 <button
//                   type="button"
//                   onClick={() =>
//                     handleInputChange("isActive", !formData.isActive)
//                   }
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//                     formData.isActive ? "bg-green-500" : "bg-gray-300"
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//                       formData.isActive ? "translate-x-6" : "translate-x-1"
//                     }`}
//                   />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3 flex-shrink-0">
//           <button
//             onClick={handleClose}
//             className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
//             type="button"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={loading || !formData.name.trim() || !formData.companyId}
//             className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Saving..." : "Save Property"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddPropertyModal;

import React, { useState, useEffect, useRef } from "react";
import { X, MapPin, Search } from "lucide-react";
import { toast } from "react-hot-toast";
import { GetCtx } from "../../../contexts/CompaniesContext"; // Import the companies context

const AddPropertyModal = ({ isOpen, onClose, onSave, userInfo, loading }) => {
  console.log("userInfo", userInfo);

  // Use the companies context to fetch companies for superadmin
  const { companiesData, getAllCompanies } = GetCtx();

  const [formData, setFormData] = useState({
    name: "",
    companyId: userInfo?.companyId || "", // Initialize with user's companyId if available
    locationCode: "",
    timeZone: "GMT +00:00",
    location: {
      address: "",
      latitude: "",
      longitude: "",
    },
    zipcode: "",
    projectType: "residential", // default value
    status: "active", // or "Inactive"
  });
  console.log("formdata", formData);
  const [addressSuggestions, setAddressSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const mapRef = useRef(null);
  const autocompleteRef = useRef(null);
  const mapInstance = useRef(null);
  const markerInstance = useRef(null);

  // Timezone options
  const timezones = [
    "GMT -12:00",
    "GMT -11:00",
    "GMT -10:00",
    "GMT -09:00",
    "GMT -08:00",
    "GMT -07:00",
    "GMT -06:00",
    "GMT -05:00",
    "GMT -04:00",
    "GMT -03:00",
    "GMT -02:00",
    "GMT -01:00",
    "GMT +00:00",
    "GMT +01:00",
    "GMT +02:00",
    "GMT +03:00",
    "GMT +04:00",
    "GMT +05:00",
    "GMT +06:00",
    "GMT +07:00",
    "GMT +08:00",
    "GMT +09:00",
    "GMT +10:00",
    "GMT +11:00",
    "GMT +12:00",
  ];

  // Fetch companies when modal opens and user is superadmin
  useEffect(() => {
    if (isOpen && userInfo?.role === "superadmin") {
      getAllCompanies();
    }
  }, [userInfo?.role, getAllCompanies]);

  // Set company for different user roles
  useEffect(() => {
    if (userInfo) {
      if (userInfo.role === "clientadmin" && userInfo.companyId) {
        // For clientadmin, set their company and don't allow changes
        setFormData((prev) => ({
          ...prev,
          companyId: userInfo.companyId._id || userInfo.companyId,
        }));
      } else if (userInfo.role === "superadmin") {
        // For superadmin, allow company selection from dropdown
        setFormData((prev) => ({
          ...prev,
          companyId: "", // Reset to empty for selection
        }));
      }
    }
  }, [userInfo]);

  // Initialize Google Maps when modal opens
  useEffect(() => {
    if (isOpen && showMap) {
      initializeMap();
    }
  }, [isOpen, showMap]);

  const initializeMap = async () => {
    if (!window.google) {
      // Load Google Maps API if not already loaded
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.onload = () => {
        createMap();
      };
      document.head.appendChild(script);
    } else {
      createMap();
    }
  };

  const createMap = () => {
    if (mapRef.current && window.google) {
      const mapOptions = {
        center:
          formData.location.latitude && formData.location.longitude
            ? {
                lat: parseFloat(formData.location.latitude),
                lng: parseFloat(formData.location.longitude),
              }
            : { lat: 26.9124, lng: 75.7873 }, // Default to Jaipur
        zoom: 15,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
      };

      mapInstance.current = new window.google.maps.Map(
        mapRef.current,
        mapOptions
      );

      // Add click listener to map
      mapInstance.current.addListener("click", (event) => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        updateMarkerPosition(lat, lng);
        reverseGeocode(lat, lng);
      });

      // Add existing marker if coordinates exist
      if (formData.location.latitude && formData.location.longitude) {
        updateMarkerPosition(
          parseFloat(formData.location.latitude),
          parseFloat(formData.location.longitude)
        );
      }
    }
  };

  const updateMarkerPosition = (lat, lng) => {
    if (markerInstance.current) {
      markerInstance.current.setMap(null);
    }

    markerInstance.current = new window.google.maps.Marker({
      position: { lat, lng },
      map: mapInstance.current,
      draggable: true,
    });

    // Update form data
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        latitude: lat.toString(),
        longitude: lng.toString(),
      },
    }));

    // Add drag listener to marker
    markerInstance.current.addListener("dragend", (event) => {
      const newLat = event.latLng.lat();
      const newLng = event.latLng.lng();
      setFormData((prev) => ({
        ...prev,
        location: {
          ...prev.location,
          latitude: newLat.toString(),
          longitude: newLng.toString(),
        },
      }));
      reverseGeocode(newLat, newLng);
    });
  };

  const reverseGeocode = (lat, lng) => {
    if (window.google) {
      const geocoder = new window.google.maps.Geocoder();
      const latlng = { lat, lng };

      geocoder.geocode({ location: latlng }, (results, status) => {
        if (status === "OK" && results[0]) {
          let city = "";
          let postcode = "";

          // Extract city and postal code from address components
          results[0].address_components.forEach((component) => {
            if (
              component.types.includes("locality") ||
              component.types.includes("administrative_area_level_2")
            ) {
              city = component.long_name;
            }
            if (component.types.includes("postal_code")) {
              postcode = component.long_name;
            }
          });

          setFormData((prev) => ({
            ...prev,
            location: {
              address: results[0].formatted_address,
              latitude: lat.toString(),
              longitude: lng.toString(),
            },
            zipcode: postcode || prev.zipcode,
            // Keep city if you need it for other purposes
            city: city || prev.city,
          }));
        }
      });
    }
  };

  const handleAddressSearch = async (query) => {
    if (!query.trim() || !window.google) return;

    const service = new window.google.maps.places.AutocompleteService();
    service.getPlacePredictions(
      { input: query, componentRestrictions: { country: "in" } },
      (predictions, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          predictions
        ) {
          setAddressSuggestions(predictions.slice(0, 5));
          setShowSuggestions(true);
        } else {
          setAddressSuggestions([]);
        }
      }
    );
  };

  const selectAddress = (prediction) => {
    const service = new window.google.maps.places.PlacesService(
      document.createElement("div")
    );

    service.getDetails({ placeId: prediction.place_id }, (place, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        const location = place.geometry.location;
        let city = "";
        let postcode = "";

        place.address_components.forEach((component) => {
          if (
            component.types.includes("locality") ||
            component.types.includes("administrative_area_level_2")
          ) {
            city = component.long_name;
          }
          if (component.types.includes("postal_code")) {
            postcode = component.long_name;
          }
        });

        setFormData((prev) => ({
          ...prev,
          location: {
            address: place.formatted_address,
            latitude: location.lat().toString(),
            longitude: location.lng().toString(),
          },
          zipcode: postcode || prev.zipcode,
          city: city || prev.city,
        }));

        // Update map if visible
        if (showMap && mapInstance.current) {
          mapInstance.current.setCenter(location);
          updateMarkerPosition(location.lat(), location.lng());
        }

        setShowSuggestions(false);
      }
    });
  };

  const getCoordinates = () => {
    if (!formData.location.address.trim()) {
      toast.error("Please enter an address first");
      return;
    }

    if (!window.google) {
      toast.error("Google Maps is not loaded");
      return;
    }

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode(
      { address: formData.location.address },
      (results, status) => {
        if (status === "OK" && results[0]) {
          const location = results[0].geometry.location;
          setFormData((prev) => ({
            ...prev,
            location: {
              ...prev.location,
              latitude: location.lat().toString(),
              longitude: location.lng().toString(),
            },
          }));
          toast.success("Coordinates fetched successfully");
        } else {
          toast.error("Could not find coordinates for this address");
        }
      }
    );
  };

  const handleInputChange = (field, value) => {
    if (field === "address" || field === "latitude" || field === "longitude") {
      setFormData((prev) => ({
        ...prev,
        location: {
          ...prev.location,
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }

    // Handle address autocomplete
    if (field === "address") {
      handleAddressSearch(value);
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.name.trim()) {
      toast.error("Property name is required");
      return;
    }

    if (!formData.companyId) {
      toast.error("Please select a company");
      return;
    }

    console.log("form data", formData.location.address);
    if (!formData.location.address.trim()) {
      toast.error("Full address is required");
      return;
    }

    try {
      const propertyData = {
        name: formData.name,
        locationCode: formData.locationCode,
        timeZone: formData.timeZone.replace(" ", ""), // Remove space to match API format
        location: {
          address: formData.location.address,
          latitude: parseFloat(formData.location.latitude),
          longitude: parseFloat(formData.location.longitude),
        },
        zipcode: formData.zipcode,
        projectType: formData.projectType,
        status: formData.status ? "active" : "inactive",
        companyId: formData.companyId, // Include companyId in the data sent to API
      };

      await onSave(propertyData);
      onClose();
      resetForm();
    } catch (error) {
      console.error("Error saving property:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      companyId:
        userInfo?.role === "clientadmin"
          ? userInfo?.companyId?._id || userInfo?.companyId
          : "",
      locationCode: "",
      timeZone: "GMT +00:00",
      location: {
        address: "",
        latitude: "",
        longitude: "",
      },
      zipcode: "",
      projectType: "residential",
      status: "active",
    });
    setAddressSuggestions([]);
    setShowSuggestions(false);
    setShowMap(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Helper function to get company name for display
  const getCompanyDisplayName = () => {
    if (userInfo?.role === "clientadmin" && userInfo?.companyName) {
      return userInfo.companyName;
    }
    return "Select Company";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">
            Add New Property
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="space-y-6">
              {/* Details Section */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Company Select */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Company
                    </label>
                    <select
                      value={formData.companyId}
                      onChange={(e) =>
                        handleInputChange("companyId", e.target.value)
                      }
                      disabled={userInfo?.role === "clientadmin"}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">{getCompanyDisplayName()}</option>
                      {userInfo?.role === "superadmin" &&
                        companiesData.map((company) => (
                          <option key={company._id} value={company._id}>
                            {company.companyName}
                          </option>
                        ))}
                    </select>
                    {userInfo?.role === "clientadmin" && (
                      <p className="mt-1 text-xs text-gray-500">
                        Company is automatically selected based on your role
                      </p>
                    )}
                  </div>

                  {/* Location Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location name*
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter property name"
                    />
                  </div>

                  {/* Location Code */}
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter location code"
                    />
                  </div>

                  {/* Timezone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time Zone
                    </label>
                    <select
                      value={formData.timeZone}
                      onChange={(e) =>
                        handleInputChange("timeZone", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      {timezones.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Full Address with Autocomplete */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Address*
                  </label>
                  <div className="relative">
                    <textarea
                      value={formData.location.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                      rows="3"
                      placeholder="Enter full address"
                    />

                    {/* Address Suggestions */}
                    {showSuggestions && addressSuggestions.length > 0 && (
                      <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 mt-1 max-h-48 overflow-y-auto">
                        {addressSuggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => selectAddress(suggestion)}
                            className="w-full px-3 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-sm"
                          >
                            {suggestion.description}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Location Details Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  {/* Postcode */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Postcode/Zipcode
                    </label>
                    <input
                      type="text"
                      value={formData.zipcode}
                      onChange={(e) =>
                        handleInputChange("zipcode", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter postcode"
                    />
                  </div>

                  {/* Latitude */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Latitude
                    </label>
                    <input
                      type="text"
                      value={formData.location.latitude}
                      onChange={(e) =>
                        handleInputChange("latitude", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter latitude"
                    />
                  </div>

                  {/* Longitude */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Longitude
                    </label>
                    <input
                      type="text"
                      value={formData.location.longitude}
                      onChange={(e) =>
                        handleInputChange("longitude", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter longitude"
                    />
                  </div>
                </div>

                {/* Get Coordinates Button */}
                <div className="flex justify-center mt-4">
                  <button
                    onClick={getCoordinates}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
                    type="button"
                  >
                    <Search className="w-4 h-4" />
                    Get Coordinates
                  </button>
                </div>
              </div>

              {/* Map Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Coordinates - Scroll and long press to drop a pin
                  </h3>
                  <button
                    onClick={() => setShowMap(!showMap)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
                    type="button"
                  >
                    <MapPin className="w-4 h-4" />
                    {showMap ? "Hide Map" : "Show Map"}
                  </button>
                </div>

                {showMap && (
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <div
                      ref={mapRef}
                      className="w-full h-64"
                      style={{ minHeight: "256px" }}
                    />
                    <div className="p-3 bg-gray-50 text-sm text-gray-600">
                      Click on the map to place a pin or drag the existing pin
                      to update coordinates
                    </div>
                  </div>
                )}
              </div>

              {/* Project Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) =>
                    handleInputChange("projectType", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="mixed">Mixed Use</option>
                </select>
              </div>

              {/* Status */}
              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange("status", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="Active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div> */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, status: !prev.status }))
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.status ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.status ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            type="button"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !formData.name.trim() || !formData.companyId}
            className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Property"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPropertyModal;
