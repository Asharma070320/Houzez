import React, { useState, useEffect } from "react";
import UploadToSpace from "../utils/uploadToSpace"; // Adjust path as needed
import AddAssignModal from "./AddAssignModal";

const AddCompanyModal = ({ isOpen, onClose, onSave, editingCompany }) => {
  const [formData, setFormData] = useState({
    companyName: "",
    shortName: "",
    logo: null,
    address: "",
    city: "",
    state: "",
    country: "",
    status: "active",
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [uploadedImageKey, setUploadedImageKey] = useState("");

  useEffect(() => {
    if (editingCompany) {
      setFormData({
        id: editingCompany?._id,
        companyName: editingCompany?.companyName,
        shortName: editingCompany?.shortName,
        logo: editingCompany?.image,
        address: editingCompany?.location?.address,
        city: editingCompany?.location?.address,
        state: editingCompany?.location?.address,
        country: editingCompany?.location?.address,
        status: editingCompany?.status,
      });

      // Set the initial image for UploadToSpace
      setUploadedImageKey(editingCompany.image || "");
      setLogoPreview(
        editingCompany.image
          ? `${import.meta.env.VITE_ENDPOINT}/${
              import.meta.env.VITE_BUCKET_NAME
            }/${editingCompany.image}`
          : null
      );
    } else {
      resetForm();
    }
  }, [editingCompany, isOpen]);

  const resetForm = () => {
    setFormData({
      companyName: "",
      shortName: "",
      logo: null,
      address: "",
      city: "",
      state: "",
      country: "",
      status: "active",
    });
    setLogoPreview(null);
    setUploadedImageKey("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle successful upload
  const handleUploadSuccess = (imageKey, file) => {
    setUploadedImageKey(imageKey);
    setFormData((prev) => ({
      ...prev,
      logo: imageKey,
    }));

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);
    setLogoPreview(previewUrl);
  };

  // Handle upload error
  const handleUploadError = (errorMessage) => {
    console.error("Upload error:", errorMessage);
    alert(errorMessage);
  };

  const handleSubmit = () => {
    if (formData.companyName.trim()) {
      const obj = {
        ...formData,
        imageUrl: uploadedImageKey, // Use the key from UploadToSpace
      };
      onSave(obj);
      resetForm();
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
          className="bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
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
          <div className="p-4 sm:p-6">
            <div className="space-y-4 sm:space-y-2">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Logo
                  </label>

                  {/* Replace the manual file input with UploadToSpace */}
                  <UploadToSpace
                    onUploadSuccess={handleUploadSuccess}
                    onUploadError={handleUploadError}
                    initialImage={editingCompany?.image || ""}
                    className="w-20 h-20"
                  />
                </div>

                <div className="flex-1 space-y-3 min-w-0">
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Company / Department *"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  />
                  <input
                    type="text"
                    name="shortName"
                    value={formData.shortName}
                    onChange={handleInputChange}
                    placeholder="Short Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500">
                * png, jpg file formats are allowed. size limit up to 5MB is
                supported
              </p>

              <div className="rounded-md p-4">
                <div className="space-y-3">
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Company Address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                    />
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="Country"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                  />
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
                  <span className="ml-2 text-gray-700 text-sm">In-active</span>
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm"
                >
                  {editingCompany ? "Update" : "Save"}
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
                >
                  Cancel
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
