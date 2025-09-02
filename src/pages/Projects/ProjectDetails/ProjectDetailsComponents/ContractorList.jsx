// ProjectDetailsComponents/ContractorList.js
import { useState, useEffect } from "react";
import { usePropertyContext } from "../../../../contexts/PropertyContext";
import { toast } from "react-hot-toast";

const ContractorList = ({ projectId }) => {
  const { getAllContractors, loading, setLoading } = usePropertyContext();
  const [contractors, setContractors] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    if (projectId) {
      fetchContractors();
    }
  }, [projectId]);

  const fetchContractors = async () => {
    if (!projectId) {
      toast.error("Project ID is required");
      return;
    }

    setFetchLoading(true);
    try {
      const result = await getAllContractors({ projectId });
      if (result.success) {
        setContractors(result.data);
      } else {
        toast.error(result.error || "Failed to fetch contractors");
      }
    } catch (error) {
      toast.error("Failed to fetch contractors");
    } finally {
      setFetchLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
        <span className="ml-3 text-gray-600">Loading contractors...</span>
      </div>
    );
  }

  if (!contractors || contractors.length === 0) {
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
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0h2M7 7h10M7 11h4"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">
          No Contractors Found
        </h3>
        <p className="text-gray-600">
          No contractors have been enrolled for this project yet.
        </p>
        <button
          onClick={fetchContractors}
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
            Project Contractors
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            {contractors.length} contractor{contractors.length !== 1 ? "s" : ""}{" "}
            found
          </p>
        </div>
        <button
          onClick={fetchContractors}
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
                Created Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contractors.map((contractor, index) => (
              <tr key={contractor._id || index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-600 font-medium text-sm">
                        {contractor.name
                          ? contractor.name.charAt(0).toUpperCase()
                          : "C"}
                      </span>
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">
                        {contractor.name || "Unknown Contractor"}
                      </div>
                      {/* <div className="text-sm text-gray-500">
                        ID: {contractor._id}
                      </div> */}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {contractor.email || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {contractor.phone || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {contractor.createdAt
                    ? new Date(contractor.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )
                    : "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      contractor.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {contractor.status === "active" ? "Active" : "Inactive"}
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

export default ContractorList;
