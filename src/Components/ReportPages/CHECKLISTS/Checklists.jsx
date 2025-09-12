import React, { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Calendar,
  MapPin,
  User,
  Filter,
  FileText,
  Building,
  Activity,
  Users,
  ArrowLeft,
} from "lucide-react";
import useClientChecklists from "../../../hooks/useClientChecklists";
import { useNavigate } from "react-router-dom";

const ChecklistDashboard = () => {
  const {
    // Data from your existing context
    checklists,
    loading,
    error,
    totalCount,
    searchTerm,
    setSearchTerm,
    selectedLocation,
    setSelectedLocation,
    selectedMilestone,
    setSelectedMilestone,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
  } = useClientChecklists();
  const navigate = useNavigate();

  // Local filter states to match your design
  const [selectedSubLocation, setSelectedSubLocation] = useState("");
  const [selectedFloorLayout, setSelectedFloorLayout] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedInspector, setSelectedInspector] = useState("");
  const [selectedContractor, setSelectedContractor] = useState("");
  const [fromDate, setFromDate] = useState("");

  // Calculate status counts from actual data
  const statusCounts = useMemo(() => {
    const counts = {
      assigned: checklists.length,
      completed: checklists.filter((c) => c.status?.toLowerCase() === "closed")
        .length,
      pending: checklists.filter((c) => c.status?.toLowerCase() === "open")
        .length,
      overdue: checklists.filter((c) => c.status?.toLowerCase() === "submitted")
        .length,
    };
    return counts;
  }, [checklists]);

  // Get unique filter options from actual data
  const filterOptions = useMemo(() => {
    return {
      locations: [
        ...new Set(checklists.map((item) => item.locationName).filter(Boolean)),
      ],
      subLocations: [
        ...new Set(
          checklists.map((item) => item.sublocationName).filter(Boolean)
        ),
      ],
      activities: [
        ...new Set(checklists.map((item) => item.activityName).filter(Boolean)),
      ],
      inspectors: [
        ...new Set(checklists.map((item) => item.assignToName).filter(Boolean)),
      ],
      contractors: [
        ...new Set(
          checklists.map((item) => item.createdByName).filter(Boolean)
        ),
      ],
    };
  }, [checklists]);

  const applyFilters = () => {
    // You can implement filter application logic here
    console.log("Applying filters...");
  };

  const assignChecklist = () => {
    // Your assign checklist logic
    console.log("Assign checklist...");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading checklists...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/qms")}
                className="p-1 hover:bg-gray-100 rounded-md transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-xl font-semibold ">
                CHECKLIST DESIGN - ADMIN PAGE (COMPANY LEVEL)
              </h1>
            </div>
          </div>

          {/* Filters Section */}
          <div className="p-6">
            <div className="mb-4">
              <h2 className="text-lg font-medium mb-4">Filters</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                    {filterOptions.locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sub-Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sub-Location
                  </label>
                  <select
                    value={selectedSubLocation}
                    onChange={(e) => setSelectedSubLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                    {filterOptions.subLocations.map((subLocation) => (
                      <option key={subLocation} value={subLocation}>
                        {subLocation}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Floor Layout */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Floor Layout
                  </label>
                  <select
                    value={selectedFloorLayout}
                    onChange={(e) => setSelectedFloorLayout(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                  </select>
                </div>

                {/* Activity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Activity
                  </label>
                  <select
                    value={selectedActivity}
                    onChange={(e) => setSelectedActivity(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                    {filterOptions.activities.map((activity) => (
                      <option key={activity} value={activity}>
                        {activity}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Material */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Material
                  </label>
                  <select
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                  </select>
                </div>

                {/* Inspector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Inspector
                  </label>
                  <select
                    value={selectedInspector}
                    onChange={(e) => setSelectedInspector(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                    {filterOptions.inspectors.map((inspector) => (
                      <option key={inspector} value={inspector}>
                        {inspector}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Contractor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contractor
                  </label>
                  <select
                    value={selectedContractor}
                    onChange={(e) => setSelectedContractor(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select</option>
                    {filterOptions.contractors.map((contractor) => (
                      <option key={contractor} value={contractor}>
                        {contractor}
                      </option>
                    ))}
                  </select>
                </div>

                {/* From Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    From
                  </label>
                  <select
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-6">
                <button
                  onClick={applyFilters}
                  className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-2 rounded-md font-medium transition-colors"
                >
                  Apply Filters
                </button>
                <button
                  onClick={assignChecklist}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Assign Checklist
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {statusCounts.assigned}
            </div>
            <div className="text-sm text-gray-600 mt-1">Assigned</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {statusCounts.completed}
            </div>
            <div className="text-sm text-gray-600 mt-1">Completed</div>
            {/* <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-green-600 h-2 rounded-full" style={{width: '70%'}}></div>
            </div> */}
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {statusCounts.pending}
            </div>
            <div className="text-sm text-gray-600 mt-1">Pending</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {statusCounts.overdue}
            </div>
            <div className="text-sm text-gray-600 mt-1">Overdue</div>
          </div>
        </div>

        {/* Detailed Checklist View */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium">Detailed Checklist View</h2>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Checklist ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Sub Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Floor Layout
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Item
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Activity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Assigned To
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                    Assigned Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigned By
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {checklists.length > 0 ? (
                  checklists.map((checklist, index) => (
                    <tr key={checklist._id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        CHK-{String(index + 1).padStart(3, "0")}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.locationName}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.sublocationName}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.sublocationName}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        Activity
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.activityName}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.material ? "Material" : "Electrical"}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {checklist.assignToName}
                      </td>
                      <td className="px-4 py-4 border-r border-gray-200">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            checklist.status === "Closed"
                              ? "bg-green-100 text-green-800"
                              : checklist.status === "Submitted"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {checklist.status === "Closed"
                            ? "Completed"
                            : checklist.status === "Submitted"
                            ? "Pending"
                            : "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
                        {new Date(checklist.createdAt).toLocaleDateString(
                          "en-GB"
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">
                        {checklist.createdByName}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="11"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      No checklists found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistDashboard;
