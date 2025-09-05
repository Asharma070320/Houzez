// import React, { useState, useEffect, useRef } from "react";
// import UploadToSpace from "../utils/uploadToSpace";
// import AddAssignModal from "./AddAssignModal";
// import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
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
//   filteredCompanies,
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
//     // Add location fields for coordinates
//     location: {
//       address: "",
//       latitude: "",
//       longitude: "",
//     },
//     zipcode: "",
//   });
//   console.log({ editingCompany });

//   const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
//   const [touchedFields, setTouchedFields] = useState();
//   const [showAllErrors, setShowAllErrors] = useState(false);
//   const [assingeeId, setAssigneeId] = useState([]);
//   // S3 Image handling states
//   const [imageUploading, setImageUploading] = useState(false);
//   const [uploadedImageKey, setUploadedImageKey] = useState("");
//   // Address autocomplete states
//   const [addressSuggestions, setAddressSuggestions] = useState([]);
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const mapkey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

//   // companies.map((item, index) => {
//   //   // console.log("item.assigneeId", item.assigneeId);

//   //   setAssigneeId(item.assigneeId);
//   //   // console.log({ assigneeId });
//   // });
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
//         // Location fields
//         location: {
//           address: editingCompany?.location?.address || "",
//           latitude: editingCompany?.location?.latitude || "",
//           longitude: editingCompany?.location?.longitude || "",
//         },
//         zipcode: editingCompany?.location?.zipcode || "",
//       });

//       // Set the initial image
//       setUploadedImageKey(editingCompany.image || "");

//       const arr = filteredCompanies.map((item, index) => {
//         return item.assigneeId?._id;
//         // console.log("SetassigneeId", item.assigneeId?._id);
//       });
//       setAssigneeId(arr);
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
//   console.log({ assingeeId });

//   // Load Google Places API when modal opens
//   useEffect(() => {
//     if (isOpen && !window.google) {
//       const script = document.createElement("script");
//       script.src = `https://maps.googleapis.com/maps/api/js?key=${mapkey}&libraries=places`;
//       script.onload = () => {
//         console.log("Google Places API loaded");
//       };
//       document.head.appendChild(script);
//     }
//   }, [isOpen]);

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

//         setShowSuggestions(false);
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
//   const handleStatusToggle = () => {
//     setFormData((prev) => ({
//       ...prev,
//       status: prev.status === "active" ? "inactive" : "active",
//     }));
//   };
//   // Handle field blur (mark as touched)
//   const handleBlur = (fieldName) => {
//     setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
//   };

//   // S3 Upload function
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

//   // Check if a field should show error
//   const shouldShowError = (fieldName) => {
//     return showAllErrors || touchedFields[fieldName];
//   };

//   // Field validations
//   const isCompanyNameValid = formData.companyName.trim() !== "";
//   const isShortNameValid = formData.shortName.trim() !== "";
//   const isLogoValid = uploadedImageKey !== "";
//   const isAddressValid = formData.address.trim() !== "";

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
//           latitude: formData.location.latitude,
//           longitude: formData.location.longitude,
//         },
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

//                     {/* {shouldShowError("logo") && !file && (
//                       <p className="text-red-500 text-xs mt-1">
//                         Company logo is required
//                       </p>
//                     )} */}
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
//                   * png, jpg file formats are allowed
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

