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
import UploadToSpace from "../../utils/uploadToSpace";
import { BarChart3, Target, Award, BookOpen, Lightbulb } from "lucide-react";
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
    toast.error(`Upload error: ${error}`);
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
        logo: settingData.logo,
        allowBackDate: settingData.allowBackDate,
        // New WIR fields
        wir: settingData.wir || 0,
        training: settingData.training || 0,
        goodPractice: settingData.goodPractice || 0,
        learning: settingData.learning || 0,
        socmToNcrwirWeightage: settingData.socmToNcrwirWeightage || 0,
        wirWeightage: settingData.wirWeightage || 0,
        trainingWeightage: settingData.trainingWeightage || 0,
        goodPracticeWeightage: settingData.goodPracticeWeightage || 0,
        learningWeightage: settingData.learningWeightage || 0,
      };
      console.log({ payload });

      const result = await saveSetting(payload);
      console.log({ result });

      if (result.success) {
        const message = hasExistingData
          ? "Settings updated successfully!"
          : "Settings configured successfully!";
        // alert(message);
        toast.success(message);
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
        <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl border border-white border-opacity-20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              WIR Configuration & Weightages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* WIR Categories */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                WIR Categories
              </h3>

              {/* WIR Count */}
              <div className="group">
                <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <Target className="h-4 w-4 mr-2 text-blue-500" />
                  WIR Count
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.wir}
                  onChange={(e) =>
                    handleInputChange("wir", parseInt(e.target.value))
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Training Count */}
              <div className="group">
                <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <Award className="h-4 w-4 mr-2 text-green-500" />
                  Training Count
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.training}
                  onChange={(e) =>
                    handleInputChange("training", parseInt(e.target.value))
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Good Practice Count */}
              <div className="group">
                <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <Lightbulb className="h-4 w-4 mr-2 text-yellow-500" />
                  Good Practice Count
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.goodPractice}
                  onChange={(e) =>
                    handleInputChange("goodPractice", parseInt(e.target.value))
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Learning Count */}
              <div className="group">
                <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <BookOpen className="h-4 w-4 mr-2 text-purple-500" />
                  Learning Count
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.learning}
                  onChange={(e) =>
                    handleInputChange("learning", parseInt(e.target.value))
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>
            </div>

            {/* Weightages */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Weightages (%)
              </h3>

              {/* SOCM to NCR WIR Weightage */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  SOCM to NCR WIR Weightage
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.socmToNcrwirWeightage}
                  onChange={(e) =>
                    handleInputChange(
                      "socmToNcrwirWeightage",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* WIR Weightage */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  WIR Weightage
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.wirWeightage}
                  onChange={(e) =>
                    handleInputChange("wirWeightage", parseInt(e.target.value))
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Training Weightage */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Training Weightage
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  max="100"
                  value={settingData.trainingWeightage}
                  onChange={(e) =>
                    handleInputChange(
                      "trainingWeightage",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Good Practice Weightage */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Good Practice Weightage
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  max="100"
                  value={settingData.goodPracticeWeightage}
                  onChange={(e) =>
                    handleInputChange(
                      "goodPracticeWeightage",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>

              {/* Learning Weightage */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Learning Weightage
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0"
                  value={settingData.learningWeightage}
                  onChange={(e) =>
                    handleInputChange(
                      "learningWeightage",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full p-3 bg-white bg-opacity-80 border border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500 focus:ring-opacity-20 focus:border-red-500 transition-all duration-200 font-semibold text-gray-900 shadow-sm"
                />
              </div>
            </div>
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
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">WIR Count:</span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.wir || 0}
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Training Count
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.training || 0}
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Good Practice Count
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.goodPractice || 0}
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Learning Count
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.learning || 0}
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    SOCM to NCR WIR Weightage
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.socmToNcrwirWeightage || 0}%
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    WIR Weightage:
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.wirWeightage || 0}%
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Training Weightage
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.trainingWeightage || 0}%
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Good Practice Weightage
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.goodPracticeWeightage || 0}%
                  </span>
                </div>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm p-4 rounded-xl border border-red-200 border-opacity-30">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-red-800">
                    Learning Weightage
                  </span>
                  <span className="text-red-700 font-bold text-lg">
                    {settingData.learningWeightage || 0}%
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
