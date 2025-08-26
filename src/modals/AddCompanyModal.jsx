// import React, { useState, useEffect } from "react";
// import UploadToSpace from "../utils/uploadToSpace";
// import AddAssignModal from "./AddAssignModal";
// import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// const AddCompanyModal = ({
//   isOpen,
//   onClose,
//   onSave,
//   editingCompany,
//   previewUrl,
//   setPreviewUrl,
//   file,
//   setFile,
// }) => {
//   const [formData, setFormData] = useState({
//     companyName: "",
//     shortName: "",
//     logo: null,
//     address: "",
//     city: "",
//     state: "",
//     country: "",
//     image: "",
//     status: "active",
//   });

//   const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
//   const [touchedFields, setTouchedFields] = useState({});
//   const [showAllErrors, setShowAllErrors] = useState(false);

//   // S3 Image handling states - similar to defects

//   const [imageUploading, setImageUploading] = useState(false);
//   const [uploadedImageKey, setUploadedImageKey] = useState("");

//   // S3 Client setup
//   const s3 = new S3Client({
//     region: import.meta.env.VITE_REGION,
//     endpoint: import.meta.env.VITE_ENDPOINT,
//     credentials: {
//       accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
//       secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
//     },
//     forcePathStyle: true,
//   });

//   console.log({ file }, "selected file");

//   useEffect(() => {
//     if (editingCompany) {
//       console.log({ editingCompany });

//       setFormData({
//         id: editingCompany?._id,
//         companyName: editingCompany?.companyName || "",
//         shortName: editingCompany?.shortName || "",
//         logo: editingCompany?.image || null,
//         address: editingCompany?.location?.address || "",
//         city: editingCompany?.location?.city || "",
//         state: editingCompany?.location?.state || "",
//         country: editingCompany?.location?.country || "",
//         status: editingCompany?.status || "active",
//         image: editingCompany?.image || "",
//       });

//       // Set the initial image
//       setUploadedImageKey(editingCompany.image || "");

//       // Set preview URL
//       if (editingCompany.image) {
//         if (editingCompany.image.startsWith("http")) {
//           setPreviewUrl(editingCompany.image);
//         } else {
//           setPreviewUrl(
//             `${import.meta.env.VITE_ENDPOINT}/${
//               import.meta.env.VITE_BUCKET_NAME
//             }/${editingCompany.image}`
//           );
//         }
//       }
//     } else {
//       resetForm();
//     }
//   }, [editingCompany, isOpen]);

//   // Set preview URL when image changes
//   useEffect(() => {
//     if (formData?.image) {
//       setPreviewUrl(
//         `${import.meta.env.VITE_ENDPOINT}/${import.meta.env.VITE_BUCKET_NAME}/${
//           formData.image
//         }`
//       );
//     }
//   }, [formData.image]);
//   console.log({ formData });

//   const resetForm = () => {
//     setFormData({
//       companyName: "",
//       shortName: "",
//       // logo: null,
//       address: "",
//       city: "",
//       state: "",
//       country: "",
//       status: "active",
//       image: "",
//     });
//     setPreviewUrl("");
//     setUploadedImageKey("");
//     setFile(null);
//     setTouchedFields({});
//     setShowAllErrors(false);
//     setImageUploading(false);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Handle field blur (mark as touched)
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//   };

//   // S3 Upload function - similar to defects
//   const handleUpload = async (fileToUpload = file) => {
//     if (!fileToUpload) return uploadedImageKey;

//     setImageUploading(true);

//     try {
//       // Generate a unique filename
//       const fileExtension = fileToUpload.name.split(".").pop();
//       const uniqueName = `companies/${Date.now()}-${Math.random()
//         .toString(36)
//         .substring(2, 9)}.${fileExtension}`;

//       // Convert File to ArrayBuffer for proper streaming
//       const arrayBuffer = await fileToUpload.arrayBuffer();

//       // Create the command with ArrayBuffer
//       const command = new PutObjectCommand({
//         Bucket: import.meta.env.VITE_BUCKET_NAME,
//         Key: uniqueName,
//         Body: arrayBuffer,
//         ACL: "public-read",
//         ContentType: fileToUpload.type,
//         ContentLength: fileToUpload.size,
//       });

//       // Execute the upload
//       await s3.send(command);

//       // Update states
//       setUploadedImageKey(uniqueName);

//       // Construct full URL for preview
//       const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
//         import.meta.env.VITE_BUCKET_NAME
//       }/${uniqueName}`;
//       setPreviewUrl(fullUrl);

//       return uniqueName;
//     } catch (err) {
//       console.error("Upload error:", err);
//       alert("Upload failed: " + err.message);
//       return uploadedImageKey;
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   // Handle successful upload from UploadToSpace component
//   const handleUploadSuccess = (imageKey, uploadedFile) => {
//     setUploadedImageKey(imageKey);
//     setFormData((prev) => ({
//       ...prev,
//       logo: imageKey,
//       image: imageKey,
//     }));

//     // Create preview URL
//     const previewUrl = `${import.meta.env.VITE_ENDPOINT}/${
//       import.meta.env.VITE_BUCKET_NAME
//     }/${imageKey}`;
//     setPreviewUrl(previewUrl);
//     console.log("previewUrl", previewUrl);
//   };

//   // Handle upload error
//   const handleUploadError = (errorMessage) => {
//     console.error("Upload error:", errorMessage);
//     alert(errorMessage);
//     setImageUploading(false);
//   };

//   const handleUploadStart = () => {
//     setImageUploading(true);
//   };

//   // Check if form is valid
//   const isFormValid =
//     formData.companyName.trim() !== "" &&
//     formData.shortName.trim() !== "" &&
//     // uploadedImageKey !== "" &&
//     formData.address.trim() !== "" &&
//     formData.city.trim() !== "" &&
//     formData.state.trim() !== "" &&
//     formData.country.trim() !== "";

//   // Check if a field should show error
//   const shouldShowError = (fieldName) => {
//     return showAllErrors || touchedFields[fieldName];
//   };