//                     {/* Coordinates Section - Now populated automatically from address selection */}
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
//                           placeholder="Latitude (Auto-filled from address)"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-gray-50 text-sm"
//                           readOnly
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
//                           placeholder="Longitude (Auto-filled from address)"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-gray-50 text-sm"
//                           readOnly
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex justify-between items-center ">
//                   <label className="text-sm font-medium text-gray-700">
//                     Status
//                   </label>
//                   <button
//                     type="button"
//                     onClick={handleStatusToggle}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//                       formData.status === "active"
//                         ? "bg-green-500"
//                         : "bg-gray-300"
//                     }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//                         formData.status === "active"
//                           ? "translate-x-6"
//                           : "translate-x-1"
//                       }`}
//                     />
//                   </button>
//                 </div>
//                 {/* <div className="flex items-center space-x-6">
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
//                 </div> */}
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
//             {editingCompany &&
//               (editingCompany.assigneeId ? (
//                 <button
//                   disabled
//                   className="bg-gray-500 cursor-not-allowed text-white px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//                 >
//                   Assigned
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => setIsAssignModalOpen(true)}
//                   className="bg-gray-500 hover:bg-gray-700 text-white px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
//                 >
//                   Add Assign
//                 </button>
//               ))}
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
  filteredCompanies,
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
  const [touchedFields, setTouchedFields] = useState();
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [assignees, setAssignees] = useState([]); // Changed from assingeeId to assignees array
  const [editingAssignee, setEditingAssignee] = useState(null); // For editing specific assignee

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

  useEffect(() => {
    if (editingCompany) {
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
        location: {
          address: editingCompany?.location?.address || "",
          latitude: editingCompany?.location?.latitude || "",
          longitude: editingCompany?.location?.longitude || "",
        },
        zipcode: editingCompany?.location?.zipcode || "",
      });

      setUploadedImageKey(editingCompany.image || "");

      // Set assignees from editing company
      if (editingCompany.assigneeId) {
        // If it's a single assignee, convert to array
        const assigneeArray = Array.isArray(editingCompany.assignee)
          ? editingCompany.assignee
          : [editingCompany.assignee];
        console.log({ assigneeArray });

        setAssignees(assigneeArray);
      } else {
        setAssignees([]);
      }
      console.log({ assignees });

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
  console.log({ editingCompany });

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
    setAssignees([]);
    setEditingAssignee(null);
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

  const handleStatusToggle = () => {
    setFormData((prev) => ({
      ...prev,
      status: prev.status === "active" ? "inactive" : "active",
    }));
  };

  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Handle successful assignee addition
  const handleAssigneeAdded = (newAssignee) => {
    if (editingAssignee) {
      // Update existing assignee
      setAssignees((prev) =>
        prev.map((assignee) =>
          assignee._id === editingAssignee._id
            ? { ...assignee, ...newAssignee }
            : assignee
        )
      );
    } else {
      // Add new assignee
      setAssignees((prev) => [
        ...prev,
        { ...newAssignee, _id: Date.now().toString() },
      ]);
    }
    setEditingAssignee(null);
  };

  // Handle assignee deletion
  const handleDeleteAssignee = (assigneeId) => {
    console.log("assigneeId", assigneeId);

    if (window.confirm("Are you sure you want to remove this assignee?")) {
      setAssignees((prev) =>
        prev.filter((assignee) => assignee._id !== assigneeId)
      );
    }
  };

  // Handle assignee edit
  const handleEditAssignee = (assignee) => {
    setEditingAssignee(assignee);
    setIsAssignModalOpen(true);
  };

  // Handle adding new assignee
  const handleAddNewAssignee = () => {
    setEditingAssignee(null);
    setIsAssignModalOpen(true);
  };

  // S3 Upload function
  const handleUpload = async (fileToUpload = file) => {
    if (!fileToUpload) return uploadedImageKey;

    setImageUploading(true);

    try {
      const fileExtension = fileToUpload.name.split(".").pop();
      const uniqueName = `companies/${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}.${fileExtension}`;

      const arrayBuffer = await fileToUpload.arrayBuffer();

      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: uniqueName,
        Body: arrayBuffer,
        ACL: "public-read",
        ContentType: fileToUpload.type,
        ContentLength: fileToUpload.size,
      });

      await s3.send(command);
      setUploadedImageKey(uniqueName);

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

  const handleUploadSuccess = (imageKey, uploadedFile) => {
    setUploadedImageKey(imageKey);
    setFormData((prev) => ({
      ...prev,
      logo: imageKey,
      image: imageKey,
    }));

    const previewUrl = `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${imageKey}`;
    setPreviewUrl(previewUrl);
  };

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
  const isAddressValid = formData.address.trim() !== "";

  const handleSubmit = async () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }

    try {
      const finalImageKey = await handleUpload();

      const obj = {
        ...formData,
        imageUrl: finalImageKey,
        image: finalImageKey,
        location: {
          address: formData.address,
          latitude: formData.location.latitude,
          longitude: formData.location.longitude,
        },
        assignees: assignees, // Include assignees in the save data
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
          className="bg-white rounded-lg w-full max-w-5xl shadow-2xl max-h-[95vh] flex flex-col"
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

                    <UploadToSpace
                      fileTypeRestriction="image"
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
                  * png, jpg file formats are allowed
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

                {/* Assignees Section */}
                {editingCompany ? (
                  <div className="hover:shadow-lg rounded-md p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-gray-700">
                        Assignees ({assignees.length})
                      </h3>
                      {assignees.length > 0 ? (
                        <button
                          onClick={handleAddNewAssignee}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs font-medium"
                        >
                          Edit Assignee
                        </button>
                      ) : (
                        <button
                          onClick={handleAddNewAssignee}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs font-medium"
                        >
                          + Add Assignee
                        </button>
                      )}
                    </div>
                    {console.log({ assignees })}
                    {assignees.length === 0 ? (
                      <div className="text-center py-4 text-gray-500 text-sm">
                        No assignees added yet. Click "Add Assignee" to get
                        started.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {assignees.map((assignee, index) => (
                          <div
                            key={assignee._id}
                            className="bg-white border rounded-md p-3 flex items-center justify-between"
                          >
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-medium">
                                  {assignee.firstName
                                    ? assignee.firstName.charAt(0).toUpperCase()
                                    : "A"}
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">
                                    {console.log(
                                      "assignee.firstName:",
                                      assignee
                                    )}
                                    {assignee.firstName || "Unknown Name"}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {assignee.email || "No email"}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-1">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${
                                  assignee.status === "active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {assignee.status || "active"}
                              </span>
                              {/* <button
                                onClick={() => handleEditAssignee(assignee)}
                                className="text-blue-600 hover:text-blue-800 p-1"
                                title="Edit Assignee"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                  />
                                </svg>
                              </button> */}
                              {/* <button
                                onClick={() =>
                                  handleDeleteAssignee(assignee._id)
                                }
                                className="text-red-600 hover:text-red-800 p-1"
                                title="Remove Assignee"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                              </button> */}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  ""
                )}

                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <button
                    type="button"
                    onClick={handleStatusToggle}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.status === "active"
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.status === "active"
                          ? "translate-x-6"
                          : "translate-x-1"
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
          </div>
        </div>
      </div>

      <AddAssignModal
        companyId={formData?.id}
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setEditingAssignee(null);
        }}
        onAssigneeAdded={handleAssigneeAdded}
        editingAssignee={editingAssignee}
      />
    </>
  );
};

export default AddCompanyModal;
