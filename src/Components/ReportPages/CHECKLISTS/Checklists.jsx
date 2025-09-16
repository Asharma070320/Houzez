// import React, { useState, useMemo } from "react";
// import {
//   Search,
//   Plus,
//   Calendar,
//   MapPin,
//   User,
//   Filter,
//   FileText,
//   Building,
//   Activity,
//   Users,
//   ArrowLeft
// } from "lucide-react";
// import useClientChecklists from "../../../hooks/useClientChecklists";
// import {useNavigate} from 'react-router-dom'

// const ChecklistDashboard = () => {
//   const {
//     // Data from your existing context
//     checklists,
//     loading,
//     error,
//     totalCount,
//     searchTerm,
//     setSearchTerm,
//     selectedLocation,
//     setSelectedLocation,
//     selectedMilestone,
//     setSelectedMilestone,
//     currentPage,
//     setCurrentPage,
//     itemsPerPage,
//     setItemsPerPage,
//   } = useClientChecklists();
//   const navigate = useNavigate();

//   // Local filter states to match your design
//   const [selectedSubLocation, setSelectedSubLocation] = useState("");
//   const [selectedFloorLayout, setSelectedFloorLayout] = useState("");
//   const [selectedActivity, setSelectedActivity] = useState("");
//   const [selectedMaterial, setSelectedMaterial] = useState("");
//   const [selectedInspector, setSelectedInspector] = useState("");
//   const [selectedContractor, setSelectedContractor] = useState("");
//   const [fromDate, setFromDate] = useState("");

//   // Calculate status counts from actual data
//   const statusCounts = useMemo(() => {
//     const counts = {
//       assigned: checklists.length,
//       completed: checklists.filter(c => c.status?.toLowerCase() === "closed").length,
//       pending: checklists.filter(c => c.status?.toLowerCase() === "open").length,
//       overdue: checklists.filter(c => c.status?.toLowerCase() === "submitted").length
//     };
//     return counts;
//   }, [checklists]);

//   // Get unique filter options from actual data
//   const filterOptions = useMemo(() => {
//     return {
//       locations: [...new Set(checklists.map(item => item.locationName).filter(Boolean))],
//       subLocations: [...new Set(checklists.map(item => item.sublocationName).filter(Boolean))],
//       activities: [...new Set(checklists.map(item => item.activityName).filter(Boolean))],
//       inspectors: [...new Set(checklists.map(item => item.assignToName).filter(Boolean))],
//       contractors: [...new Set(checklists.map(item => item.createdByName).filter(Boolean))]
//     };
//   }, [checklists]);

//   const applyFilters = () => {
//     // You can implement filter application logic here
//     console.log("Applying filters...");
//   };

//   const assignChecklist = () => {
//     // Your assign checklist logic
//     console.log("Assign checklist...");
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading checklists...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-red-500">Error: {error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-sm mb-6">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <div className="flex items-center gap-3">
//                 <button
//                   onClick={() => navigate('/qms')}
//                   className="p-1 hover:bg-gray-100 rounded-md transition-colors"
//                 >
//                   <ArrowLeft className="w-5 h-5 text-gray-600" />
//                 </button>
//                 <h1 className="text-xl font-semibold ">
//               CHECKLIST DESIGN - ADMIN PAGE (COMPANY LEVEL)
//             </h1>
//               </div>

//           </div>

//           {/* Filters Section */}
//           <div className="p-6">
//             <div className="mb-4">
//               <h2 className="text-lg font-medium mb-4">Filters</h2>
//               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
//                 {/* Location */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
//                   <select
//                     value={selectedLocation}
//                     onChange={(e) => setSelectedLocation(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                     {filterOptions.locations.map((location) => (
//                       <option key={location} value={location}>{location}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Sub-Location */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Location</label>
//                   <select
//                     value={selectedSubLocation}
//                     onChange={(e) => setSelectedSubLocation(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                     {filterOptions.subLocations.map((subLocation) => (
//                       <option key={subLocation} value={subLocation}>{subLocation}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Floor Layout */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Floor Layout</label>
//                   <select
//                     value={selectedFloorLayout}
//                     onChange={(e) => setSelectedFloorLayout(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                   </select>
//                 </div>

//                 {/* Activity */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Activity</label>
//                   <select
//                     value={selectedActivity}
//                     onChange={(e) => setSelectedActivity(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                     {filterOptions.activities.map((activity) => (
//                       <option key={activity} value={activity}>{activity}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Material */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
//                   <select
//                     value={selectedMaterial}
//                     onChange={(e) => setSelectedMaterial(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                   </select>
//                 </div>

