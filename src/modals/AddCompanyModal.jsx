import React, { useState, useEffect } from "react";
import UploadToSpace from "../utils/uploadToSpace";
import AddAssignModal from "./AddAssignModal";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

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
  });

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  // S3 Image handling states - similar to defects

  const [imageUploading, setImageUploading] = useState(false);
  const [uploadedImageKey, setUploadedImageKey] = useState("");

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

  const resetForm = () => {
    setFormData({
      companyName: "",
      shortName: "",
      // logo: null,
      address: "",
      city: "",
      state: "",
      country: "",
      status: "active",
      image: "",
    });
    setPreviewUrl("");
    setUploadedImageKey("");
    setFile(null);
    setTouchedFields({});
    setShowAllErrors(false);
    setImageUploading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle field blur (mark as touched)
  const handleBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // S3 Upload function - similar to defects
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
      alert("Upload failed: " + err.message);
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
    // uploadedImageKey !== "" &&
    formData.address.trim() !== "" &&
    formData.city.trim() !== "" &&
    formData.state.trim() !== "" &&
    formData.country.trim() !== "";

  // Check if a field should show error
  const shouldShowError = (fieldName) => {
    return showAllErrors || touchedFields[fieldName];
  };

  // Field validations
  const isCompanyNameValid = formData.companyName.trim() !== "";
  const isShortNameValid = formData.shortName.trim() !== "";
  const isLogoValid = uploadedImageKey !== "";
  const isAddressValid = formData.address.trim() !== "";
  const isCityValid = formData.city.trim() !== "";
  const isStateValid = formData.state.trim() !== "";
  const isCountryValid = formData.country.trim() !== "";

  const handleSubmit = async () => {
    if (!isFormValid) {
      setShowAllErrors(true);
      return;
    }

    try {
      // Upload image if a new file was selected
      const finalImageKey = await handleUpload();

      const obj = {
        ...formData,
        imageUrl: finalImageKey,
        image: finalImageKey, // Ensure consistency
      };

      await onSave(obj);
      resetForm();
    } catch (error) {
      console.error("Error saving company:", error);
      alert("Error saving company. Please try again.");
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
          <div className="p-4 sm:p-6 overflow-y-auto">
            <div className="space-y-4 sm:space-y-2">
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

                  {/* {imageUploading && (
                    <div className="text-center mt-2">
                      <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                      <p className="text-xs text-gray-600 mt-1">Uploading...</p>
                    </div>
                  )} */}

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
                    {shouldShowError("companyName") && !isCompanyNameValid && (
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
                  <div>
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
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("city")}
                        placeholder="City *"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
                          shouldShowError("city") && !isCityValid
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                      {shouldShowError("city") && !isCityValid && (
                        <p className="text-red-500 text-xs mt-1">
                          City is required
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("state")}
                        placeholder="State *"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
                          shouldShowError("state") && !isStateValid
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                      {shouldShowError("state") && !isStateValid && (
                        <p className="text-red-500 text-xs mt-1">
                          State is required
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      onBlur={() => handleBlur("country")}
                      placeholder="Country *"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm ${
                        shouldShowError("country") && !isCountryValid
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />
                    {shouldShowError("country") && !isCountryValid && (
                      <p className="text-red-500 text-xs mt-1">
                        Country is required
                      </p>
                    )}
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
                  <span className="ml-2 text-gray-700 text-sm">In-active</span>
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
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
