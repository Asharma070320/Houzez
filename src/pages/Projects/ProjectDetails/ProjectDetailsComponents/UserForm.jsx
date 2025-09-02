// // import { usePropertyContext } from "../../../../contexts/PropertyContext";
// // import { toast } from "react-hot-toast";
// // import { useState, useEffect } from "react";

// // export const UserForm = ({
// //   projectId,
// //   property,
// //   hasContractor,
// //   contractorId,
// // }) => {
// //   const { createContractorUser, loading } = usePropertyContext();

// //   const [formData, setFormData] = useState({
// //     firstName: "",
// //     email: "",
// //     phone: "",
// //   });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const companyId = property?.companyId?._id || property?.companyId;
// //     if (!companyId) {
// //       toast.error("Company ID is required");
// //       return;
// //     }

// //     if (!contractorId) {
// //       toast.error("Contractor ID is required");
// //       return;
// //     }

// //     const userData = {
// //       ...formData,
// //       role: "contributor", // Hidden field
// //       companyId: companyId, // Hidden field
// //       projectId: projectId, // Hidden field
// //       contractorId: contractorId, // Hidden field - from project data
// //       status: "active", // Default status
// //     };

// //     const result = await createContractorUser(userData);
// //     console.log("result", result);
// //     if (result.success) {
// //       toast.success("User created successfully!");
// //       setFormData({ firstName: "", email: "", phone: "" });
// //     } else {
// //       toast.error(result.error);
// //     }
// //   };

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   if (!hasContractor) {
// //     return (
// //       <div className="bg-yellow-50 p-8 rounded-lg border border-yellow-200 w-full max-w-2xl mx-auto">
// //         <div className="text-center">
// //           <div className="text-yellow-600 mb-4">
// //             <svg
// //               className="w-16 h-16 mx-auto"
// //               fill="none"
// //               stroke="currentColor"
// //               viewBox="0 0 24 24"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeWidth={1.5}
// //                 d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
// //               />
// //             </svg>
// //           </div>
// //           <h3 className="text-xl font-semibold text-yellow-800 mb-3">
// //             No Contractor Available
// //           </h3>
// //           <p className="text-yellow-700 text-base leading-relaxed">
// //             You need to create a contractor first before you can enroll users.
// //             Please switch to the "Enroll Contractor" tab to get started.
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="bg-white p-8 rounded-lg shadow-sm border w-full max-w-2xl mx-auto">
// //       <div className="mb-6">
// //         <h3 className="text-xl font-semibold text-gray-900 mb-2">
// //           Enroll User
// //         </h3>
// //         <p className="text-gray-600 text-sm">
// //           Add a new user to work with the contractor
// //         </p>
// //       </div>

// //       <form onSubmit={handleSubmit} className="space-y-6">
// //         <div>
// //           <label
// //             htmlFor="firstName"
// //             className="block text-sm font-medium text-gray-700 mb-2"
// //           >
// //             First Name *
// //           </label>
// //           <input
// //             type="text"
// //             id="firstName"
// //             name="firstName"
// //             value={formData.firstName}
// //             onChange={handleChange}
// //             required
// //             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
// //             placeholder="Enter first name"
// //           />
// //         </div>

// //         <div>
// //           <label
// //             htmlFor="email"
// //             className="block text-sm font-medium text-gray-700 mb-2"
// //           >
// //             Email Address *
// //           </label>
// //           <input
// //             type="email"
// //             id="email"
// //             name="email"
// //             value={formData.email}
// //             onChange={handleChange}
// //             required
// //             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
// //             placeholder="Enter email address"
// //           />
// //         </div>

// //         <div>
// //           <label
// //             htmlFor="phone"
// //             className="block text-sm font-medium text-gray-700 mb-2"
// //           >
// //             Phone Number *
// //           </label>
// //           <input
// //             type="tel"
// //             id="phone"
// //             name="phone"
// //             value={formData.phone}
// //             onChange={handleChange}
// //             required
// //             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
// //             placeholder="Enter phone number"
// //           />
// //         </div>

// //         {/* Spacer div to match contractor form height */}
// //         <div className="min-h-[80px]">
// //           <div className="bg-green-50 p-4 rounded-md border border-green-200">
// //             <div className="flex items-start">
// //               <div className="flex-shrink-0">
// //                 <svg
// //                   className="h-5 w-5 text-green-400"
// //                   fill="currentColor"
// //                   viewBox="0 0 20 20"
// //                 >
// //                   <path
// //                     fillRule="evenodd"
// //                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
// //                     clipRule="evenodd"
// //                   />
// //                 </svg>
// //               </div>
// //               <div className="ml-3">
// //                 <p className="text-sm text-green-700">
// //                   <strong>Note:</strong> This user will be assigned to the
// //                   existing contractor for this project with contributor role.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="flex justify-end pt-6 border-t border-gray-200">
// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="px-8 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
// //           >
// //             {loading ? (
// //               <div className="flex items-center">
// //                 <svg
// //                   className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
// //                   xmlns="http://www.w3.org/2000/svg"
// //                   fill="none"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <circle
// //                     className="opacity-25"
// //                     cx="12"
// //                     cy="12"
// //                     r="10"
// //                     stroke="currentColor"
// //                     strokeWidth="4"
// //                   ></circle>
// //                   <path
// //                     className="opacity-75"
// //                     fill="currentColor"
// //                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
// //                   ></path>
// //                 </svg>
// //                 Creating...
// //               </div>
// //             ) : (
// //               "Create User"
// //             )}
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // };
// import { usePropertyContext } from "../../../../contexts/PropertyContext";
// import { toast } from "react-hot-toast";
// import { useState, useEffect } from "react";

// export const UserForm = ({ projectId, property, hasContractor }) => {
//   const { createContractorUser, getAllContractors, loading } =
//     usePropertyContext();

//   const [formData, setFormData] = useState({
//     firstName: "",
//     email: "",
//     phone: "",
//     contractorId: "", // <-- now inside formData
//   });

//   const [contractors, setContractors] = useState([]);

//   // Fetch contractors when property/project changes
//   useEffect(() => {
//     const loadContractors = async () => {
//       try {
//         const companyId = property?.companyId?._id || property?.companyId;
//         if (!companyId) return;

//         const result = await getAllContractors({ projectId });
//         if (result.success) {
//           setContractors(result.data || []);
//         } else {
//           toast.error(result.error || "Failed to load contractors");
//         }
//       } catch (err) {
//         toast.error("Error fetching contractors");
//       }
//     };
//     loadContractors();
//   }, [projectId]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const companyId = property?.companyId?._id || property?.companyId;
//     if (!companyId) {
//       toast.error("Company ID is required");
//       return;
//     }

//     if (!formData.contractorId) {
//       toast.error("Please select a contractor");
//       return;
//     }

//     const userData = {
//       ...formData,
//       role: "contributor",
//       companyId,
//       projectId,
//       status: "active",
//     };

//     const result = await createContractorUser(userData);
//     if (result.success) {
//       toast.success("User created successfully!");
//       setFormData({ firstName: "", email: "", phone: "", contractorId: "" });
//     } else {
//       toast.error(result.error);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   if (!hasContractor) {
//     return (
//       <div className="bg-yellow-50 p-8 rounded-lg border border-yellow-200 w-full max-w-2xl mx-auto">
//         <div className="text-center">
//           <div className="text-yellow-600 mb-4">
//             <svg
//               className="w-16 h-16 mx-auto"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1.5}
//                 d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
//               />
//             </svg>
//           </div>
//           <h3 className="text-xl font-semibold text-yellow-800 mb-3">
//             No Contractor Available
//           </h3>
//           <p className="text-yellow-700 text-base leading-relaxed">
//             You need to create a contractor first before you can enroll users.
//             Please switch to the "Enroll Contractor" tab to get started.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white p-8 rounded-lg shadow-sm border w-full max-w-2xl mx-auto">
//       <div className="mb-6">
//         <h3 className="text-xl font-semibold text-gray-900 mb-2">
//           Enroll User
//         </h3>
//         <p className="text-gray-600 text-sm">
//           Add a new user to work with the contractor
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Contractor Dropdown */}
//         <div>
//           <label
//             htmlFor="contractorId"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Select Contractor *
//           </label>
//           <select
//             id="contractorId"
//             name="contractorId"
//             value={formData.contractorId}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
//           >
//             <option value="">-- Select Contractor --</option>
//             {contractors.map((contractor) => (
//               <option key={contractor._id} value={contractor._id}>
//                 {contractor.name ||
//                   contractor.firstName + " " + contractor.lastName}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* First Name */}
//         <div>
//           <label
//             htmlFor="firstName"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             First Name *
//           </label>
//           <input
//             type="text"
//             id="firstName"
//             name="firstName"
//             value={formData.firstName}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
//             placeholder="Enter first name"
//           />
//         </div>

//         {/* Email */}
//         <div>
//           <label
//             htmlFor="email"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Email Address *
//           </label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
//             placeholder="Enter email address"
//           />
//         </div>

//         {/* Phone */}
//         <div>
//           <label
//             htmlFor="phone"
//             className="block text-sm font-medium text-gray-700 mb-2"
//           >
//             Phone Number *
//           </label>
//           <input
//             type="tel"
//             id="phone"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
//             placeholder="Enter phone number"
//           />
//         </div>

//         {/* Note Section */}
//         <div className="min-h-[80px]">
//           <div className="bg-green-50 p-4 rounded-md border border-green-200">
//             <div className="flex items-start">
//               <div className="flex-shrink-0">
//                 <svg
//                   className="h-5 w-5 text-green-400"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </div>
//               <div className="ml-3">
//                 <p className="text-sm text-green-700">
//                   <strong>Note:</strong> This user will be assigned to the
//                   selected contractor for this project with contributor role.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Submit */}
//         <div className="flex justify-end pt-6 border-t border-gray-200">
//           <button
//             type="submit"
//             disabled={loading}
//             className="px-8 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
//           >
//             {loading ? (
//               <div className="flex items-center">
//                 <svg
//                   className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     className="opacity-25"
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   ></circle>
//                   <path
//                     className="opacity-75"
//                     fill="currentColor"
//                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   ></path>
//                 </svg>
//                 Creating...
//               </div>
//             ) : (
//               "Create User"
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

