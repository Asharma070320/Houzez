//improved
import React, { useState, useEffect, useMemo } from "react";
import { usePropertyContext } from "../../../contexts/PropertyContext";

import { toast } from "react-hot-toast";
import { GetCtx } from "../../../contexts/CompaniesContext";

export const PropertyDetailsPage = ({
  projectId,
  property: initialProperty,
}) => {
  const { updateProperty } = usePropertyContext();
  const { companiesData } = GetCtx();

  // State
  const [property, setProperty] = useState(initialProperty);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState({});
  console.log({ property });
  // Update local property state when prop changes
  useEffect(() => {
    if (initialProperty) {
      setProperty(initialProperty);
      // Initialize edit form with current data
      setEditForm({
        name: initialProperty.name || "",
        companyId:
          initialProperty.companyId?._id || initialProperty.companyId || "",
        locationCode: initialProperty.locationCode || "",
        timeZone: initialProperty.timeZone || "GMT +00:00",
        address: initialProperty.location?.address || "",
        zipcode: initialProperty.zipcode || "",
        latitude: initialProperty.location?.latitude || "",
        longitude: initialProperty.location?.longitude || "",
        projectType: initialProperty.projectType || "",
      });
    }
  }, [initialProperty]);

  // Extract companies for dropdown
  const companies = useMemo(() => {
    return (companiesData || []).map((item) => ({
      id: item._id || item.id,
      name: item.companyName,
    }));
  }, [companiesData]);
  console.log({ companies }, "in propertydetailspage");

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle save
  const handleSave = async () => {
    try {
      setIsSaving(true);

      const updateData = {
        name: editForm.name,
        locationCode: editForm.locationCode,
        timeZone: editForm.timeZone,
        location: {
          address: editForm.address,
          latitude: editForm.latitude,
          longitude: editForm.longitude,
        },
        zipcode: editForm.zipcode,
        projectType: editForm.projectType,
        status: property.status, // Keep existing status
      };

      const result = await updateProperty(projectId, updateData);

      if (result.success) {
        toast.success("Property updated successfully");
        setIsEditing(false);
        // Update local property state with new data
        setProperty((prev) => ({
          ...prev,
          ...updateData,
          location: updateData.location,
        }));
      } else {
        toast.error(result.error || "Failed to update property");
      }
    } catch (err) {
      console.error("Error updating property:", err);
      toast.error("Failed to update property");
    } finally {
      setIsSaving(false);
    }
  };
  console.log({ property });
  // Handle cancel edit
  const handleCancelEdit = () => {
    // Reset form to original values
    if (property) {
      setEditForm({
        name: property.name || "",
        companyId: property.companyId?._id || property.companyId || "",
        locationCode: property.locationCode || "",
        timeZone: property.timeZone || "GMT +00:00",
        address: property.location?.address || "",
        zipcode: property.zipcode || "",
        latitude: property.location?.latitude || "",
        longitude: property.location?.longitude || "",
        projectType: property.projectType || "",
      });
    }
    setIsEditing(false);
  };

  // No property found
  if (!property) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500">Property data not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Property Details
        </h2>

        {/* Edit Button */}
        <button
          onClick={() => setIsEditing(!isEditing)}
          disabled={isSaving}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium disabled:opacity-50"
        >
          {isEditing ? "Cancel Edit" : "Edit Property"}
        </button>
      </div>

      {/* Status Badge */}
      {/* <div className="mb-6">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            property.isActive
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {property.isActive ? "Active" : "Inactive"}
        </span>
      </div> */}

      {/* Details Card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Company
              </label>
              {/* {isEditing ? (
                <select
                  value={editForm.companyId}
                  onChange={(e) =>
                    handleInputChange("companyId", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select a company</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name}
                    </option>
                  ))}
                </select>
              ) : ( */}
              <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                {property.companyId?.companyName ||
                  property.companyId?.name ||
                  "Not specified"}
              </p>
              {/* )} */}
            </div>

            {/* Project Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location name *
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter project name"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.name || "Not specified"}
                </p>
              )}
            </div>

            {/* Location Code */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location Code
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.locationCode}
                  onChange={(e) =>
                    handleInputChange("locationCode", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter location code"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.locationCode || "Not specified"}
                </p>
              )}
            </div>

            {/* Time Zone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Zone
              </label>
              {isEditing ? (
                <select
                  value={editForm.timeZone}
                  onChange={(e) =>
                    handleInputChange("timeZone", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="GMT +00:00">GMT +00:00</option>
                  <option value="GMT +01:00">GMT +01:00</option>
                  <option value="GMT +02:00">GMT +02:00</option>
                  <option value="GMT +03:00">GMT +03:00</option>
                  <option value="GMT +04:00">GMT +04:00</option>
                  <option value="GMT +05:00">GMT +05:00</option>
                  <option value="GMT +05:30">GMT +05:30 (IST)</option>
                  <option value="GMT +06:00">GMT +06:00</option>
                  <option value="GMT +07:00">GMT +07:00</option>
                  <option value="GMT +08:00">GMT +08:00</option>
                  <option value="GMT +09:00">GMT +09:00</option>
                  <option value="GMT +10:00">GMT +10:00</option>
                  <option value="GMT +11:00">GMT +11:00</option>
                  <option value="GMT +12:00">GMT +12:00</option>
                  <option value="GMT -01:00">GMT -01:00</option>
                  <option value="GMT -02:00">GMT -02:00</option>
                  <option value="GMT -03:00">GMT -03:00</option>
                  <option value="GMT -04:00">GMT -04:00</option>
                  <option value="GMT -05:00">GMT -05:00</option>
                  <option value="GMT -06:00">GMT -06:00</option>
                  <option value="GMT -07:00">GMT -07:00</option>
                  <option value="GMT -08:00">GMT -08:00</option>
                  <option value="GMT -09:00">GMT -09:00</option>
                  <option value="GMT -10:00">GMT -10:00</option>
                  <option value="GMT -11:00">GMT -11:00</option>
                  <option value="GMT -12:00">GMT -12:00</option>
                </select>
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.timeZone || "GMT +00:00"}
                </p>
              )}
            </div>

            {/* Full Address - Spans two columns */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Address
              </label>
              {isEditing ? (
                <textarea
                  value={editForm.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter full address"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md min-h-[80px]">
                  {property.location?.address || "Not specified"}
                </p>
              )}
            </div>

            {/* Postcode/Zipcode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Postcode/Zipcode
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.zipcode}
                  onChange={(e) => handleInputChange("zipcode", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter postcode"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.zipcode || "Not specified"}
                </p>
              )}
            </div>

            {/* Project Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Type
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.projectType}
                  onChange={(e) =>
                    handleInputChange("projectType", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter project type"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.projectType || "Not specified"}
                </p>
              )}
            </div>

            {/* Latitude */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.latitude}
                  onChange={(e) =>
                    handleInputChange("latitude", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter latitude"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.location?.latitude || "Not specified"}
                </p>
              )}
            </div>

            {/* Longitude */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.longitude}
                  onChange={(e) =>
                    handleInputChange("longitude", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter longitude"
                />
              ) : (
                <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                  {property.location?.longitude || "Not specified"}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons - Only show when editing */}
          {isEditing && (
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={handleCancelEdit}
                disabled={isSaving}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 flex items-center"
              >
                {isSaving && (
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                )}
                Save
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Additional Information */}
      <div className="mt-6 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Additional Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Registered On
              </label>
              <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                {property.createdAt
                  ? new Date(property.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Not available"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Updated
              </label>
              <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                {property.updatedAt
                  ? new Date(property.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Not available"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Users
              </label>
              <p className="px-3 py-2 text-gray-900 bg-gray-50 rounded-md">
                {property.contributorId.length + property.inspectorId.length ||
                  property.userCount ||
                  0}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
