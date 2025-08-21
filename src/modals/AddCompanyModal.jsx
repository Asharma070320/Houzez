import React, { useState, useEffect } from "react";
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
      setLogoPreview(editingCompany.logo);
    } else {
      resetForm();
    }
  }, [editingCompany, isOpen]);

  console.log({ formData });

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
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  console.log(logoPreview,'logo')


  // const handleLogoUpload = (e) => {
  //   const file = e.target.files[0];
  //   console.log(file);
    
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onload = () => {
  //       setLogoPreview(reader.result);
  //       setFormData((prev) => ({
  //         ...prev,
  //         logo: file,
  //       }));
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

   const handleLogoUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.readAsDataURL(file);

  reader.onload = (e) => {
    const img = new Image();
    img.src = e.target.result;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // 🔹 Resize dimensions (reduce width if too big)
      const MAX_WIDTH = 800;  // adjust as needed
      const MAX_HEIGHT = 800;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height = Math.round((height *= MAX_WIDTH / width));
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width = Math.round((width *= MAX_HEIGHT / height));
          height = MAX_HEIGHT;
        }
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      // 🔹 Compress image to ~60% quality
      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);
 setLogoPreview(reader.result);
        setFormData((prev) => ({
          ...prev,
          logo: file,
        }));
      // Store compressed image
      // setModalData((prev) => ({
      //   ...prev,
      //   image: compressedBase64,  // much smaller base64 string
      //   // imagePreview: URL.createObjectURL(file), // preview (optional)
      // }));
    };
  };
};


  const handleSubmit = () => {
    if (formData.companyName.trim()) {
      console.log({...formData,imageUrl : logoPreview},'runununrunr')
      const obj = {...formData,imageUrl : logoPreview}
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
          {/* Header - Changed text color to red-400 */}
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

          {/* Content - No structural changes, only color updates */}
          <div className="p-4 sm:p-6">
            <div className="space-y-4 sm:space-y-2">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Logo
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg"
                      onChange={handleLogoUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {/* Changed bg from green to red */}
                    <div className="w-20 h-20 bg-red-400  rounded flex items-center justify-center text-white font-medium cursor-pointer hover:bg-red-600 transition-colors">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Logo preview"
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <span className="text-xs text-center leading-tight">
                          +<br />
                          Upload
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-3 min-w-0">
                  {/* Changed focus ring to red */}
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Company / Department *"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  />
                  {/* Changed focus ring to red */}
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
                * png, jpg file formats are allowed. size limit up to 150kb is
                supported
              </p>

              <div className="rounded-md p-4">
                <div className="space-y-3">
                  {/* Changed focus ring to red */}
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Company Address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    {/* Changed focus ring to red */}
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                    />
                    {/* Changed focus ring to red */}
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                    />
                  </div>
                  {/* Changed focus ring to red */}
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
                  {/* Changed border and bg to red */}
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
                  {/* Changed border and bg to red */}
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
                {/* Changed button to red */}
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
