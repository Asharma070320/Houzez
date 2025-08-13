import React, { useState } from "react";
import { GetCtx } from "../contexts/CompaniesContext"; 

const AddAssignModal = ({ isOpen, onClose, companyId }) => {
  const { addCompanyAdmin } = GetCtx();
  
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    role: "clientadmin",
    status: "active"
  });
  
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    // Basic validation
    if (!formData.firstName.trim() || !formData.email.trim()) {
      alert("Please fill in required fields (Full Name and Email)");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      
      await addCompanyAdmin(companyId, formData);
      
      // Reset form
      setFormData({
        firstName: "",
        email: "",
        phone: "",
        role: "clientadmin",
        status: "active"
      });
      
      // Close modal
      onClose();
      
      alert("Admin added successfully!");
      
    } catch (error) {
      console.error("Error adding admin:", error);
      alert("Failed to add admin. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // Reset form when canceling
    setFormData({
      firstName: "",
      email: "",
      phone: "",
      role: "clientadmin",
      status: "active"
    });
    onClose();
  };

//   console.log("Asignee-->>",{formData});
  

  return (
    <div className="fixed inset-0 backdrop-blur-[4px] flex items-center justify-center z-50">
      <div className="bg-white rounded-md shadow-lg w-[420px]">
        {/* Header */}
        <div className="bg-gray-800 text-white px-4 py-2 rounded-t-md font-semibold text-sm">
          Add Assignee
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex justify-between items-center">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Full Name*"
              className="border border-gray-300 rounded-md px-3 py-1.5 w-[100%] focus:outline-none focus:border-green-500 text-sm"
              disabled={loading}
            />
          </div>
          <p className="text-green-500 text-end mt-2 text-xs cursor-pointer hover:underline">
            Select Existing User
          </p>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email Address*"
            className="border border-gray-300 rounded-md px-3 py-1.5 w-full mt-3 focus:outline-none focus:border-green-500 text-sm"
            disabled={loading}
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+91 Mobile Number"
            className="border border-gray-300 rounded-md px-3 py-1.5 w-full mt-3 focus:outline-none focus:border-green-500 text-sm"
            disabled={loading}
          />

          <div className="w-full flex justify-end">
            <button 
              className="bg-blue-500 hover:bg-blue-600 text-white w-[50%] py-2 mt-4 rounded-md text-sm disabled:opacity-50"
              disabled={loading}
            >
              Login via OTP on Email id
            </button>
          </div>

          <div className="flex gap-2 mt-4">
            <button 
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-1.5 rounded-md text-sm disabled:opacity-50"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              className="border border-gray-400 px-5 py-1.5 rounded-md text-sm disabled:opacity-50"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAssignModal;