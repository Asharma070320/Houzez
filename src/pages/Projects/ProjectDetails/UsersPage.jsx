import { useState, useEffect } from "react";
import { usePropertyContext } from "../../../contexts/PropertyContext";
import { toast } from "react-hot-toast";
import { ContractorForm } from "./ProjectDetailsComponents/ContractorForm";
import { UserForm } from "./ProjectDetailsComponents/UserForm";
import InspectorForm from "./ProjectDetailsComponents/InspectorForm";
import UsersList from "./ProjectDetailsComponents/UsersList";

import InspectorList from "./ProjectDetailsComponents/InspectorList";
import ContractorList from "./ProjectDetailsComponents/ContractorList";

// Contractor List Component (Commented out for now)
// const ContractorList = ({ property }) => {
//   if (!property?.contractorId || property.contractorId.length === 0) {
//     return (
//       <div className="bg-gray-50 p-6 rounded-lg border">
//         <p className="text-gray-600 text-center">
//           No contractors found for this project.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-sm border">
//       <div className="p-6 border-b border-gray-200">
//         <h3 className="text-lg font-semibold text-gray-900">
//           Project Contractors
//         </h3>
//         <p className="text-gray-600 text-sm mt-1">
//           {property.contractorId.length} contractor(s) enrolled
//         </p>
//       </div>
//       <div className="divide-y divide-gray-200">
//         {property.contractorId.map((contractor, index) => (
//           <div key={contractor._id || index} className="p-6">
//             <div className="flex items-start justify-between">
//               <div className="flex-1">
//                 <h4 className="text-sm font-medium text-gray-900">
//                   {contractor.name || `Contractor ${index + 1}`}
//                 </h4>
//                 <div className="mt-1 space-y-1">
//                   {contractor.email && (
//                     <p className="text-sm text-gray-600">
//                       <span className="font-medium">Email:</span>{" "}
//                       {contractor.email}
//                     </p>
//                   )}
//                   {contractor.phone && (
//                     <p className="text-sm text-gray-600">
//                       <span className="font-medium">Phone:</span>{" "}
//                       {contractor.phone}
//                     </p>
//                   )}
//                   {contractor.status && (
//                     <span
//                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                         contractor.status === "active"
//                           ? "bg-green-100 text-green-800"
//                           : "bg-red-100 text-red-800"
//                       }`}
//                     >
//                       {contractor.status}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// Users List Component (Commented out for now)
// const UsersList = ({ property }) => {
//   if (!property?.contributorId || property.contributorId.length === 0) {
//     return (
//       <div className="bg-gray-50 p-6 rounded-lg border">
//         <p className="text-gray-600 text-center">
//           No users found for this project.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-sm border">
//       <div className="p-6 border-b border-gray-200">
//         <h3 className="text-lg font-semibold text-gray-900">Project Users</h3>
//         <p className="text-gray-600 text-sm mt-1">
//           {property.contributorId.length} user(s) enrolled
//         </p>
//       </div>
//       <div className="divide-y divide-gray-200">
//         {property.contributorId.map((user, index) => (
//           <div key={user._id || index} className="p-6">
//             <div className="flex items-start justify-between">
//               <div className="flex-1">
//                 <h4 className="text-sm font-medium text-gray-900">
//                   {user.firstName || user.name || `User ${index + 1}`}
//                 </h4>
//                 <div className="mt-1 space-y-1">
//                   {user.email && (
//                     <p className="text-sm text-gray-600">
//                       <span className="font-medium">Email:</span> {user.email}
//                     </p>
//                   )}
//                   {user.phone && (
//                     <p className="text-sm text-gray-600">
//                       <span className="font-medium">Phone:</span> {user.phone}
//                     </p>
//                   )}
//                   {user.role && (
//                     <p className="text-sm text-gray-600">
//                       <span className="font-medium">Role:</span> {user.role}
//                     </p>
//                   )}
//                   {user.status && (
//                     <span
//                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                         user.status === "active"
//                           ? "bg-green-100 text-green-800"
//                           : "bg-red-100 text-red-800"
//                       }`}
//                     >
//                       {user.status}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// Main UsersPage Component
export const UsersPage = ({ projectId, property }) => {
  const { getProperty } = usePropertyContext();
  const [activeTab, setActiveTab] = useState("user"); // Default to user tab
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [contractorId, setContractorId] = useState(null);
  const [hasContractor, setHasContractor] = useState(
    property?.contractorId && property.contractorId.length > 0
  );

  useEffect(() => {
    const exists = property?.contractorId && property.contractorId.length > 0;
    setHasContractor(exists);
    if (exists) {
      setContractorId(property.contractorId[0]._id || property.contractorId[0]);
    }
  }, [property]);

  const handleContractorSuccess = (newContractor) => {
    // Immediately update local state
    setHasContractor(true);
    setContractorId(newContractor._id);

    // Auto-switch to users tab
    setTimeout(() => {
      setActiveTab("user");
    }, 1500);
  };

  const companyId = property?.companyId?._id || property?.companyId;
  console.log({ companyId });

  useEffect(() => {
    if (!hasContractor) {
      setActiveTab("contractor");
    }
  }, [hasContractor]);

  const tabs = [
    {
      id: "contractor",
      label: "Enroll Contractor",
      // Disable if contractor already exists
    },
    {
      id: "list-contractors",
      label: "View Contractors",
    },
    {
      id: "user",
      label: "Enroll User",
      disabled: !hasContractor, // Disable if no contractor
    },
    {
      id: "inspector",
      label: "Enroll Inspector",
    },
    // Commented out for now
    {
      id: "list-inspectors",
      label: "View Inspectors",
      count: property?.contractorId?.length || 0,
    },
    {
      id: "list-users",
      label: "View Users",
      count: property?.contributorId?.length || 0,
    },
  ];

  return (
    <div className="p-6">
      {/* Tab Navigation - Using navbar style */}
      <div className="flex gap-10 overflow-x-auto justify-center mb-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && setActiveTab(tab.id)}
              disabled={tab.disabled}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
                isActive
                  ? "bg-red-500 border-red-500 text-white shadow-sm"
                  : tab.disabled
                  ? "bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
              }`}
            >
              {tab.label}
              {/* {tab.count !== undefined && (
                <span className="ml-2 text-xs">({tab.count})</span>
              )} */}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="w-full flex justify-center ">
        <div className="max-w-4xl">
          {activeTab === "contractor" && (
            <ContractorForm
              projectId={projectId}
              property={property}
              onSuccess={handleContractorSuccess}
            />
          )}

          {activeTab === "user" && (
            <UserForm
              projectId={projectId}
              property={property}
              hasContractor={hasContractor}
              contractorId={contractorId}
            />
          )}
          {activeTab === "inspector" && (
            <InspectorForm
              projectId={projectId}
              property={property}
              hasContractor={hasContractor}
              contractorId={contractorId}
            />
          )}
          {/* Commented out for now */}
          {activeTab === "list-inspectors" && (
            <InspectorList companyId={companyId} />
          )}
          {activeTab === "list-contractors" && (
            <ContractorList projectId={projectId} />
          )}

          {activeTab === "list-users" && <UsersList companyId={companyId} />}
        </div>
      </div>
    </div>
  );
};