//   // Field validations
//   const isCompanyNameValid = formData.companyName.trim() !== "";
//   const isShortNameValid = formData.shortName.trim() !== "";
//   const isLogoValid = uploadedImageKey !== "";
//   const isAddressValid = formData.address.trim() !== "";
//   const isCityValid = formData.city.trim() !== "";
//   const isStateValid = formData.state.trim() !== "";
//   const isCountryValid = formData.country.trim() !== "";

//   const handleSubmit = async () => {
//     if (!isFormValid) {
//       setShowAllErrors(true);
//       return;
//     }

//     try {
//       // Upload image if a new file was selected
//       const finalImageKey = await handleUpload();

//       const obj = {
//         ...formData,
//         imageUrl: finalImageKey,
//         image: finalImageKey, // Ensure consistency
//       };

//       await onSave(obj);
//       resetForm();
//     } catch (error) {
//       console.error("Error saving company:", error);
//       alert("Error saving company. Please try again.");
//     }
//   };

//   const handleCancel = () => {
//     resetForm();
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <>
//       <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//         <div
//           className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
//           style={{ scrollbarWidth: "none" }}
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//             <h2 className="text-lg sm:text-xl font-medium text-red-400">
//               {editingCompany
//                 ? "Edit Company/Department"
//                 : "Add Company/Department"}
//             </h2>
//             <button
//               onClick={handleCancel}
//               className="text-gray-400 hover:text-gray-600 p-1"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//           </div>

//           {/* Content */}
//           <div className="p-4 sm:p-6 overflow-y-auto">
//             <div className="space-y-4 sm:space-y-2">
//               <div className="flex items-center space-x-4">
//                 <div className="flex-shrink-0">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Upload Logo *
//                   </label>

//                   {/* UploadToSpace component */}
//                   <UploadToSpace
//                     file={file}
//                     setFile={setFile}
//                     previewUrl={previewUrl}
//                     setPreviewUrl={setPreviewUrl}
//                     onUploadSuccess={handleUploadSuccess}
//                     onUploadError={handleUploadError}
//                     onUploadStart={handleUploadStart}
//                     initialImage={editingCompany?.image || ""}
//                     className="w-20 h-25"
//                   />

//                   {/* {imageUploading && (
//                     <div className="text-center mt-2">
//                       <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
//                       <p className="text-xs text-gray-600 mt-1">Uploading...</p>
//                     </div>
//                   )} */}

//                   {shouldShowError("logo") && !isLogoValid && (
//                     <p className="text-red-500 text-xs mt-1">
//                       Company logo is required
//                     </p>
//                   )}
//                 </div>

//                 <div className="flex-1 space-y-3 min-w-0">
//                   <div>
//                     <input
//                       type="text"
//                       name="companyName"
//                       value={formData.companyName}
//                       onChange={handleInputChange}
//                       onBlur={() => handleBlur("companyName")}
//                       placeholder="Company / Department *"
//                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
//                         shouldShowError("companyName") && !isCompanyNameValid
//                           ? "border-red-500"
//                           : "border-gray-300"
//                       }`}
//                     />
//                     {shouldShowError("companyName") && !isCompanyNameValid && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Company/Department name is required
//                       </p>
//                     )}
//                   </div>
//                   <div>
//                     <input
//                       type="text"
//                       name="shortName"
//                       value={formData.shortName}
//                       onChange={handleInputChange}
//                       onBlur={() => handleBlur("shortName")}
//                       placeholder="Short Name *"
//                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
//                         shouldShowError("shortName") && !isShortNameValid
//                           ? "border-red-500"
//                           : "border-gray-300"
//                       }`}
//                     />
//                     {shouldShowError("shortName") && !isShortNameValid && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Short name is required
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//               <p className="text-xs text-gray-500">
//                 * png, jpg file formats are allowed. size limit up to 5MB is
//                 supported
//               </p>

//               <div className="rounded-md p-4">
//                 <div className="space-y-3">
//                   <div>
//                     <input
//                       type="text"
//                       name="address"
//                       value={formData.address}
//                       onChange={handleInputChange}
//                       onBlur={() => handleBlur("address")}
//                       placeholder="Company Address *"
//                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                         shouldShowError("address") && !isAddressValid
//                           ? "border-red-500"
//                           : "border-gray-300"
//                       }`}
//                     />
//                     {shouldShowError("address") && !isAddressValid && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Company address is required
//                       </p>
//                     )}
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <input
//                         type="text"
//                         name="city"
//                         value={formData.city}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("city")}
//                         placeholder="City *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                           shouldShowError("city") && !isCityValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />
//                       {shouldShowError("city") && !isCityValid && (
//                         <p className="text-red-500 text-xs mt-1">
//                           City is required
//                         </p>
//                       )}
//                     </div>
//                     <div>
//                       <input
//                         type="text"
//                         name="state"
//                         value={formData.state}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("state")}
//                         placeholder="State *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                           shouldShowError("state") && !isStateValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />
//                       {shouldShowError("state") && !isStateValid && (
//                         <p className="text-red-500 text-xs mt-1">
//                           State is required
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                   <div>
//                     <input
//                       type="text"
//                       name="country"
//                       value={formData.country}
//                       onChange={handleInputChange}
//                       onBlur={() => handleBlur("country")}
//                       placeholder="Country *"
//                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                         shouldShowError("country") && !isCountryValid
//                           ? "border-red-500"
//                           : "border-gray-300"
//                       }`}
//                     />
//                     {shouldShowError("country") && !isCountryValid && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Country is required
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-6">
//                 <label className="flex items-center cursor-pointer">
//                   <input
//                     type="radio"
//                     name="status"
//                     value="active"
//                     checked={formData.status === "active"}
//                     onChange={handleInputChange}
//                     className="sr-only"
//                   />
//                   <div
//                     className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                       formData.status === "active"
//                         ? "border-red-500 bg-red-500"
//                         : "border-gray-300"
//                     }`}
//                   >
//                     {formData.status === "active" && (
//                       <div className="w-2 h-2 bg-white rounded-full"></div>
//                     )}
//                   </div>
//                   <span className="ml-2 text-gray-700 text-sm">Active</span>
//                 </label>

