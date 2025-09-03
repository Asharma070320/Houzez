// import React, { useState, useEffect } from "react";
// import {
//   Settings,
//   Upload,
//   Save,
//   Plus,
//   Building,
//   Calendar,
//   Clock,
//   AlertTriangle,
//   Image,
//   CheckCircle,
//   Loader2,
//   RefreshCw,
// } from "lucide-react";
// import { useSettingContext } from "../../contexts/SettingContext";

// const Setting = () => {
//   const {
//     settingData,
//     loading,
//     error,
//     isInitialized,
//     settingId,
//     hasExistingData,
//     saveSetting,
//     updateLocalSetting,
//     fetchSettingData,
//     resetToDefaults,
//   } = useSettingContext();

//   const [logoFile, setLogoFile] = useState(null);
//   const [logoPreview, setLogoPreview] = useState(null);
//   const [activeProject, setActiveProject] = useState("kalwar roa");
//   const [saveLoading, setSaveLoading] = useState(false);

//   // Update logo preview when settingData changes
//   useEffect(() => {
//     if (settingData.logo) {
//       setLogoPreview(settingData.logo);
//     } else {
//       setLogoPreview(null);
//     }
//   }, [settingData.logo]);

//   const handleInputChange = (field, value) => {
//     updateLocalSetting(field, value);
//     console.log(field, value);
//   };

//   const handleLogoUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setLogoFile(file);
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setLogoPreview(e.target.result);
//         updateLocalSetting("logo", e.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSaveSettings = async () => {
//     try {
//       setSaveLoading(true);

//       const payload = {
//         targetDate: settingData.targetDate,
//         socmToNcr: settingData.socmToNcr,
//         ncrTrigger: settingData.ncrTrigger,
//         logo: settingData.logo,
//         allowBackDate: settingData.allowBackDate,
//       };

//       const result = await saveSetting(payload);

//       if (result.success) {
//         const message = hasExistingData
//           ? "Settings updated successfully!"
//           : "Settings configured successfully!";
//         alert(message);
//       }
//     } catch (err) {
//       console.error("Error saving settings:", err);
//       const errorMessage = hasExistingData
//         ? `Error updating settings: ${err.message}`
//         : `Error configuring settings: ${err.message}`;
//       alert(errorMessage);
//     } finally {
//       setSaveLoading(false);
//     }
//   };

//   const handleRefreshSettings = () => {
//     fetchSettingData();
//   };

//   const handleResetDefaults = () => {
//     if (
//       window.confirm(
//         "Are you sure you want to reset all settings to default values?"
//       )
//     ) {
//       resetToDefaults();
//       setLogoFile(null);
//       setLogoPreview(null);
//     }
//   };

//   if (!isInitialized && loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex items-center space-x-3 text-gray-600">
//           <Loader2 className="h-8 w-8 animate-spin text-red-600" />
//           <span className="text-lg font-medium">Loading settings...</span>
//         </div>
//       </div>
//     );
//   }

//   const buttonText = hasExistingData
//     ? "Save Configuration"
//     : "Add Configuration";
//   const ButtonIcon = hasExistingData ? Save : Plus;
//   const loadingText = hasExistingData ? "Updating..." : "Adding...";

//   return (
//     <div className="min-h-screen">
//       <div className="p-6 max-w-7xl mx-auto space-y-8">
//         {/* Page Header */}
//         {/* <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             {hasExistingData ? "Update Settings" : "Configure Settings"}
//           </h1>
//           <p className="text-gray-600">
//             {hasExistingData
//               ? "Modify your current application settings"
//               : "Set up your application settings for the first time"}
//           </p>
//         </div> */}

//         {/* Error Display */}
//         {/* {error && (
//           <div className="bg-red-50 border border-red-200 rounded-xl p-4">
//             <div className="flex items-center space-x-2">
//               <AlertTriangle className="h-5 w-5 text-red-600" />
//               <span className="text-red-800 font-medium">Error: {error}</span>
//               <button
//                 onClick={handleRefreshSettings}
//                 className="ml-auto text-red-600 hover:text-red-700 p-1"
//               >
//                 <RefreshCw className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         )} */}

