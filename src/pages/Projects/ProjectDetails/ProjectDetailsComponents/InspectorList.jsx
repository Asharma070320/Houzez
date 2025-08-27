// ProjectDetailsComponents/InspectorList.js
import { useState, useEffect } from "react";
import { usePropertyContext } from "../../../../contexts/PropertyContext";
import { toast } from "react-hot-toast";

const InspectorList = (companyId) => {
  const { getAllInspector, loading, setLoading } = usePropertyContext();
  const [inspectors, setInspectors] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    fetchInspectors();
  }, []);

  const fetchInspectors = async () => {
    setFetchLoading(true);
    try {
      const result = await getAllInspector(companyId);
      if (result.success) {
        setInspectors(result.data);
      } else {
        toast.error(result.error || "Failed to fetch inspectors");
      }
    } catch (error) {
      toast.error("Failed to fetch inspectors");
    } finally {
      setFetchLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
        <span className="ml-3 text-gray-600">Loading inspectors...</span>
      </div>
    );
  }

  if (!inspectors || inspectors.length === 0) {
    return (
      <div className="bg-gray-50 p-8 rounded-lg border text-center">
        <div className="text-gray-400 mb-3">
          <svg
            className="mx-auto h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.40A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">
          No Inspectors Found
        </h3>
        <p className="text-gray-600">No inspectors have been enrolled yet.</p>
        <button
          onClick={fetchInspectors}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            All Inspectors
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            {inspectors.length} inspector{inspectors.length !== 1 ? "s" : ""}{" "}
            found
          </p>
        </div>
        <button
          onClick={fetchInspectors}
          className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Job Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {inspectors.map((inspector, index) => (
              <tr key={inspector._id || index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {inspector.firstName
                          ? inspector.firstName.charAt(0).toUpperCase()
                          : "I"}
                      </span>
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">
                        {inspector.firstName || "Unknown"}{" "}
                        {inspector.lastName || ""}
                      </div>
                      {inspector.shortName && (
                        <div className="text-sm text-gray-500">
                          {inspector.shortName}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    {inspector.email || "-"}
                    {inspector.isEmailVerify && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                        Verified
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {inspector.phone || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {inspector.jobTitle || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {inspector.role || "inspector"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      inspector.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {inspector.status === "active" ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InspectorList;