//                 {/* Inspector */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Inspector</label>
//                   <select
//                     value={selectedInspector}
//                     onChange={(e) => setSelectedInspector(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                     {filterOptions.inspectors.map((inspector) => (
//                       <option key={inspector} value={inspector}>{inspector}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Contractor */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Contractor</label>
//                   <select
//                     value={selectedContractor}
//                     onChange={(e) => setSelectedContractor(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="">Select</option>
//                     {filterOptions.contractors.map((contractor) => (
//                       <option key={contractor} value={contractor}>{contractor}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* From Date */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
//                   <select
//                     value={fromDate}
//                     onChange={(e) => setFromDate(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500"
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Completed">Completed</option>
//                     <option value="Overdue">Overdue</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-between items-center mt-6">
//                 <button
//                   onClick={applyFilters}
//                   className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-2 rounded-md font-medium transition-colors"
//                 >
//                   Apply Filters
//                 </button>
//                 <button
//                   onClick={assignChecklist}
//                   className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors flex items-center gap-2"
//                 >
//                   <Plus className="w-4 h-4" />
//                   Assign Checklist
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Status Cards */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
//           <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//             <div className="text-2xl font-bold text-gray-900">{statusCounts.assigned}</div>
//             <div className="text-sm text-gray-600 mt-1">Assigned</div>
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//             <div className="text-2xl font-bold text-gray-900">{statusCounts.completed}</div>
//             <div className="text-sm text-gray-600 mt-1">Completed</div>
//             {/* <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
//               <div className="bg-green-600 h-2 rounded-full" style={{width: '70%'}}></div>
//             </div> */}
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//             <div className="text-2xl font-bold text-gray-900">{statusCounts.pending}</div>
//             <div className="text-sm text-gray-600 mt-1">Pending</div>
//           </div>
//           <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//             <div className="text-2xl font-bold text-gray-900">{statusCounts.overdue}</div>
//             <div className="text-sm text-gray-600 mt-1">Overdue</div>
//           </div>
//         </div>

//         {/* Detailed Checklist View */}
//         <div className="bg-white rounded-lg shadow-sm">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h2 className="text-lg font-medium">Detailed Checklist View</h2>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Checklist ID
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Location
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Sub Location
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Floor Layout
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Type
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Item
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Activity
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Assigned To
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Status
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
//                     Assigned Date
//                   </th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Assigned By
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {checklists.length > 0 ? (
//                   checklists.map((checklist, index) => (
//                     <tr key={checklist._id} className="hover:bg-gray-50">
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         CHK-{String(index + 1).padStart(3, '0')}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.locationName}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.sublocationName}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.sublocationName}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         Activity
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.activityName}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.material ? 'Material' : 'Electrical'}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {checklist.assignToName}
//                       </td>
//                       <td className="px-4 py-4 border-r border-gray-200">
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           checklist.status === 'Closed'
//                             ? 'bg-green-100 text-green-800'
//                             : checklist.status === 'Submitted'
//                             ? 'bg-yellow-100 text-yellow-800'
//                             : 'bg-red-100 text-red-800'
//                         }`}>
//                           {checklist.status === 'Closed' ? 'Completed' :
//                            checklist.status === 'Submitted' ? 'Pending' : 'Pending'}
//                         </span>
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900 border-r border-gray-200">
//                         {new Date(checklist.createdAt).toLocaleDateString('en-GB')}
//                       </td>
//                       <td className="px-4 py-4 text-sm text-gray-900">
//                         {checklist.createdByName}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="11" className="px-4 py-8 text-center text-gray-500">
//                       No checklists found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChecklistDashboard;