//                 <label className="flex items-center cursor-pointer">
//                   <input
//                     type="radio"
//                     name="status"
//                     value="inactive"
//                     checked={formData.status === "inactive"}
//                     onChange={handleInputChange}
//                     className="sr-only"
//                   />
//                   <div
//                     className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                       formData.status === "inactive"
//                         ? "border-red-500 bg-red-500"
//                         : "border-gray-300"
//                     }`}
//                   >
//                     {formData.status === "inactive" && (
//                       <div className="w-2 h-2 bg-white rounded-full"></div>
//                     )}
//                   </div>
//                   <span className="ml-2 text-gray-700 text-sm">In-active</span>
//                 </label>
//               </div>

//               <div className="flex space-x-3 pt-4">
//                 <button
//                   onClick={handleSubmit}
//                   className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {editingCompany ? "Update" : "Save"}
//                 </button>
//                 <button
//                   onClick={handleCancel}
//                   className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//                 >
//                   Cancel
//                 </button>
//                 {editingCompany && (
//                   <button
//                     onClick={() => setIsAssignModalOpen(true)}
//                     className="bg-gray-500 hover:bg-gray-700 text-white px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//                   >
//                     Add Assign
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <AddAssignModal
//         companyId={formData?.id}
//         isOpen={isAssignModalOpen}
//         onClose={() => setIsAssignModalOpen(false)}
//       />
//     </>
//   );
// };

// export default AddCompanyModal;

// import React, { useState, useEffect, useRef } from "react";
// import UploadToSpace from "../utils/uploadToSpace";
// import AddAssignModal from "./AddAssignModal";
// import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
// import { MapPin, Search } from "lucide-react";
// import toast from "react-hot-toast";

// const AddCompanyModal = ({
//   isOpen,
//   onClose,
//   onSave,
//   editingCompany,
//   previewUrl,
//   setPreviewUrl,
//   file,
//   setFile,
// }) => {
//   const [formData, setFormData] = useState({
//     companyName: "",
//     shortName: "",
//     logo: null,
//     address: "",
//     city: "",
//     state: "",
//     country: "",
//     image: "",
//     status: "active",
//     // Add location fields for map integration
//     location: {
//       address: "",
//       latitude: "",
//       longitude: "",
//     },
//     zipcode: "",
//   });

//   const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
//   const [touchedFields, setTouchedFields] = useState({});
//   const [showAllErrors, setShowAllErrors] = useState(false);

//   // S3 Image handling states - similar to defects
//   const [imageUploading, setImageUploading] = useState(false);
//   const [uploadedImageKey, setUploadedImageKey] = useState("");

//   // Map integration states
//   const [addressSuggestions, setAddressSuggestions] = useState([]);
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [showMap, setShowMap] = useState(false);
//   const mapRef = useRef(null);
//   const autocompleteRef = useRef(null);
//   const mapInstance = useRef(null);
//   const markerInstance = useRef(null);
//   const mapkey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

//   // S3 Client setup
//   const s3 = new S3Client({
//     region: import.meta.env.VITE_REGION,
//     endpoint: import.meta.env.VITE_ENDPOINT,
//     credentials: {
//       accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
//       secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
//     },
//     forcePathStyle: true,
//   });

//   console.log({ file }, "selected file");

//   useEffect(() => {
//     if (editingCompany) {
//       console.log({ editingCompany });

//       setFormData({
//         id: editingCompany?._id,
//         companyName: editingCompany?.companyName || "",
//         shortName: editingCompany?.shortName || "",
//         logo: editingCompany?.image || null,
//         address: editingCompany?.location?.address || "",
//         city: editingCompany?.location?.city || "",
//         state: editingCompany?.location?.state || "",
//         country: editingCompany?.location?.country || "",
//         status: editingCompany?.status || "active",
//         image: editingCompany?.image || "",
//         // Map integration fields
//         location: {
//           address: editingCompany?.location?.address || "",
//           latitude: editingCompany?.location?.latitude || "",
//           longitude: editingCompany?.location?.longitude || "",
//         },
//         zipcode: editingCompany?.location?.zipcode || "",
//       });

//       // Set the initial image
//       setUploadedImageKey(editingCompany.image || "");

//       // Set preview URL
//       if (editingCompany.image) {
//         if (editingCompany.image.startsWith("http")) {
//           setPreviewUrl(editingCompany.image);
//         } else {
//           setPreviewUrl(
//             `${import.meta.env.VITE_ENDPOINT}/${
//               import.meta.env.VITE_BUCKET_NAME
//             }/${editingCompany.image}`
//           );
//         }
//       }
//     } else {
//       resetForm();
//     }
//   }, [editingCompany, isOpen]);

//   // Initialize Google Maps when modal opens and map is shown
//   useEffect(() => {
//     if (isOpen && showMap) {
//       initializeMap();
//     }
//   }, [isOpen, showMap]);

//   // Set preview URL when image changes
//   useEffect(() => {
//     if (formData?.image) {
//       setPreviewUrl(
//         `${import.meta.env.VITE_ENDPOINT}/${import.meta.env.VITE_BUCKET_NAME}/${
//           formData.image
//         }`
//       );
//     }
//   }, [formData.image]);

//   console.log({ formData });

//   const initializeMap = async () => {
//     if (!window.google) {
//       // Load Google Maps API if not already loaded
//       const script = document.createElement("script");
//       script.src = `https://maps.googleapis.com/maps/api/js?key=${mapkey}&libraries=places`;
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
//           formData.location.latitude && formData.location.longitude
//             ? {
//                 lat: parseFloat(formData.location.latitude),
//                 lng: parseFloat(formData.location.longitude),
//               }
//             : { lat: 26.9124, lng: 75.7873 }, // Default to Jaipur
//         zoom: 15,
//         mapTypeId: window.google.maps.MapTypeId.ROADMAP,
//       };

//       mapInstance.current = new window.google.maps.Map(
//         mapRef.current,
//         mapOptions
//       );

//       const locationButton = document.createElement("button");
//       locationButton.textContent = "📍 My Location";
//       locationButton.classList.add("custom-map-control-button");

//       mapInstance.current.controls[
//         window.google.maps.ControlPosition.BOTTOM_CENTER
//       ].push(locationButton);

//       locationButton.addEventListener("click", () => {
//         if (navigator.geolocation) {
//           navigator.geolocation.getCurrentPosition(
//             (position) => {
//               const pos = {
//                 lat: position.coords.latitude,
//                 lng: position.coords.longitude,
//               };

//               mapInstance.current.setCenter(pos);
//               updateMarkerPosition(pos.lat, pos.lng);
//               reverseGeocode(pos.lat, pos.lng);
//             },
//             () => {
//               toast.error("Error: Unable to fetch your location");
//             }
//           );
//         } else {
//           toast.error("Geolocation is not supported by your browser");
//         }
//       });

//       if (formData.location.latitude && formData.location.longitude) {
//         updateMarkerPosition(
//           parseFloat(formData.location.latitude),
//           parseFloat(formData.location.longitude)
//         );
//       }

//       // Add click listener to map
//       mapInstance.current.addListener("click", (event) => {
//         const lat = event.latLng.lat();
//         const lng = event.latLng.lng();
//         updateMarkerPosition(lat, lng);
//         reverseGeocode(lat, lng);
//       });

//       // Add existing marker if coordinates exist
//       if (formData.location.latitude && formData.location.longitude) {
//         updateMarkerPosition(
//           parseFloat(formData.location.latitude),
//           parseFloat(formData.location.longitude)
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
//       location: {
//         ...prev.location,
//         latitude: lat.toString(),
//         longitude: lng.toString(),
//       },
//     }));

//     // Add drag listener to marker
//     markerInstance.current.addListener("dragend", (event) => {
//       const newLat = event.latLng.lat();
//       const newLng = event.latLng.lng();
//       setFormData((prev) => ({
//         ...prev,
//         location: {
//           ...prev.location,
//           latitude: newLat.toString(),
//           longitude: newLng.toString(),
//         },
//       }));
//       reverseGeocode(newLat, newLng);
//     });
//   };

//   const reverseGeocode = (lat, lng) => {
//     if (window.google) {
//       const geocoder = new window.google.maps.Geocoder();
//       const latlng = { lat, lng };

//       geocoder.geocode({ location: latlng }, (results, status) => {
//         if (status === "OK" && results[0]) {
//           let city = "";
//           let postcode = "";
//           let state = "";
//           let country = "";

//           // Extract components from address
//           results[0].address_components.forEach((component) => {
//             if (
//               component.types.includes("locality") ||
//               component.types.includes("administrative_area_level_2")
//             ) {
//               city = component.long_name;
//             }
//             if (component.types.includes("administrative_area_level_1")) {
//               state = component.long_name;
//             }
//             if (component.types.includes("country")) {
//               country = component.long_name;
//             }
//             if (component.types.includes("postal_code")) {
//               postcode = component.long_name;
//             }
//           });

//           setFormData((prev) => ({
//             ...prev,
//             address: results[0].formatted_address,
//             location: {
//               address: results[0].formatted_address,
//               latitude: lat.toString(),
//               longitude: lng.toString(),
//             },
//             zipcode: postcode || prev.zipcode,
//             city: city || prev.city,
//             state: state || prev.state,
//             country: country || prev.country,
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

//   const selectAddress = (prediction) => {
//     const service = new window.google.maps.places.PlacesService(
//       document.createElement("div")
//     );

//     service.getDetails({ placeId: prediction.place_id }, (place, status) => {
//       if (status === window.google.maps.places.PlacesServiceStatus.OK) {
//         const location = place.geometry.location;
//         let city = "";
//         let postcode = "";
//         let state = "";
//         let country = "";

//         place.address_components.forEach((component) => {
//           if (
//             component.types.includes("locality") ||
//             component.types.includes("administrative_area_level_2")
//           ) {
//             city = component.long_name;
//           }
//           if (component.types.includes("administrative_area_level_1")) {
//             state = component.long_name;
//           }
//           if (component.types.includes("country")) {
//             country = component.long_name;
//           }
//           if (component.types.includes("postal_code")) {
//             postcode = component.long_name;
//           }
//         });

//         setFormData((prev) => ({
//           ...prev,
//           address: place.formatted_address,
//           location: {
//             address: place.formatted_address,
//             latitude: location.lat().toString(),
//             longitude: location.lng().toString(),
//           },
//           zipcode: postcode || prev.zipcode,
//           city: city || prev.city,
//           state: state || prev.state,
//           country: country || prev.country,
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
//     if (!formData.address.trim()) {
//       toast.error("Please enter an address first");
//       return;
//     }

//     if (!window.google) {
//       toast.error("Google Maps is not loaded");
//       return;
//     }

//     const geocoder = new window.google.maps.Geocoder();
//     geocoder.geocode({ address: formData.address }, (results, status) => {
//       if (status === "OK" && results[0]) {
//         const location = results[0].geometry.location;
//         setFormData((prev) => ({
//           ...prev,
//           location: {
//             ...prev.location,
//             latitude: location.lat().toString(),
//             longitude: location.lng().toString(),
//           },
//         }));

//         toast.success("Coordinates fetched successfully");
//       } else {
//         toast.error("Could not find coordinates for this address");
//       }
//     });
//   };

//   const resetForm = () => {
//     setFormData({
//       companyName: "",
//       shortName: "",
//       address: "",
//       city: "",
//       state: "",
//       country: "",
//       status: "active",
//       image: "",
//       location: {
//         address: "",
//         latitude: "",
//         longitude: "",
//       },
//       zipcode: "",
//     });
//     setPreviewUrl("");
//     setUploadedImageKey("");
//     setFile(null);
//     setTouchedFields({});
//     setShowAllErrors(false);
//     setImageUploading(false);
//     setAddressSuggestions([]);
//     setShowSuggestions(false);
//     setShowMap(false);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     // Handle address field specially for autocomplete
//     if (name === "address") {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//         location: {
//           ...prev.location,
//           address: value,
//         },
//       }));
//       handleAddressSearch(value);
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//       }));
//     }
//   };

