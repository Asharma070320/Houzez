import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const UserAddEditModal = ({
  user,
  onClose,
  onSave,
  loading,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    shortName: "",
    email: "",
    phone: "",
    jobTitle: "",
    timeZone: "",
    welcomeEmail: "no",
    deleteAuditReports: "no",
    role: "",
    status: "active",
    isEmailVerify: false,
    location: {
      locationType: "Point",
      address: "",
      coordinates: [],
    },
  });

  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  // Available roles
  const roles = ["superadmin", "clientadmin", "inspector", "contributor"];

  // Time zones (common ones)
  const timeZones = [
    "Asia/Kolkata",
    "America/New_York",
    "America/Los_Angeles",
    "Europe/London",
    "Europe/Paris",
    "Asia/Tokyo",
    "Australia/Sydney",
    "UTC",
  ];

  useEffect(() => {
    if (user && isEditing) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        shortName: user.shortName || "",
        email: user.email || "",
        phone: user.phone?.toString() || "",
        jobTitle: user.jobTitle || "",
        timeZone: user.timeZone || "",
        welcomeEmail: user.welcomeEmail || "no",
        deleteAuditReports: user.deleteAuditReports || "no",
        role: user.role || "",
        status: user.status || "active",
        isEmailVerify: user.isEmailVerify || false,
        location: {
          locationType: user.location?.locationType || "Point",
          address: user.location?.address || "",
          coordinates: user.location?.coordinates || [],
        },
      });
    } else {
      // Reset form for add mode
      setFormData({
        firstName: "",
        lastName: "",
        shortName: "",
        email: "",
        phone: "",
        jobTitle: "",
        timeZone: "",
        welcomeEmail: "no",
        deleteAuditReports: "no",
        role: "",
        status: "active",
        isEmailVerify: false,
        location: {
          locationType: "Point",
          address: "",
          coordinates: [],
        },
      });
    }
    // Reset validation state when modal opens
    setTouchedFields({});
    setShowAllErrors(false);
  }, [user, isEditing]);

  // Check if form is valid (including new required fields)
  const isFormValid =
    formData.firstName.trim() !== "" &&
    formData.lastName.trim() !== "" &&
    formData.shortName.trim() !== "" &&
    formData.email.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
    formData.phone.trim() !== "" &&
    formData.jobTitle.trim() !== "" &&
    formData.timeZone !== "" &&
    formData.role !== "" &&
    formData.location.address.trim() !== "";

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Handle save with validation
  const handleSaveWithValidation = () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }

    // Convert phone to string for consistency
    const dataToSave = {
      ...formData,
      phone: formData.phone,
    };

    if (isEditing) {
      onSave(user.id, dataToSave);
    } else {
      onSave(dataToSave);
    }
  };

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isFirstNameValid = formData.firstName.trim() !== "";
  const isLastNameValid = formData.lastName.trim() !== "";
  const isShortNameValid = formData.shortName.trim() !== "";
  const isEmailValid =
    formData.email.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPhoneValid = formData.phone.trim() !== "";
  const isJobTitleValid = formData.jobTitle.trim() !== "";
  const isTimeZoneValid = formData.timeZone !== "";
  const isRoleValid = formData.role !== "";
  const isAddressValid = formData.location.address.trim() !== "";

  // Handle input change
  const handleInputChange = (field, value) => {
    if (field.includes(".")) {
      // Handle nested object fields like location.address
      const [parent, child] = field.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  // Handle coordinates change
  const handleCoordinatesChange = (index, value) => {
    const newCoordinates = [...(formData.location.coordinates || [])];
    while (newCoordinates.length <= index) {
      newCoordinates.push(0);
    }
    newCoordinates[index] = parseFloat(value) || 0;
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        coordinates: newCoordinates,
      },
    }));
  };

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-medium text-red-400">
            {isEditing ? "Edit User" : "Add New User"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name *
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                onBlur={() => handleBlur("firstName")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("firstName") && !isFirstNameValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="First Name"
              />
              {shouldShowError("firstName") && !isFirstNameValid && (
                <p className="text-red-500 text-xs mt-1">
                  First name is required
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                onBlur={() => handleBlur("lastName")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("lastName") && !isLastNameValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Last Name"
              />
              {shouldShowError("lastName") && !isLastNameValid && (
                <p className="text-red-500 text-xs mt-1">
                  Last name is required
                </p>
              )}
            </div>

            {/* Short Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Short Name *
              </label>
              <input
                type="text"
                value={formData.shortName}
                onChange={(e) => handleInputChange("shortName", e.target.value)}
                onBlur={() => handleBlur("shortName")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("shortName") && !isShortNameValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Short Name"
              />
              {shouldShowError("shortName") && !isShortNameValid && (
                <p className="text-red-500 text-xs mt-1">
                  Short name is required
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("email") && !isEmailValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Email Address"
              />
              {shouldShowError("email") && !isEmailValid && (
                <p className="text-red-500 text-xs mt-1">
                  Valid email is required
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("phone") && !isPhoneValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Phone Number"
              />
              {shouldShowError("phone") && !isPhoneValid && (
                <p className="text-red-500 text-xs mt-1">
                  Phone number is required
                </p>
              )}
            </div>

            {/* Job Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title *
              </label>
              <input
                type="text"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                onBlur={() => handleBlur("jobTitle")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("jobTitle") && !isJobTitleValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Job Title"
              />
              {shouldShowError("jobTitle") && !isJobTitleValid && (
                <p className="text-red-500 text-xs mt-1">
                  Job title is required
                </p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role *
              </label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                onBlur={() => handleBlur("role")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("role") && !isRoleValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </option>
                ))}
              </select>
              {shouldShowError("role") && !isRoleValid && (
                <p className="text-red-500 text-xs mt-1">Role is required</p>
              )}
            </div>

            {/* Time Zone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time Zone *
              </label>
              <select
                value={formData.timeZone}
                onChange={(e) => handleInputChange("timeZone", e.target.value)}
                onBlur={() => handleBlur("timeZone")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("timeZone") && !isTimeZoneValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="">Select Time Zone</option>
                {timeZones.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              {shouldShowError("timeZone") && !isTimeZoneValid && (
                <p className="text-red-500 text-xs mt-1">
                  Time zone is required
                </p>
              )}
            </div>

            {/* Welcome Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Welcome Email
              </label>
              <select
                value={formData.welcomeEmail}
                onChange={(e) =>
                  handleInputChange("welcomeEmail", e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Delete Audit Reports */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Delete Audit Reports
              </label>
              <select
                value={formData.deleteAuditReports}
                onChange={(e) =>
                  handleInputChange("deleteAuditReports", e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Location Address */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <input
                type="text"
                value={formData.location.address}
                onChange={(e) =>
                  handleInputChange("location.address", e.target.value)
                }
                onBlur={() => handleBlur("address")}
                className={`w-full px-4 py-3 border rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm ${
                  shouldShowError("address") && !isAddressValid
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Full Address"
              />
              {shouldShowError("address") && !isAddressValid && (
                <p className="text-red-500 text-xs mt-1">Address is required</p>
              )}
            </div>

            {/* Coordinates */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={formData.location.coordinates[0] || ""}
                onChange={(e) => handleCoordinatesChange(0, e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                placeholder="Latitude"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={formData.location.coordinates[1] || ""}
                onChange={(e) => handleCoordinatesChange(1, e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                placeholder="Longitude"
              />
            </div>

            {/* Status Toggle */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleInputChange(
                      "status",
                      formData.status === "active" ? "inactive" : "active"
                    )
                  }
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
              <p className="text-xs text-gray-500 mt-1">
                {formData.status === "active"
                  ? "Active (user can access the system)"
                  : "Inactive (user cannot access the system)"}
              </p>
            </div>

            {/* Email Verified Toggle */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-gray-700">
                  Email Verified
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleInputChange("isEmailVerify", !formData.isEmailVerify)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.isEmailVerify ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.isEmailVerify ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {formData.isEmailVerify
                  ? "Email is verified"
                  : "Email is not verified"}
              </p>
            </div>
          </div>
        </div>

        {/* Footer with Save Button */}
        <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleSaveWithValidation}
            disabled={loading}
            className="w-full py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                {isEditing ? "Updating..." : "Creating..."}
              </span>
            ) : isEditing ? (
              "Update User"
            ) : (
              "Create User"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserAddEditModal;