import React, { useState, useMemo, useCallback } from "react";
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
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import useClientChecklists from "../../../hooks/useClientChecklists";
import { useNavigate } from "react-router-dom";
import Pagination from "../../../Components/Pagination";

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
    // ----
      inspectors,
    inspectorLoading,
    inspectorError,
    // -----
    contractors,
  contractorLoading,
  contractorError,
  // ----
  activities,
    activityLoading,
    activityError,
    // Material related
    materials,
    materialLoading,
    materialError,
    fetchAllMaterials,
    // Floor Activity related
    floorActivities,
    floorActivityLoading,
    floorActivityError,
    fetchAllFloorActivities
  } = useClientChecklists();

  const navigate = useNavigate();

  console.log(materials,"++++++");
  

  // Local filter states to match your original design
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [selectedSubLocation, setSelectedSubLocation] = useState("");
  const [selectedFloorLayout, setSelectedFloorLayout] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedInspector, setSelectedInspector] = useState("");
  const [selectedContractor, setSelectedContractor] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [showFilters, setShowFilters] = useState(true); // Show filters by default

  // Calculate status counts from actual data (keeping your original logic)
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

  // Get unique filter options from actual data (keeping your original logic)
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

  // Debounce function
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Update local search term and trigger debounced search
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  const applyFilters = () => {
    // Your original apply filters logic
    console.log("Applying filters...");
  };

  const assignChecklist = () => {
    // Your original assign checklist logic
    console.log("Assign checklist...");
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading checklists...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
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
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full sm:w-auto">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/qms")}
                  className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Checklist Design - Admin Page ({totalCount})
                </h1>
              </div>
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-md transition-colors"
                >
                  <Filter className="w-4 h-4" />
                </button>
                <button
                  onClick={assignChecklist}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search checklists..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>

            <div className="hidden sm:flex items-center gap-2">
              {/* <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-md transition-colors ${
                  showFilters
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
              </button> */}
              <button
                onClick={assignChecklist}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />Assign Checklist
              </button>
            </div>
          </div>
        </div>

        {/* Filters Section (keeping your original layout) */}
        {showFilters && (
          <div className="p-4 sm:p-6 border-b border-gray-200 bg-gray-50">
            <div className="mb-4">
              <h2 className="text-lg font-medium mb-4">Filters</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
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
                      <option key={location._id} value={location._id}>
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
                      <option key={subLocation._id} value={subLocation._id}>
                        {subLocation.name}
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
                     {/* {floorActivities.map((inspector) => (
                      <option key={inspector._id} value={inspector._id}>
                        {inspector?.name}
                      </option>
                    ))} */}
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
                    {activities.map((activity) => (
                      <option key={activity._id} value={activity._id}>
                        {activity?.activityName}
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
    {materials && materials.length > 0 ? (
      materials.map((material) => (
        <option key={material._id} value={material._id}>
          {material.name || material.materialName || `Material ${material._id}`}
        </option>
      ))
    ) : (
      <option value="" disabled>
        {materialLoading ? 'Loading materials...' : 'No materials available'}
      </option>
    )}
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
                    {inspectors.map((inspector) => (
                      <option key={inspector} value={inspector}>
                        {inspector?.firstName}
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
                    {contractors.map((contractor) => (
                      <option key={contractor} value={contractor}>
                        {contractor?.name}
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
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors flex items-center gap-2 lg:hidden"
                >
                  <Plus className="w-4 h-4" />
                  Assign Checklist
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status Cards */}
        <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
              <div className="text-2xl font-bold text-blue-900">
                {statusCounts.assigned}
              </div>
              <div className="text-sm text-blue-700 mt-1">Assigned</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center border border-green-200">
              <div className="text-2xl font-bold text-green-900">
                {statusCounts.completed}
              </div>
              <div className="text-sm text-green-700 mt-1">Completed</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 text-center border border-yellow-200">
              <div className="text-2xl font-bold text-yellow-900">
                {statusCounts.pending}
              </div>
              <div className="text-sm text-yellow-700 mt-1">Pending</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center border border-red-200">
              <div className="text-2xl font-bold text-red-900">
                {statusCounts.overdue}
              </div>
              <div className="text-sm text-red-700 mt-1">Overdue</div>
            </div>
          </div>
        </div>

        {/* Items per page */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-lg font-medium">Detailed Checklist View</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">per page</span>
            </div>
          </div>
        </div>

        {/* Desktop Table View - keeping your original table structure */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Checklist ID
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Sub Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Floor Layout
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Item
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Activity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Assigned To
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Assigned Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Assigned By
                  </th>
                  {/* <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th> */}
                </tr>
              </thead>
              <tbody>
                {checklists.length === 0 ? (
                  <tr>
                    <td colSpan="12" className="py-8 text-center text-gray-500">
                      No checklists found
                    </td>
                  </tr>
                ) : (
                  checklists.map((checklist, index) => (
                    <tr
                      key={checklist._id}
                      className="border-b border-gray-100 hover:bg-red-50"
                    >
                      <td className="py-4 px-4 text-gray-900 font-medium">
                        CHK-{String(index + 1).padStart(3, "0")}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.locationName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.sublocationName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.sublocationName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">Activity</td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.activityName}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.material ? "Material" : "Electrical"}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.assignToName}
                      </td>
                      <td className="py-4 px-4">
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
                      <td className="px-4 py-4 text-sm text-gray-900 ">
                        {new Date(checklist.createdAt).toLocaleDateString(
                          "en-GB"
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {checklist.createdByName}
                      </td>
                      {/* <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            className="text-blue-500 hover:text-blue-700"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="text-orange-500 hover:text-orange-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td> */}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden p-4 sm:p-6">
          <div className="space-y-4">
            {checklists.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No checklists found
              </div>
            ) : (
              checklists.map((checklist, index) => (
                <div
                  key={checklist._id}
                  className="bg-red-50 rounded-lg p-4 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        CHK-{String(index + 1).padStart(3, "0")}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Assigned:{" "}
                        {new Date(checklist.createdAt).toLocaleDateString(
                          "en-GB"
                        )}
                      </p>
                      <div className="mt-2">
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
                      </div>
                    </div>
                    {/* <div className="flex items-center gap-1">
                      <button className="text-blue-500 hover:text-blue-700 p-1">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-orange-500 hover:text-orange-700 p-1">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-500 hover:text-red-700 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div> */}
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span className="text-gray-900 font-medium">
                        {checklist.locationName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Sub Location:</span>
                      <span className="text-gray-900">
                        {checklist.sublocationName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Activity:</span>
                      <span
                        className="text-gray-900 truncate ml-2"
                        title={checklist.activityName}
                      >
                        {checklist.activityName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Assigned To:</span>
                      <span className="text-gray-900">
                        {checklist.assignToName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Assigned By:</span>
                      <span className="text-gray-900">
                        {checklist.createdByName}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              results
            </div>
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistDashboard;
