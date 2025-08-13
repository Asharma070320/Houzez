import React from "react";
import { useState } from "react";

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

  // console.log({formData},"formmmm");
  
  React.useEffect(() => {
    if (editingCompany) {
      setFormData(editingCompany);
      setLogoPreview(editingCompany.logo);
    } else {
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
    }
  }, [editingCompany, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(name,value,formData);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLogoPreview(reader.result);
        setFormData((prev) => ({
          ...prev,
          logo: file,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (formData.companyName.trim()) {

      // console.log({formData})
      onSave(formData);



      setFormData({
        companyName: "",
        shortName: "",
        image: null,
        address: "",
        city: "",
        state: "",
        country: "",
        status: "active",
      });
      setLogoPreview(null);
    }
    console.log("Save",formData);
    
  };

  const handleCancel = () => {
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
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-lg w-full max-w-lg mx-auto max-h-[90vh] overflow-y-auto border"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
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
                  <div className="w-20 h-20 bg-green-500 rounded flex items-center justify-center text-white font-medium cursor-pointer hover:bg-green-600 transition-colors">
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
                <div>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Company / Department *"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="shortName"
                    value={formData.shortName}
                    onChange={handleInputChange}
                    placeholder="Short Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              * png, jpg file formats are allowed. size limit up to 150kb is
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white text-sm"
                  />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="State"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white text-sm"
                  />
                </div>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  placeholder="Country"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white text-sm"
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
                <div className="relative">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      formData.status === "active"
                        ? "border-green-500 bg-green-500"
                        : "border-gray-300"
                    }`}
                  >
                    {formData.status === "active" && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
                <span className="ml-2 text-gray-700 text-sm">active</span>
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
                <div className="relative">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      formData.status === "inactive"
                        ? "border-green-500 bg-green-500"
                        : "border-gray-300"
                    }`}
                  >
                    {formData.status === "inactive" && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
                <span className="ml-2 text-gray-700 text-sm">In-active</span>
              </label>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                onClick={handleSubmit}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm"
              >
                {editingCompany ? "Update" : "Save"}
              </button>
              <button
                onClick={handleCancel}
                className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md border border-gray-300 font-medium transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCompanyModal;