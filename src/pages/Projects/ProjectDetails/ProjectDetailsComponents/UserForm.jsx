import { usePropertyContext } from "../../../../contexts/PropertyContext";
import { toast } from "react-hot-toast";
import { useState, useEffect } from "react";
export const UserForm = ({
  projectId,
  property,
  hasContractor,
  contractorId,
}) => {
  const { createContractorUser, loading } = usePropertyContext();

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const companyId = property?.companyId?._id || property?.companyId;
    if (!companyId) {
      toast.error("Company ID is required");
      return;
    }

    if (!contractorId) {
      toast.error("Contractor ID is required");
      return;
    }

    const userData = {
      ...formData,
      role: "contributor", // Hidden field
      companyId: companyId, // Hidden field
      projectId: projectId, // Hidden field
      contractorId: contractorId, // Hidden field - from project data
      status: "active", // Default status
    };

    const result = await createContractorUser(userData);
    console.log("result", result);
    if (result.success) {
      toast.success("User created successfully!");
      setFormData({ firstName: "", email: "", phone: "" });
    } else {
      toast.error(result.error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (!hasContractor) {
    return (
      <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
        <div className="text-center">
          <div className="text-yellow-600 mb-2">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-yellow-800 mb-2">
            No Contractor Available
          </h3>
          <p className="text-yellow-700">
            You need to create a contractor first before you can enroll users.
            Please switch to the "Enroll Contractor" tab.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border ">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Enroll User</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder="Enter first name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder="Enter email address"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder="Enter phone number"
          />
        </div>

        <div className="bg-gray-50 p-3 rounded-md">
          <p className="text-sm text-gray-600">
            <strong>Note:</strong> This user will be assigned to the existing
            contractor for this project.
          </p>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
};