//         {/* Status Indicator */}
//         {/* {isInitialized && (
//           <div className={`rounded-xl p-4 ${hasExistingData
//             ? 'bg-blue-50 border border-blue-200'
//             : 'bg-yellow-50 border border-yellow-200'}`}>
//             <div className="flex items-center space-x-2">
//               {hasExistingData ? (
//                 <>
//                   <CheckCircle className="h-5 w-5 text-blue-600" />
//                   <span className="text-blue-800 font-medium">
//                     Settings found - You can update your configuration
//                   </span>
//                 </>
//               ) : (
//                 <>
//                   <Settings className="h-5 w-5 text-yellow-600" />
//                   <span className="text-yellow-800 font-medium">
//                     No settings found - Please configure your application settings
//                   </span>
//                 </>
//               )}
//             </div>
//           </div>
//         )} */}

//         {/* Project Selection */}
//         {/* <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
//           <div className="flex items-center justify-between mb-6">
//             <div className="flex items-center space-x-3">
//               <div className="p-2 bg-red-100 rounded-lg">
//                 <Building className="h-5 w-5 text-red-600" />
//               </div>
//               <h2 className="text-xl font-semibold text-gray-900">Project Configuration</h2>
//             </div>
//             {hasExistingData && (
//               <button
//                 onClick={handleResetDefaults}
//                 className="text-sm text-gray-500 hover:text-red-600 transition-colors"
//               >
//                 Reset to Defaults
//               </button>
//             )}
//           </div>
//           <div className="space-y-4">
//             <label className="block text-sm font-semibold text-gray-700">
//               Active Project
//             </label>
//             <select
//               value={activeProject}
//               onChange={(e) => setActiveProject(e.target.value)}
//               className="w-full p-4 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-gray-900 font-medium shadow-sm"
//             >
//               <option value="kalwar roa">Kalwar Roa</option>
//               <option value="project-2">Project 2</option>
//               <option value="project-3">Project 3</option>
//             </select>
//             <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
//               <CheckCircle className="h-4 w-4" />
//               <span>Settings will be applied to the selected project</span>
//             </div>
//           </div>
//         </div> */}

//         {/* Time Configuration Settings */}
//         <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
//           <div className="flex items-center space-x-3 mb-8">
//             <div className="p-2 bg-red-100 rounded-lg">
//               <Clock className="h-5 w-5 text-red-600" />
//             </div>
//             <h2 className="text-xl font-semibold text-gray-900">
//               Time Configuration
//             </h2>
//           </div>

//           <div className="grid gap-8">
//             {/* Target Date */}
//             <div className="group">
//               <label className="block text-sm font-semibold text-gray-700 mb-3">
//                 Target Date
//               </label>
//               <div className="flex items-center space-x-4">
//                 <div className="relative">
//                   <input
//                     type="number"
//                     min="1"
//                     value={settingData.targetDate || ""}
//                     onChange={(e) =>
//                       handleInputChange("targetDate", e.target.value)
//                     }
//                     placeholder="1"
//                     className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
//                   />
//                 </div>
//                 <span className="text-gray-600 font-medium">
//                   days from date of issue
//                 </span>
//               </div>
//               {/* <p className="text-sm text-gray-500 mt-2 bg-gray-50 p-2 rounded-lg inline-block">
//                 Default: 3 days
//               </p> */}
//             </div>

//             {/* Open SOCM to NCR */}
//             <div className="group">
//               <label className="block text-sm font-semibold text-gray-700 mb-3">
//                 Open SOCM to NCR Period
//               </label>
//               <div className="flex items-center space-x-4">
//                 <div className="relative">
//                   <input
//                     type="number"
//                     min="1"
//                     value={settingData.socmToNcr || ""}
//                     onChange={(e) =>
//                       handleInputChange("socmToNcr", parseInt(e.target.value))
//                     }
//                     placeholder="1"
//                     className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
//                   />
//                 </div>
//                 <span className="text-gray-600 font-medium">days</span>
//               </div>
//               {/* <p className="text-sm text-gray-500 mt-2 bg-gray-50 p-2 rounded-lg inline-block">
//                 Default: 7 days
//               </p> */}
//             </div>