//   // Handle field blur (mark as touched)
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//   };

//   // S3 Upload function - similar to defects
//   const handleUpload = async (fileToUpload = file) => {
//     if (!fileToUpload) return uploadedImageKey;

//     setImageUploading(true);

//     try {
//       // Generate a unique filename
//       const fileExtension = fileToUpload.name.split(".").pop();
//       const uniqueName = `companies/${Date.now()}-${Math.random()
//         .toString(36)
//         .substring(2, 9)}.${fileExtension}`;

//       // Convert File to ArrayBuffer for proper streaming
//       const arrayBuffer = await fileToUpload.arrayBuffer();

//       // Create the command with ArrayBuffer
//       const command = new PutObjectCommand({
//         Bucket: import.meta.env.VITE_BUCKET_NAME,
//         Key: uniqueName,
//         Body: arrayBuffer,
//         ACL: "public-read",
//         ContentType: fileToUpload.type,
//         ContentLength: fileToUpload.size,
//       });

//       // Execute the upload
//       await s3.send(command);

//       // Update states
//       setUploadedImageKey(uniqueName);

//       // Construct full URL for preview
//       const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
//         import.meta.env.VITE_BUCKET_NAME
//       }/${uniqueName}`;
//       setPreviewUrl(fullUrl);

//       return uniqueName;
//     } catch (err) {
//       console.error("Upload error:", err);

//       toast.error("Upload failed: " + err.message);
//       return uploadedImageKey;
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   // Handle successful upload from UploadToSpace component
//   const handleUploadSuccess = (imageKey, uploadedFile) => {
//     setUploadedImageKey(imageKey);
//     setFormData((prev) => ({
//       ...prev,
//       logo: imageKey,
//       image: imageKey,
//     }));

//     // Create preview URL
//     const previewUrl = `${import.meta.env.VITE_ENDPOINT}/${
//       import.meta.env.VITE_BUCKET_NAME
//     }/${imageKey}`;
//     setPreviewUrl(previewUrl);
//     console.log("previewUrl", previewUrl);
//   };

//   // Handle upload error
//   const handleUploadError = (errorMessage) => {
//     console.error("Upload error:", errorMessage);
//     alert(errorMessage);
//     setImageUploading(false);
//   };

//   const handleUploadStart = () => {
//     setImageUploading(true);
//   };

//   // Check if form is valid
//   const isFormValid =
//     formData.companyName.trim() !== "" &&
//     formData.shortName.trim() !== "" &&
//     formData.address.trim() !== "";
//   // formData.city.trim() !== "" &&
//   // formData.state.trim() !== "" &&
//   // formData.country.trim() !== "";

//   // Check if a field should show error
//   const shouldShowError = (fieldName) => {
//     return showAllErrors || touchedFields[fieldName];
//   };

//   // Field validations
//   const isCompanyNameValid = formData.companyName.trim() !== "";
//   const isShortNameValid = formData.shortName.trim() !== "";
//   const isLogoValid = uploadedImageKey !== "";
//   const isAddressValid = formData.address.trim() !== "";
//   // const isCityValid = formData.city.trim() !== "";
//   // const isStateValid = formData.state.trim() !== "";
//   // const isCountryValid = formData.country.trim() !== "";

//   const handleSubmit = async () => {
//     if (!isFormValid) {
//       setShowAllErrors(true);
//       console.log("error in forms");
//       return;
//     }

//     try {
//       // Upload image if a new file was selected
//       const finalImageKey = await handleUpload();

//       const obj = {
//         ...formData,
//         imageUrl: finalImageKey,
//         image: finalImageKey, // Ensure consistency
//         location: {
//           address: formData.address,
//           //city: formData.city,
//           // state: formData.state,
//           //country: formData.country,
//           latitude: formData.location.latitude,
//           longitude: formData.location.longitude,
//         },
//         //zipcode: formData.zipcode,
//       };

//       await onSave(obj);
//       resetForm();
//     } catch (error) {
//       console.error("Error saving company:", error);

//       toast.error("Error saving company. Please try again.");
//     }
//   };

//   const handleCancel = () => {
//     resetForm();
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <>
//       <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//         <div
//           className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[95vh] flex flex-col"
//           style={{ scrollbarWidth: "none" }}
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//             <h2 className="text-lg sm:text-xl font-medium text-red-400">
//               {editingCompany
//                 ? "Edit Company/Department"
//                 : "Add Company/Department"}
//             </h2>
//             <button
//               onClick={handleCancel}
//               className="text-gray-400 hover:text-gray-600 p-1"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//           </div>

//           {/* Content */}
//           <div className="flex-1 overflow-y-auto">
//             <div className="p-4 sm:p-6">
//               <div className="space-y-4 sm:space-y-6">
//                 <div className="flex items-center space-x-4">
//                   <div className="flex-shrink-0">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Upload Logo *
//                     </label>

//                     {/* UploadToSpace component */}
//                     <UploadToSpace
//                       file={file}
//                       setFile={setFile}
//                       previewUrl={previewUrl}
//                       setPreviewUrl={setPreviewUrl}
//                       onUploadSuccess={handleUploadSuccess}
//                       onUploadError={handleUploadError}
//                       onUploadStart={handleUploadStart}
//                       initialImage={editingCompany?.image || ""}
//                       className="w-20 h-25"
//                     />

//                     {shouldShowError("logo") && !isLogoValid && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Company logo is required
//                       </p>
//                     )}
//                   </div>