import { usePropertyContext } from "../../../../contexts/PropertyContext";
import { toast } from "react-hot-toast";
import { useState, useEffect, useCallback, useMemo } from "react";

export const UserForm = ({ projectId, property, hasContractor }) => {
  const { createContractorUser, getAllContractors, loading } =
    usePropertyContext();

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    contractorId: "",
  });

  const [contractors, setContractors] = useState([]);
  const [isLoadingContractors, setIsLoadingContractors] = useState(false);

  // Memoize companyId to prevent unnecessary re-renders
  const companyId = useMemo(() => {
    return property?.companyId?._id || property?.companyId;
  }, [property?.companyId]);

  // Memoized function to load contractors
  const loadContractors = useCallback(async () => {
    if (!companyId || !projectId) return;

    setIsLoadingContractors(true);
    try {
      const result = await getAllContractors({ projectId });
      if (result.success) {
        setContractors(result.data || []);
      } else {
        toast.error(result.error || "Failed to load contractors");
        setContractors([]);
      }
    } catch (err) {
      console.error("Error fetching contractors:", err);
      toast.error("Error fetching contractors");
      setContractors([]);
    } finally {
      setIsLoadingContractors(false);
    }
  }, [companyId, projectId, getAllContractors]);

  // Fetch contractors when dependencies change
  useEffect(() => {
    loadContractors();
  }, [loadContractors]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!companyId) {
      toast.error("Company ID is required");
      return;
    }

    if (!formData.contractorId) {
      toast.error("Please select a contractor");
      return;
    }

    const userData = {
      ...formData,
      role: "contributor",
      companyId,
      projectId,
      status: "active",
    };

    const result = await createContractorUser(userData);
    if (result.success) {
      toast.success("User created successfully!");
      setFormData({ firstName: "", email: "", phone: "", contractorId: "" });
      // Optionally refresh contractors list
      loadContractors();
    } else {
      toast.error(result.error);
    }
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  if (!hasContractor) {
    return (
      <div className="bg-yellow-50 p-8 rounded-lg border border-yellow-200 w-full max-w-2xl mx-auto">
        <div className="text-center">
          <div className="text-yellow-600 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-yellow-800 mb-3">
            No Contractor Available
          </h3>
          <p className="text-yellow-700 text-base leading-relaxed">
            You need to create a contractor first before you can enroll users.
            Please switch to the "Enroll Contractor" tab to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Enroll User
        </h3>
        <p className="text-gray-600 text-sm">
          Add a new user to work with the contractor
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contractor Dropdown */}
        <div className="">
          <label
            htmlFor="contractorId"
            className="text-sm font-medium text-gray-700 mb-2"
          >
            Select Contractor *
          </label>
          <select
            id="contractorId"
            name="contractorId"
            value={formData.contractorId}
            onChange={handleChange}
            required
            disabled={isLoadingContractors}
            className="w-full px-4 py-3 ml-40 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">
              {isLoadingContractors
                ? "Loading contractors..."
                : "-- Select Contractor --"}
            </option>
            {contractors.map((contractor) => (
              <option key={contractor._id} value={contractor._id}>
                {contractor.name ||
                  `${contractor.firstName || ""} ${
                    contractor.lastName || ""
                  }`.trim() ||
                  "Unnamed Contractor"}
              </option>
            ))}
          </select>
          {isLoadingContractors && (
            <p className="text-sm text-gray-500 mt-1">Loading contractors...</p>
          )}
        </div>

        {/* First Name */}
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-2"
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
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            placeholder="Enter first name"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            placeholder="Enter email address"
          />
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            placeholder="Enter phone number"
          />
        </div>

        {/* Note Section */}
        <div className="min-h-[80px]">
          <div className="bg-green-50 p-4 rounded-md border border-green-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">
                  <strong>Note:</strong> This user will be assigned to the
                  selected contractor for this project with contributor role.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={loading || isLoadingContractors}
            className="px-8 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
          >
            {loading ? (
              <div className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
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
                Creating...
              </div>
            ) : (
              "Create User"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