//             {/* Open NCR trigger to management */}
//             <div className="group">
//               <label className="block text-sm font-semibold text-gray-700 mb-3">
//                 Management Notification Trigger
//               </label>
//               <div className="flex items-center space-x-4">
//                 <div className="p-2 bg-red-100 rounded-lg">
//                   <AlertTriangle className="h-4 w-4 text-red-500" />
//                 </div>
//                 <div className="relative">
//                   <input
//                     type="number"
//                     min="1"
//                     value={settingData.ncrTrigger}
//                     onChange={(e) =>
//                       handleInputChange("ncrTrigger", parseInt(e.target.value))
//                     }
//                     placeholder="30"
//                     className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
//                   />
//                 </div>
//                 <span className="text-gray-600 font-medium">
//                   days for open NCR
//                 </span>
//               </div>
//               {/* <p className="text-sm text-red-600 mt-2 bg-red-50 p-2 rounded-lg inline-block">
//                 Default: 30 days - Triggers management notification for open NCRs
//               </p> */}
//             </div>
//           </div>
//         </div>

//         {/* Logo Configuration */}
//         <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
//           <div className="flex items-center space-x-3 mb-8">
//             <div className="p-2 bg-purple-100 rounded-lg">
//               <Image className="h-5 w-5 text-purple-600" />
//             </div>
//             <h2 className="text-xl font-semibold text-gray-900">
//               Dashboard Branding
//             </h2>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-4">
//               Dashboard Logo
//             </label>
//             <div className="flex items-center space-x-6">
//               <div className="flex-shrink-0">
//                 {logoPreview ? (
//                   <div className="relative group">
//                     <img
//                       src={logoPreview}
//                       alt="Logo preview"
//                       className="h-20 w-20 object-contain border-2 border-gray-200 rounded-xl bg-white shadow-lg"
//                     />
//                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 rounded-xl transition-all duration-200" />
//                   </div>
//                 ) : (
//                   <div className="h-20 w-20 bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
//                     <Image className="h-8 w-8 text-gray-400" />
//                   </div>
//                 )}
//               </div>
//               <div className="flex-1 space-y-3">
//                 <label className="cursor-pointer group block">
//                   <div className="flex items-center space-x-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl px-6 py-3 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105">
//                     <Upload className="h-5 w-5" />
//                     <span className="font-semibold">Choose Logo File</span>
//                   </div>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleLogoUpload}
//                     className="hidden"
//                   />
//                 </label>

//                 <div className="text-sm text-gray-500 bg-red-50 p-3 rounded-lg">
//                   <p className="font-medium text-red-800 mb-1">
//                     Recommendations:
//                   </p>
//                   <ul className="space-y-1 text-red-700">
//                     <li>• Format: PNG or JPG</li>
//                     <li>• Max size: 2MB</li>
//                     <li>• Dimensions: 200x200px</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* App Configuration */}
//         <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
//           <div className="flex items-center space-x-3 mb-8">
//             <div className="p-2 bg-teal-100 rounded-lg">
//               <Calendar className="h-5 w-5 text-teal-600" />
//             </div>
//             <h2 className="text-xl font-semibold text-gray-900">
//               Application Configuration
//             </h2>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-4">
//               Back Date Selection in App Forms
//             </label>
//             <div className="flex items-center space-x-6">
//               <label className="flex items-center cursor-pointer group">
//                 <div className="relative">
//                   <input
//                     type="radio"
//                     name="backdate"
//                     checked={settingData.allowBackDate === true}
//                     onChange={() => handleInputChange("allowBackDate", true)}
//                     className="h-5 w-5 text-red-600 border-gray-300 transition-all duration-200"
//                   />
//                 </div>
//                 <span className="ml-3 text-gray-700 font-medium group-hover:text-red-600 transition-colors">
//                   Enable
//                 </span>
//               </label>
//               <label className="flex items-center cursor-pointer group">
//                 <div className="relative">
//                   <input
//                     type="radio"
//                     name="backdate"
//                     checked={settingData.allowBackDate === false}
//                     onChange={() => handleInputChange("allowBackDate", false)}
//                     className="h-5 w-5 text-red-600 border-gray-300 transition-all duration-200"
//                   />
//                 </div>
//                 <span className="ml-3 text-gray-700 font-medium group-hover:text-red-600 transition-colors">
//                   Disable
//                 </span>
//               </label>
//             </div>
//             <p className="text-sm text-gray-600 mt-3 bg-gray-50 p-3 rounded-lg">
//               When enabled, users can select past dates in application forms
//             </p>
//           </div>
//         </div>

//         {/* Current Settings Summary - Only show if data exists */}
//         {hasExistingData && (
//           <div className="bg-gradient-to-br from-red-50 via-red-50 to-purple-50 rounded-2xl border-2 border-red-200 border-opacity-50 p-8 shadow-lg">
//             <h3 className="text-xl font-bold text-red-900 mb-6 flex items-center space-x-2">
//               <CheckCircle className="h-6 w-6 text-red-600" />
//               <span>Current Configuration Summary</span>
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
//                 <div className="flex items-center justify-between">
//                   <span className="font-semibold text-red-800">
//                     Target Date:
//                   </span>
//                   <span className="text-red-700 font-bold text-lg">
//                     {settingData.targetDate} days
//                   </span>
//                 </div>
//               </div>
//               <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
//                 <div className="flex items-center justify-between">
//                   <span className="font-semibold text-red-800">
//                     SOCM to NCR:
//                   </span>
//                   <span className="text-red-700 font-bold text-lg">
//                     {settingData.socmToNcr} days
//                   </span>
//                 </div>
//               </div>
//               <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
//                 <div className="flex items-center justify-between">
//                   <span className="font-semibold text-red-800">
//                     Management Trigger:
//                   </span>
//                   <span className="text-red-700 font-bold text-lg">
//                     {settingData.ncrTrigger} days
//                   </span>
//                 </div>
//               </div>
//               <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
//                 <div className="flex items-center justify-between">
//                   <span className="font-semibold text-red-800">
//                     Back Date Selection:
//                   </span>
//                   <span
//                     className={`font-bold text-lg ${
//                       settingData.allowBackDate
//                         ? "text-green-700"
//                         : "text-red-700"
//                     }`}
//                   >
//                     {settingData.allowBackDate ? "Enabled" : "Disabled"}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Save/Add Button */}
//         <div className="flex justify-end space-x-4">
//           {/* {hasExistingData && (
//             <button
//               onClick={handleRefreshSettings}
//               disabled={loading}
//               className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
//             >
//               <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
//               <span>Refresh</span>
//             </button>
//           )} */}

//           <button
//             onClick={handleSaveSettings}
//             disabled={saveLoading || loading}
//             className={`flex items-center space-x-3 ${
//               hasExistingData
//                 ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
//                 : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
//             } text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none`}
//           >
//             {saveLoading ? (
//               <Loader2 className="h-5 w-5 animate-spin" />
//             ) : (
//               <ButtonIcon className="h-5 w-5" />
//             )}
//             <span>{saveLoading ? loadingText : buttonText}</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Setting;
import React, { useState, useEffect } from "react";
import {
  Settings,
  Upload,
  Save,
  Plus,
  Building,
  Calendar,
  Clock,
  AlertTriangle,
  Image,
  CheckCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useSettingContext } from "../../contexts/SettingContext";
import UploadToSpace from "../../utils/UploadToSpace"; // Adjust path as needed
import toast from "react-hot-toast";