//                   <div className="flex-1 space-y-3 min-w-0">
//                     <div>
//                       <input
//                         type="text"
//                         name="companyName"
//                         value={formData.companyName}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("companyName")}
//                         placeholder="Company / Department *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
//                           shouldShowError("companyName") && !isCompanyNameValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />
//                       {shouldShowError("companyName") &&
//                         !isCompanyNameValid && (
//                           <p className="text-red-500 text-xs mt-1">
//                             Company/Department name is required
//                           </p>
//                         )}
//                     </div>
//                     <div>
//                       <input
//                         type="text"
//                         name="shortName"
//                         value={formData.shortName}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("shortName")}
//                         placeholder="Short Name *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
//                           shouldShowError("shortName") && !isShortNameValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />
//                       {shouldShowError("shortName") && !isShortNameValid && (
//                         <p className="text-red-500 text-xs mt-1">
//                           Short name is required
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <p className="text-xs text-gray-500">
//                   * png, jpg file formats are allowed. size limit up to 5MB is
//                   supported
//                 </p>

//                 <div className="rounded-md p-4">
//                   <div className="space-y-3">
//                     <div className="relative">
//                       <input
//                         type="text"
//                         name="address"
//                         value={formData.address}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("address")}
//                         placeholder="Company Address *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                           shouldShowError("address") && !isAddressValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />

//                       {/* Address Suggestions */}
//                       {showSuggestions && addressSuggestions.length > 0 && (
//                         <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 mt-1 max-h-48 overflow-y-auto">
//                           {addressSuggestions.map((suggestion, index) => (
//                             <button
//                               key={index}
//                               onClick={() => selectAddress(suggestion)}
//                               className="w-full px-3 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-sm"
//                             >
//                               {suggestion.description}
//                             </button>
//                           ))}
//                         </div>
//                       )}

//                       {shouldShowError("address") && !isAddressValid && (
//                         <p className="text-red-500 text-xs mt-1">
//                           Company address is required
//                         </p>
//                       )}
//                     </div>

//                     {/* Coordinates Section */}
//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <input
//                           type="text"
//                           value={formData.location.latitude}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               location: {
//                                 ...prev.location,
//                                 latitude: e.target.value,
//                               },
//                             }))
//                           }
//                           placeholder="Latitude"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
//                         />
//                       </div>
//                       <div>
//                         <input
//                           type="text"
//                           value={formData.location.longitude}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               location: {
//                                 ...prev.location,
//                                 longitude: e.target.value,
//                               },
//                             }))
//                           }
//                           placeholder="Longitude"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
//                         />
//                       </div>
//                     </div>

//                     {/* Get Coordinates Button */}
//                     {/* <div className="flex justify-center">
//                       <button
//                         onClick={getCoordinates}
//                         className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
//                         type="button"
//                       >
//                         <Search className="w-4 h-4" />
//                         Get Coordinates
//                       </button>
//                     </div> */}

//                     {/* <div className="grid grid-cols-1 gap-3">
//                       <div>
//                         <input
//                           type="text"
//                           value={formData.zipcode}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               zipcode: e.target.value,
//                             }))
//                           }
//                           placeholder="Postcode/Zipcode"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <input
//                           type="text"
//                           name="city"
//                           value={formData.city}
//                           onChange={handleInputChange}
//                           onBlur={() => handleBlur("city")}
//                           placeholder="City *"
//                           className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                             shouldShowError("city") && !isCityValid
//                               ? "border-red-500"
//                               : "border-gray-300"
//                           }`}
//                         />
//                         {shouldShowError("city") && !isCityValid && (
//                           <p className="text-red-500 text-xs mt-1">
//                             City is required
//                           </p>
//                         )}
//                       </div>
//                       <div>
//                         <input
//                           type="text"
//                           name="state"
//                           value={formData.state}
//                           onChange={handleInputChange}
//                           onBlur={() => handleBlur("state")}
//                           placeholder="State *"
//                           className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                             shouldShowError("state") && !isStateValid
//                               ? "border-red-500"
//                               : "border-gray-300"
//                           }`}
//                         />
//                         {shouldShowError("state") && !isStateValid && (
//                           <p className="text-red-500 text-xs mt-1">
//                             State is required
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                     <div>
//                       <input
//                         type="text"
//                         name="country"
//                         value={formData.country}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur("country")}
//                         placeholder="Country *"
//                         className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
//                           shouldShowError("country") && !isCountryValid
//                             ? "border-red-500"
//                             : "border-gray-300"
//                         }`}
//                       />
//                       {shouldShowError("country") && !isCountryValid && (
//                         <p className="text-red-500 text-xs mt-1">
//                           Country is required
//                         </p>
//                       )}
//                     </div> */}
//                   </div>
//                 </div>
//                 <div className="flex justify-center">
//                   <button
//                     onClick={getCoordinates}
//                     className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
//                     type="button"
//                   >
//                     <Search className="w-4 h-4" />
//                     Get Coordinates
//                   </button>
//                 </div>
//                 {/* Map Section */}
//                 <div>
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="text-lg font-medium text-gray-900">
//                       Location Map - Click to drop a pin
//                     </h3>
//                     <button
//                       onClick={() => setShowMap(!showMap)}
//                       className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm"
//                       type="button"
//                     >
//                       <MapPin className="w-4 h-4" />
//                       {showMap ? "Hide Map" : "Show Map"}
//                     </button>
//                   </div>

//                   {showMap && (
//                     <div className="border border-gray-300 rounded-lg overflow-hidden">
//                       <div
//                         ref={mapRef}
//                         className="w-full h-64"
//                         style={{ minHeight: "256px" }}
//                       />
//                       <div className="p-3 bg-gray-50 text-sm text-gray-600">
//                         Click on the map to place a pin or drag the existing pin
//                         to update coordinates
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex items-center space-x-6">
//                   <label className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="status"
//                       value="active"
//                       checked={formData.status === "active"}
//                       onChange={handleInputChange}
//                       className="sr-only"
//                     />
//                     <div
//                       className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                         formData.status === "active"
//                           ? "border-red-500 bg-red-500"
//                           : "border-gray-300"
//                       }`}
//                     >
//                       {formData.status === "active" && (
//                         <div className="w-2 h-2 bg-white rounded-full"></div>
//                       )}
//                     </div>
//                     <span className="ml-2 text-gray-700 text-sm">Active</span>
//                   </label>

