import React, { useState } from "react";
import {
  Settings,
  Upload,
  Save,
  Building,
  Calendar,
  Clock,
  AlertTriangle,
  Image,
} from "lucide-react";

const Setting = () => {
  const [settings, setSettings] = useState({
    targetDate: 3,
    openSocmToNcr: 7,
    openNcrTrigger: 30,
    allowBackdateSelection: true,
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [activeProject, setActiveProject] = useState("kalwar roa");

  const handleInputChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSettings = () => {
    console.log("Saving settings:", settings);
    console.log("Logo file:", logoFile);
    // Here you would typically send the data to your backend
    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen  bg-gray-50">
      {/* Header */}

      <div className="p-6 max-w-7xl mx-auto">
        {/* Project Selection */}
        <div className="bg-white rounded-lg shadow-lg  p-6 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Project Configuration
            </h2>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Project
            </label>
            <select
              value={activeProject}
              onChange={(e) => setActiveProject(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="kalwar roa">kalwar roa</option>
              <option value="project-2">Project 2</option>
              <option value="project-3">Project 3</option>
            </select>
            <p className="text-sm text-gray-500 mt-1">
              Settings will be applied to the selected project
            </p>
          </div>
        </div>

        {/* Time Configuration Settings */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center space-x-2 mb-6">
            <Clock className="h-5 w-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Time Configuration
            </h2>
          </div>

          <div className="grid gap-6">
            {/* Target Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Date (Number of days from date of Issue)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  min="1"
                  value={settings.targetDate}
                  onChange={(e) =>
                    handleInputChange(
                      "targetDate",
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="w-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <span className="text-gray-600">days</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">Default: 3 days</p>
            </div>

            {/* Open SOCM to NCR */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Open SOCM to NCR (Number of days)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  min="1"
                  value={settings.openSocmToNcr}
                  onChange={(e) =>
                    handleInputChange(
                      "openSocmToNcr",
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="w-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <span className="text-gray-600">days</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">Default: 7 days</p>
            </div>

            {/* Open NCR trigger to management */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Open NCR Trigger to Management (for only open NCR)
              </label>
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                <input
                  type="number"
                  min="1"
                  value={settings.openNcrTrigger}
                  onChange={(e) =>
                    handleInputChange(
                      "openNcrTrigger",
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="w-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <span className="text-gray-600">days</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Default: 30 days - Triggers management notification
              </p>
            </div>
          </div>
        </div>

        {/* Logo Configuration */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center space-x-2 mb-6">
            <Image className="h-5 w-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Dashboard Logo
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Left Logo on Dashboard
            </label>
            <div className="mt-2">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="h-16 w-16 object-contain border border-gray-300 rounded-lg"
                    />
                  ) : (
                    <div className="h-16 w-16 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center">
                      <Image className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <label className="cursor-pointer">
                    <div className="flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 transition-colors">
                      <Upload className="h-4 w-4 text-gray-600" />
                      <span className="text-gray-700">Choose Logo File</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-sm text-gray-500 mt-1">
                    Recommended: PNG or JPG, max 2MB, 200x200px
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* App Configuration */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center space-x-2 mb-6">
            <Calendar className="h-5 w-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              App Configuration
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Allow Back Date Selection in APP Forms
            </label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="backdate"
                  checked={settings.allowBackdateSelection === true}
                  onChange={() =>
                    handleInputChange("allowBackdateSelection", true)
                  }
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="ml-2 text-gray-700">Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="backdate"
                  checked={settings.allowBackdateSelection === false}
                  onChange={() =>
                    handleInputChange("allowBackdateSelection", false)
                  }
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="ml-2 text-gray-700">No</span>
              </label>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              When enabled, users can select past dates in app forms
            </p>
          </div>
        </div>

        {/* Current Settings Summary */}
        <div className="bg-red-50 rounded-lg border border-red-200 p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-4">
            Current Settings Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-red-800">Target Date:</span>
              <span className="ml-2 text-red-700">
                {settings.targetDate} days
              </span>
            </div>
            <div>
              <span className="font-medium text-red-800">SOCM to NCR:</span>
              <span className="ml-2 text-red-700">
                {settings.openSocmToNcr} days
              </span>
            </div>
            <div>
              <span className="font-medium text-red-800">
                NCR Management Trigger:
              </span>
              <span className="ml-2 text-red-700">
                {settings.openNcrTrigger} days
              </span>
            </div>
            <div>
              <span className="font-medium text-red-800">
                Back Date Selection:
              </span>
              <span className="ml-2 text-red-700">
                {settings.allowBackdateSelection ? "Enabled" : "Disabled"}
              </span>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-end mt-5">
          <button
            onClick={handleSaveSettings}
            className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            <Save className="h-4 w-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;