const Setting = () => {
  const {
    settingData,
    loading,
    error,
    isInitialized,
    settingId,
    hasExistingData,
    saveSetting,
    updateLocalSetting,
    fetchSettingData,
    resetToDefaults,
  } = useSettingContext();

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [activeProject, setActiveProject] = useState("kalwar roa");
  const [saveLoading, setSaveLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);

  // Function to construct full S3 URL from key
  const getFullUrlFromKey = (key) => {
    if (!key) return null;
    if (key.startsWith("http")) return key; 
    return `${import.meta.env.VITE_ENDPOINT}/${
      import.meta.env.VITE_BUCKET_NAME
    }/${key}`;
  };

  // Update logo preview when settingData changes
  useEffect(() => {
    if (settingData.logo) {
      const fullUrl = getFullUrlFromKey(settingData.logo);
      setLogoPreview(fullUrl);
    } else {
      setLogoPreview(null);
    }
  }, [settingData.logo]);

  const handleInputChange = (field, value) => {
    updateLocalSetting(field, value);
    // console.log(field, value);
  };

  // Handle successful S3 upload
  const handleUploadSuccess = (s3Key, uploadedFile) => {
    console.log("Upload successful:", s3Key);
    // Store only the S3 key in the settings data
    updateLocalSetting("logo", s3Key);
    setLogoFile(uploadedFile);
    setUploadLoading(false);
  };

  // Handle upload error
  const handleUploadError = (error) => {
    console.error("Upload error:", error);
    // alert(`Upload failed: ${error}`);
    toast.error(`Upload error: ${error}`)
    setUploadLoading(false);
  };

  // Handle upload start
  const handleUploadStart = () => {
    console.log("Upload started");
    setUploadLoading(true);
  };

  const handleSaveSettings = async () => {
    try {
      setSaveLoading(true);

      const payload = {
        targetDate: settingData.targetDate,
        socmToNcr: settingData.socmToNcr,
        ncrTrigger: settingData.ncrTrigger,
        logo: settingData.logo, // This will now be the S3 key
        allowBackDate: settingData.allowBackDate,
      };

      const result = await saveSetting(payload);

      if (result.success) {
        const message = hasExistingData
          ? "Settings updated successfully!"
          : "Settings configured successfully!";
        // alert(message);
        toast.success(message)
      }
    } catch (err) {
      console.error("Error saving settings:", err);
      const errorMessage = hasExistingData
        ? `Error updating settings: ${err.message}`
        : `Error configuring settings: ${err.message}`;
      // alert(errorMessage);
      toast.error(errorMessage);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleRefreshSettings = () => {
    fetchSettingData();
  };

  const handleResetDefaults = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all settings to default values?"
      )
    ) {
      resetToDefaults();
      setLogoFile(null);
      setLogoPreview(null);
    }
  };

  if (!isInitialized && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-3 text-gray-600">
          <Loader2 className="h-8 w-8 animate-spin text-red-600" />
          <span className="text-lg font-medium">Loading settings...</span>
        </div>
      </div>
    );
  }

  const buttonText = hasExistingData
    ? "Save Configuration"
    : "Add Configuration";
  const ButtonIcon = hasExistingData ? Save : Plus;
  const loadingText = hasExistingData ? "Updating..." : "Adding...";

  return (
    <div className="min-h-screen">
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Time Configuration Settings */}
        <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-red-100 rounded-lg">
              <Clock className="h-5 w-5 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Time Configuration
            </h2>
          </div>

          <div className="grid gap-8">
            {/* Target Date */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Target Date
              </label>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={settingData.targetDate || ""}
                    onChange={(e) =>
                      handleInputChange("targetDate", e.target.value)
                    }
                    placeholder="1"
                    className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
                  />
                </div>
                <span className="text-gray-600 font-medium">
                  days from date of issue
                </span>
              </div>
            </div>

            {/* Open SOCM to NCR */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Open SOCM to NCR Period
              </label>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={settingData.socmToNcr || ""}
                    onChange={(e) =>
                      handleInputChange("socmToNcr", parseInt(e.target.value))
                    }
                    placeholder="1"
                    className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
                  />
                </div>
                <span className="text-gray-600 font-medium">days</span>
              </div>
            </div>

            {/* Open NCR trigger to management */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Management Notification Trigger
              </label>
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={settingData.ncrTrigger}
                    onChange={(e) =>
                      handleInputChange("ncrTrigger", parseInt(e.target.value))
                    }
                    placeholder="30"
                    className="w-24 p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 text-center font-semibold text-gray-900 shadow-sm"
                  />
                </div>
                <span className="text-gray-600 font-medium">
                  days for open NCR
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Logo Configuration with S3 Upload */}
        <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Image className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Dashboard Branding
            </h2>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              Dashboard Logo
            </label>
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0">
                <UploadToSpace
                  onUploadSuccess={handleUploadSuccess}
                  onUploadError={handleUploadError}
                  onUploadStart={handleUploadStart}
                  initialImage={logoPreview} // Pass the full URL for preview
                  file={logoFile}
                  setFile={setLogoFile}
                  previewUrl={logoPreview}
                  setPreviewUrl={setLogoPreview}
                  acceptFileTypes="image/*" // Only images for logo
                  maxFileSize={2 * 1024 * 1024} // 2MB limit for logo
                  className="upload-logo"
                />
              </div>

              <div className="flex-1 space-y-3">
                {uploadLoading && (
                  <div className="flex items-center space-x-2 text-blue-600">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm font-medium">
                      Uploading to cloud storage...
                    </span>
                  </div>
                )}

                <div className="text-sm text-gray-500 bg-red-50 p-3 rounded-lg">
                  <p className="font-medium text-red-800 mb-1">
                    Recommendations:
                  </p>
                  <ul className="space-y-1 text-red-700">
                    <li>• Format: PNG or JPG</li>
                    <li>• Max size: 2MB</li>
                    <li>• Dimensions: 200x200px</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* App Configuration */}
        <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Calendar className="h-5 w-5 text-teal-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Application Configuration
            </h2>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              Back Date Selection in App Forms
            </label>
            <div className="flex items-center space-x-6">
              <label className="flex items-center cursor-pointer group">
                <div className="relative">
                  <input
                    type="radio"
                    name="backdate"
                    checked={settingData.allowBackDate === true}
                    onChange={() => handleInputChange("allowBackDate", true)}
                    className="h-5 w-5 text-red-600 border-gray-300 transition-all duration-200"
                  />
                </div>
                <span className="ml-3 text-gray-700 font-medium group-hover:text-red-600 transition-colors">
                  Enable
                </span>
              </label>
              <label className="flex items-center cursor-pointer group">
                <div className="relative">
                  <input
                    type="radio"
                    name="backdate"
                    checked={settingData.allowBackDate === false}
                    onChange={() => handleInputChange("allowBackDate", false)}
                    className="h-5 w-5 text-red-600 border-gray-300 transition-all duration-200"
                  />
                </div>
                <span className="ml-3 text-gray-700 font-medium group-hover:text-red-600 transition-colors">
                  Disable
                </span>
              </label>
            </div>
            <p className="text-sm text-gray-600 mt-3 bg-gray-50 p-3 rounded-lg">
              When enabled, users can select past dates in application forms
            </p>
          </div>
        </div>

        {/* Current Settings Summary - Only show if data exists */}
        {hasExistingData && (
          <div className="bg-gradient-to-br from-red-50 via-red-50 to-purple-50 rounded-2xl border-2 border-red-200 border-opacity-50 p-8 shadow-lg">
            <h3 className="text-xl font-bold text-red-900 mb-6 flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-red-600" />
              <span>Current Configuration Summary</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Target Date:
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.targetDate} days
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    SOCM to NCR:
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.socmToNcr} days
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Management Trigger:
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.ncrTrigger} days
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Back Date Selection:
                  </span>
                  <span
                    className={`font-bold text-lg ${
                      settingData.allowBackDate
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {settingData.allowBackDate ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save/Add Button */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={handleSaveSettings}
            disabled={saveLoading || loading || uploadLoading}
            className={`flex items-center space-x-3 ${
              hasExistingData
                ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
            } text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none`}
          >
            {saveLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <ButtonIcon className="h-5 w-5" />
            )}
            <span>
              {uploadLoading
                ? "Uploading..."
                : saveLoading
                ? loadingText
                : buttonText}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;