//                   <label className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="status"
//                       value="inactive"
//                       checked={formData.status === "inactive"}
//                       onChange={handleInputChange}
//                       className="sr-only"
//                     />
//                     <div
//                       className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                         formData.status === "inactive"
//                           ? "border-red-500 bg-red-500"
//                           : "border-gray-300"
//                       }`}
//                     >
//                       {formData.status === "inactive" && (
//                         <div className="w-2 h-2 bg-white rounded-full"></div>
//                       )}
//                     </div>
//                     <span className="ml-2 text-gray-700 text-sm">
//                       In-active
//                     </span>
//                   </label>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3 flex-shrink-0">
//             <button
//               onClick={handleCancel}
//               className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleSubmit}
//               className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {editingCompany ? "Update" : "Save"}
//             </button>
//             {editingCompany && (
//               <button
//                 onClick={() => setIsAssignModalOpen(true)}
//                 className="bg-gray-500 hover:bg-gray-700 text-white px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//               >
//                 Add Assign
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       <AddAssignModal
//         companyId={formData?.id}
//         isOpen={isAssignModalOpen}
//         onClose={() => setIsAssignModalOpen(false)}
//       />
//     </>
//   );
// };

// export default AddCompanyModal;



import React, { useState, useEffect, useRef } from "react";
import UploadToSpace from "../utils/uploadToSpace";
import AddAssignModal from "./AddAssignModal";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import toast from "react-hot-toast";

const AddCompanyModal = ({
  isOpen,
  onClose,
  onSave,
  editingCompany,
  previewUrl,
  setPreviewUrl,
  file,
  setFile,
}) => {
  const [formData, setFormData] = useState({
    companyName: "",
    shortName: "",
    logo: null,
    address: "",
    city: "",
    state: "",
    country: "",
    image: "",
    status: "active",
    // Add location fields for coordinates
    location: {
      address: "",
      latitude: "",
      longitude: "",
    },
    zipcode: "",
  });

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  // S3 Image handling states
  const [imageUploading, setImageUploading] = useState(false);
  const [uploadedImageKey, setUploadedImageKey] = useState("");

  // Address autocomplete states
  const [addressSuggestions, setAddressSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const mapkey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // S3 Client setup
  const s3 = new S3Client({
    region: import.meta.env.VITE_REGION,
    endpoint: import.meta.env.VITE_ENDPOINT,
    credentials: {
      accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
      secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  console.log({ file }, "selected file");

  useEffect(() => {
    if (editingCompany) {
      console.log({ editingCompany });

      setFormData({
        id: editingCompany?._id,
        companyName: editingCompany?.companyName || "",
        shortName: editingCompany?.shortName || "",
        logo: editingCompany?.image || null,
        address: editingCompany?.location?.address || "",
        city: editingCompany?.location?.city || "",
        state: editingCompany?.location?.state || "",
        country: editingCompany?.location?.country || "",
        status: editingCompany?.status || "active",
        image: editingCompany?.image || "",
        // Location fields
        location: {
          address: editingCompany?.location?.address || "",
          latitude: editingCompany?.location?.latitude || "",
          longitude: editingCompany?.location?.longitude || "",
        },
        zipcode: editingCompany?.location?.zipcode || "",
      });

      // Set the initial image
      setUploadedImageKey(editingCompany.image || "");

      // Set preview URL
      if (editingCompany.image) {
        if (editingCompany.image.startsWith("http")) {
          setPreviewUrl(editingCompany.image);
        } else {
          setPreviewUrl(
            `${import.meta.env.VITE_ENDPOINT}/${
              import.meta.env.VITE_BUCKET_NAME
            }/${editingCompany.image}`
          );
        }
      }
    } else {
      resetForm();
    }
  }, [editingCompany, isOpen]);

  // Load Google Places API when modal opens
  useEffect(() => {
    if (isOpen && !window.google) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${mapkey}&libraries=places`;
      script.onload = () => {
        console.log("Google Places API loaded");
      };
      document.head.appendChild(script);
    }
  }, [isOpen]);

  // Set preview URL when image changes
  useEffect(() => {
    if (formData?.image) {
      setPreviewUrl(
        `${import.meta.env.VITE_ENDPOINT}/${import.meta.env.VITE_BUCKET_NAME}/${
          formData.image
        }`
      );
    }
  }, [formData.image]);

  console.log({ formData });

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
        let state = "";
        let country = "";

        place.address_components.forEach((component) => {
          if (
            component.types.includes("locality") ||
            component.types.includes("administrative_area_level_2")
          ) {
            city = component.long_name;
          }
          if (component.types.includes("administrative_area_level_1")) {
            state = component.long_name;
          }
          if (component.types.includes("country")) {
            country = component.long_name;
          }
          if (component.types.includes("postal_code")) {
            postcode = component.long_name;
          }
        });

        setFormData((prev) => ({
          ...prev,
          address: place.formatted_address,
          location: {
            address: place.formatted_address,
            latitude: location.lat().toString(),
            longitude: location.lng().toString(),
          },
          zipcode: postcode || prev.zipcode,
          city: city || prev.city,
          state: state || prev.state,
          country: country || prev.country,
        }));

        setShowSuggestions(false);
      }
    });
  };

  const resetForm = () => {
    setFormData({
      companyName: "",
      shortName: "",
      address: "",
      city: "",
      state: "",
      country: "",
      status: "active",
      image: "",
      location: {
        address: "",
        latitude: "",
        longitude: "",
      },
      zipcode: "",
    });
    setPreviewUrl("");
    setUploadedImageKey("");
    setFile(null);
    setTouchedFields({});
    setShowAllErrors(false);
    setImageUploading(false);
    setAddressSuggestions([]);
    setShowSuggestions(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle address field specially for autocomplete
    if (name === "address") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        location: {
          ...prev.location,
          address: value,
        },
      }));
      handleAddressSearch(value);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // S3 Upload function
  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return uploadedImageKey;

    setImageUploading(true);

    try {
      // Generate a unique filename
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `companies/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      // Convert File to ArrayBuffer for proper streaming
      const arrayBuffer = await fileToUpload.arrayBuffer();

      // Create the command with ArrayBuffer
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: arrayBuffer,
        ACL: "public-read",
        ContentType: fileToUpload.type,
        ContentLength: fileToUpload.size,
      });

      // Execute the upload
      await s3.send(command);

      // Update states
      setUploadedImageKey(uniqueName);

      // Construct full URL for preview
      const fullUrl = `${import.meta.env.VITE_ENDPOINT}/${
        import.meta.env.VITE_BUCKET_NAME
      }/${uniqueName}`;
      setPreviewUrl(fullUrl);

      return uniqueName;
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Upload failed: " + err.message);
      return uploadedImageKey;
    } finally {
      setImageUploading(false);
    }
  };

  // Handle successful upload from UploadToSpace component
  const handleUploadSuccess = (imageKey, uploadedFile) => {
    setUploadedImageKey(imageKey);
    setFormData((prev) => ({
      ...prev,
      logo: imageKey,
      image: imageKey,
    }));

    // Create preview URL
    const previewUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageKey}`;
    setPreviewUrl(previewUrl);
    console.log("previewUrl", previewUrl);
  };

  // Handle upload error
  const handleUploadError = (errorMessage) => {
    console.error("Upload error:", errorMessage);
    alert(errorMessage);
    setImageUploading(false);
  };

  const handleUploadStart = () => {
    setImageUploading(true);
  };

  // Check if form is valid
  const isFormValid =
    formData.companyName.trim() !== "" &&
    formData.shortName.trim() !== "" &&
    formData.address.trim() !== "";

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isCompanyNameValid = formData.companyName.trim() !== "";
  const isShortNameValid = formData.shortName.trim() !== "";
  const isLogoValid = uploadedImageKey !== "";
  const isAddressValid = formData.address.trim() !== "";

  const handleSubmit = async () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      console.log("error in forms");
      return;
    }

    try {
      // Upload image if a new file was selected
      const finalImageKey = await handleUpload();

      const obj = {
        ...formData,
        imageUrl: finalImageKey,
        image: finalImageKey, // Ensure consistency
        location: {
          address: formData.address,
          latitude: formData.location.latitude,
          longitude: formData.location.longitude,
        },
      };

      await onSave(obj);
      resetForm();
    } catch (error) {
      console.error("Error saving company:", error);
      toast.error("Error saving company. Please try again.");
    }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
        <div
          className="bg-white rounded-lg w-full max-w-4xl shadow-2xl max-h-[95vh] flex flex-col"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
            <h2 className="text-lg sm:text-xl font-medium text-red-400">
              {editingCompany
                ? "Edit Company/Department"
                : "Add Company/Department"}
            </h2>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Logo *
                    </label>

                    {/* UploadToSpace component */}
                    <UploadToSpace
                      file={file}
                      setFile={setFile}
                      previewUrl={previewUrl}
                      setPreviewUrl={setPreviewUrl}
                      onUploadSuccess={handleUploadSuccess}
                      onUploadError={handleUploadError}
                      onUploadStart={handleUploadStart}
                      initialImage={editingCompany?.image || ""}
                      className="w-20 h-25"
                    />

                    {shouldShowError("logo") && !isLogoValid && (
                      <p className="text-red-500 text-xs mt-1">
                        Company logo is required
                      </p>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("companyName")}
                        placeholder="Company / Department *"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                          shouldShowError("companyName") && !isCompanyNameValid
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                      {shouldShowError("companyName") &&
                        !isCompanyNameValid && (
                          <p className="text-red-500 text-xs mt-1">
                            Company/Department name is required
                          </p>
                        )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="shortName"
                        value={formData.shortName}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("shortName")}
                        placeholder="Short Name *"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                          shouldShowError("shortName") && !isShortNameValid
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                      {shouldShowError("shortName") && !isShortNameValid && (
                        <p className="text-red-500 text-xs mt-1">
                          Short name is required
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  * png, jpg file formats are allowed. size limit up to 5MB is
                  supported
                </p>

                <div className="rounded-md p-4">
                  <div className="space-y-3">
                    <div className="relative">
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("address")}
                        placeholder="Company Address *"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
                          shouldShowError("address") && !isAddressValid
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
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

                      {shouldShowError("address") && !isAddressValid && (
                        <p className="text-red-500 text-xs mt-1">
                          Company address is required
                        </p>
                      )}
                    </div>

                    {/* Coordinates Section - Now populated automatically from address selection */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          value={formData.location.latitude}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              location: {
                                ...prev.location,
                                latitude: e.target.value,
                              },
                            }))
                          }
                          placeholder="Latitude (Auto-filled from address)"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-gray-50 text-sm"
                          readOnly
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={formData.location.longitude}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              location: {
                                ...prev.location,
                                longitude: e.target.value,
                              },
                            }))
                          }
                          placeholder="Longitude (Auto-filled from address)"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-gray-50 text-sm"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="active"
                      checked={formData.status === "active"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.status === "active"
                          ? "border-red-500 bg-red-500"
                          : "border-gray-300"
                      }`}
                    >
                      {formData.status === "active" && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="ml-2 text-gray-700 text-sm">Active</span>
                  </label>

                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="inactive"
                      checked={formData.status === "inactive"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.status === "inactive"
                          ? "border-red-500 bg-red-500"
                          : "border-gray-300"
                      }`}
                    >
                      {formData.status === "inactive" && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="ml-2 text-gray-700 text-sm">
                      In-active
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3 flex-shrink-0">
            <button
              onClick={handleCancel}
              className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {editingCompany ? "Update" : "Save"}
            </button>
            {editingCompany && (
              <button
                onClick={() => setIsAssignModalOpen(true)}
                className="bg-gray-500 hover:bg-gray-700 text-white px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
              >
                Add Assign
              </button>
            )}
          </div>
        </div>
      </div>

      <AddAssignModal
        companyId={formData?.id}
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
      />
    </>
  );
};

export default AddCompanyModal;