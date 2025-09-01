import React from "react";
import { X, Users, User, Shield, UserCheck } from "lucide-react";

const UserListModal = ({ isOpen, onClose, property }) => {
  if (!isOpen || !property) return null;
  console.log({ property });

  // Combine all users from different categories
  const allUsers = [
    // Contributors
    ...(property.contributors || []).map((user) => ({
      ...user,
      role: "Contributor",
      type: "contributor",
    })),
    // Inspectors
    ...(property.inspectors || []).map((user) => ({
      ...user,
      role: "Inspector",
      type: "inspector",
    })),
    // Contractors (they have different structure)
    ...(property.contractors || []).map((contractor) => ({
      _id: contractor._id,
      firstName: contractor.name || "N/A",
      lastName: "",
      email: contractor.email || "N/A",
      phone: contractor.phone || "N/A",
      jobTitle: contractor.jobTitle || "N/A",
      role: "Contractor",
      type: "contractor",
      status: contractor.status || "active",
    })),
  ];

  const getRoleIcon = (type) => {
    switch (type) {
      case "contributor":
        return <User className="w-4 h-4 text-blue-500" />;
      case "inspector":
        return <Shield className="w-4 h-4 text-green-500" />;
      case "contractor":
        return <UserCheck className="w-4 h-4 text-purple-500" />;
      default:
        return <Users className="w-4 h-4 text-gray-500" />;
    }
  };

  const getRoleBadgeColor = (type) => {
    switch (type) {
      case "contributor":
        return "bg-blue-100 text-blue-800";
      case "inspector":
        return "bg-green-100 text-green-800";
      case "contractor":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[80vh] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Users for {property.name}
              </h3>
              <p className="text-sm text-gray-600">
                Total Users: {allUsers.length}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {allUsers.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  No users found for this property
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Email
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Phone
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Job Title
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Role
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user, index) => (
                      <tr
                        key={user._id || index}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {getRoleIcon(user.type)}
                            <span className="font-medium text-gray-900">
                              {user.firstName} {user.lastName || ""}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {user.email || "N/A"}
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {user.phone || "N/A"}
                        </td>
                        <td className="py-3 px-4 text-gray-600">
                          {user.jobTitle || "N/A"}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(
                              user.type
                            )}`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              (user.status || "active") === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {(user.status || "active").charAt(0).toUpperCase() +
                              (user.status || "active").slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden p-4 space-y-4">
                {allUsers.map((user, index) => (
                  <div
                    key={user._id || index}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getRoleIcon(user.type)}
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {user.firstName} {user.lastName || ""}
                          </h4>
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getRoleBadgeColor(
                              user.type
                            )}`}
                          >
                            {user.role}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          (user.status || "active") === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {(user.status || "active").charAt(0).toUpperCase() +
                          (user.status || "active").slice(1)}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-500">Email:</span>
                        <span className="ml-2 text-gray-700">
                          {user.email || "N/A"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Phone:</span>
                        <span className="ml-2 text-gray-700">
                          {user.phone || "N/A"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Job Title:</span>
                        <span className="ml-2 text-gray-700">
                          {user.jobTitle || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserListModal;
