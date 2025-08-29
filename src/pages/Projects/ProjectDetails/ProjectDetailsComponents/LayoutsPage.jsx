// // import React, { useState, useEffect, useMemo } from "react";
// // import {
// //   Search,
// //   Plus,
// //   Edit,
// //   Trash2,
// //   Eye,
// //   EyeOff,
// //   ChevronLeft,
// //   ChevronRight,
// //   Building2,
// //   ChevronDown,
// //   MapPin,
// //   CheckSquare,
// // } from "lucide-react";
// // import { useProjectConfigContext } from "../../../../contexts/ProjectConfigContext";
// // import { authApi } from "../../../../api/axiosConfig";
// // import { toast } from "react-hot-toast";
// // import LayoutModal from "./LayoutModal";

// // const LayoutsPage = ({ projectId, property, selectedComponentId = null }) => {
// //   const { data: components, loading: componentsLoading } =
// //     useProjectConfigContext();

// //   // State
// //   const [selectedComponent, setSelectedComponent] =
// //     useState(selectedComponentId);
// //   console.log({ selectedComponentId });
// //   const [floors, setFloors] = useState([]);
// //   const [layouts, setLayouts] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState(null);

// //   // UI State
// //   const [activeTab, setActiveTab] = useState("Active");
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [editingFloor, setEditingFloor] = useState(null);
// //   const [isPopupOpen, setIsPopupOpen] = useState(false);
// //   const [popupData, setPopupData] = useState(null);
// //   const [popupType, setPopupType] = useState(""); // "layouts" or "checklist"

// //   // Pagination
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [itemsPerPage, setItemsPerPage] = useState(10);

// //   // Modal data
// //   const [modalData, setModalData] = useState({
// //     floorName: "",
// //     level: "",
// //     layout: [],
// //   });

// //   // Get available components (active ones)
// //   const availableComponents = useMemo(() => {
// //     return (components || []).filter((comp) => comp.isActive);
// //   }, [components]);
// //   console.log({ components });

// //   console.log({ availableComponents });

// //   // Fetch floors for selected component
// //   const fetchFloors = async (componentId) => {
// //     if (!componentId) return;

// //     setLoading(true);
// //     setError(null);
// //     try {
// //       console.log({ componentId });

// //       const res = await authApi.get(
// //         `client/projectConfig/floor/list/${componentId}`
// //       );
// //       if (res?.success) {
// //         const floorsData = res.data || [];
// //         console.log({ floorsData });
// //         const normalizedFloors = floorsData.map((floor) => ({
// //           ...floor,
// //           id: floor._id || floor.id,
// //           isActive: floor.status === "active",
// //           layoutCount: Array.isArray(floor.layout) ? floor.layout.length : 0,
// //           checklistCount: floor.checklist ? floor.checklist.length : 0,
// //         }));
// //         setFloors(normalizedFloors);
// //       } else {
// //         setError("Failed to fetch floors");
// //       }
// //     } catch (err) {
// //       setError("Error fetching floors");
// //       console.error("Error fetching floors:", err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Fetch all layouts for selection
// //   const fetchLayouts = async () => {
// //     try {
// //       const res = await authApi.get(
// //         `client/projectConfig/floor-layout-component`
// //       ); // Adjust endpoint as needed
// //       if (res?.success) {
// //         setLayouts(res.data || []);
// //       }
// //     } catch (err) {
// //       console.error("Error fetching layouts:", err);
// //     }
// //   };

// //   // Add this function to your LayoutsPage component
// //   const fetchLayoutDetails = async (layoutIds) => {
// //     if (!layoutIds || layoutIds.length === 0) return [];

// //     try {
// //       // Fetch all layouts first (you might already have this in your layouts state)
// //       const allLayouts = layouts; // Your existing layouts state

// //       // Filter layouts that match the IDs from the floor
// //       const floorLayouts = allLayouts.filter((layout) =>
// //         layoutIds.includes(layout._id || layout.id)
// //       );

// //       return floorLayouts;
// //     } catch (err) {
// //       console.error("Error fetching layout details:", err);
// //       return [];
// //     }
// //   };
// //   // Effects
// //   useEffect(() => {
// //     fetchLayouts();
// //   }, []);
// //   useEffect(() => {
// //     if (selectedComponentId && availableComponents.length > 0) {
// //       const component = availableComponents.find(
// //         (c) => c.id === selectedComponentId
// //       );
// //       if (component) {
// //         setSelectedComponent(selectedComponentId);
// //         fetchFloors(selectedComponentId);
// //       }
// //     }
// //   }, [selectedComponentId, availableComponents]);

// //   useEffect(() => {
// //     if (selectedComponent) {
// //       fetchFloors(selectedComponent);
// //     }
// //   }, [selectedComponent]);

// //   // Handle component selection
// //   const handleComponentChange = (componentId) => {
// //     setSelectedComponent(componentId);
// //     setCurrentPage(1);
// //   };

// //   // Filter floors
// //   const filteredFloors = useMemo(() => {
// //     return floors.filter((floor) => {
// //       const matchesTab =
// //         activeTab === "Active" ? floor.isActive : !floor.isActive;
// //       const matchesSearch = floor.floorName
// //         .toLowerCase()
// //         .includes(searchTerm.toLowerCase());
// //       return matchesTab && matchesSearch;
// //     });
// //   }, [floors, activeTab, searchTerm]);
// //   console.log({ filteredFloors });

// //   // Pagination
// //   const totalCount = filteredFloors.length;
// //   const totalPages = Math.ceil(totalCount / itemsPerPage);
// //   const startIndex = (currentPage - 1) * itemsPerPage;
// //   const paginatedFloors = filteredFloors.slice(
// //     startIndex,
// //     startIndex + itemsPerPage
// //   );

// //   const activeCount = floors.filter((floor) => floor.isActive).length;
// //   const inactiveCount = floors.length - activeCount;

// //   console.log({ paginatedFloors });

// //   // Modal operations
// //   const openEditModal = (floor) => {
// //     setEditingFloor(floor);
// //     setModalData({
// //       floorName: floor.floorName,
// //       level: floor.level || "",
// //       layout: Array.isArray(floor.layout) ? floor.layout : [],
// //     });
// //     setIsModalOpen(true);
// //   };

// //   const closeModal = () => {
// //     setIsModalOpen(false);
// //     setEditingFloor(null);
// //     setModalData({
// //       floorName: "",
// //       level: "",
// //       layout: [],
// //     });
// //   };

// //   // Handle save
// //   const handleSave = async () => {
// //     if (!modalData.floorName.trim()) {
// //       toast.error("Floor name is required");
// //       return;
// //     }

// //     try {
// //       setLoading(true);
// //       const updateData = {
// //         floorName: modalData.floorName.trim(),
// //         level: modalData.level,
// //         layout: modalData.layout,
// //       };

// //       const res = await authApi.put(
// //         `client/projectConfig/update/floor/${editingFloor.id}`,
// //         updateData
// //       );

// //       if (res?.success) {
// //         toast.success("Floor updated successfully");
// //         closeModal();
// //         fetchFloors(selectedComponent);
// //       } else {
// //         toast.error("Failed to update floor");
// //       }
// //     } catch (err) {
// //       console.error("Error updating floor:", err);
// //       toast.error("Failed to update floor");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Handle delete
// //   const handleDelete = async (floorId) => {
// //     const floor = floors.find((f) => f.id === floorId);
// //     if (!floor) return;

// //     if (
// //       window.confirm(`Are you sure you want to delete "${floor.floorName}"?`)
// //     ) {
// //       try {
// //         setLoading(true);
// //         const res = await authApi.delete(
// //           `client/projectConfig/floor/delete/${floorId}`
// //         );

// //         if (res?.success) {
// //           toast.success("Floor deleted successfully");
// //           fetchFloors(selectedComponent);
// //         } else {
// //           toast.error("Failed to delete floor");
// //         }
// //       } catch (err) {
// //         console.error("Error deleting floor:", err);
// //         toast.error("Failed to delete floor");
// //       } finally {
// //         setLoading(false);
// //       }
// //     }
// //   };

// //   // Toggle active status
// //   const toggleActive = async (floorId) => {
// //     const floor = floors.find((f) => f.id === floorId);
// //     if (!floor) return;

// //     try {
// //       setLoading(true);
// //       const newStatus = !floor.isActive;
// //       const updateData = {
// //         floorName: floor.floorName,
// //         level: floor.level,
// //         layout: floor.layout,
// //         status: newStatus ? "active" : "inactive",
// //       };

// //       const res = await authApi.put(
// //         `client/projectConfig/update/floor/${floorId}`,
// //         updateData
// //       );

// //       if (res?.success) {
// //         toast.success(
// //           `Floor ${newStatus ? "activated" : "deactivated"} successfully`
// //         );
// //         fetchFloors(selectedComponent);
// //       } else {
// //         toast.error("Failed to update floor status");
// //       }
// //     } catch (err) {
// //       console.error("Error toggling floor status:", err);
// //       toast.error("Failed to update floor status");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Show popup
// //   // const showPopup = (floor, type) => {
// //   //   setPopupData(floor);
// //   //   setPopupType(type);
// //   //   setIsPopupOpen(true);
// //   // };
// //   // Update your showPopup function
// //   const showPopup = async (floor, type) => {
// //     setPopupData(floor);
// //     setPopupType(type);

// //     if (type === "layouts") {
// //       // Fetch the actual layout details
// //       const layoutDetails = await fetchLayoutDetails(floor.layout);
// //       setPopupData({ ...floor, layoutDetails });
// //     }

// //     setIsPopupOpen(true);
// //   };

// //   // Layout selection handlers
// //   const toggleLayoutSelection = (layoutId) => {
// //     setModalData((prev) => ({
// //       ...prev,
// //       layout: prev.layout.includes(layoutId)
// //         ? prev.layout.filter((id) => id !== layoutId)
// //         : [...prev.layout, layoutId],
// //     }));
// //   };

// //   // Pagination helpers
// //   const getPageNumbers = () => {
// //     const pages = [];
// //     const maxVisible = 5;
// //     let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
// //     let endPage = Math.min(totalPages, startPage + maxVisible - 1);

// //     if (endPage - startPage < maxVisible - 1) {
// //       startPage = Math.max(1, endPage - maxVisible + 1);
// //     }

// //     for (let i = startPage; i <= endPage; i++) {
// //       pages.push(i);
// //     }
// //     return pages;
// //   };

// //   if (componentsLoading) {
// //     return (
// //       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
// //           <p className="mt-4 text-gray-600">Loading components...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
// //       <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
// //         {/* Header */}
// //         <div className="p-4 sm:p-6 border-b border-gray-200">
// //           <div className="flex flex-col gap-4">
// //             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ">
// //               <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
// //                 Sublocation Layouts
// //                 {selectedComponent &&
// //                   floors.length > 0 &&
// //                   ` (${floors.length})`}
// //               </h1>
// //             </div>

// //             {/* Component Selector - Only show if no selectedComponentId passed */}
// //             <div className="flex gap-12">
// //               {!selectedComponentId && (
// //                 <div className="w-full sm:w-1/2 md:w-1/3 ">
// //                   <label className="block text-sm font-medium text-gray-700 mb-2">
// //                     Select Component
// //                   </label>
// //                   <div className="relative">
// //                     <select
// //                       value={selectedComponent || ""}
// //                       onChange={(e) => handleComponentChange(e.target.value)}
// //                       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
// //                     >
// //                       <option value="">Select a component...</option>
// //                       {availableComponents.map((component) => (
// //                         <option key={component.id} value={component.id}>
// //                           {component.towerName} ({component.floors}{" "}
// //                           sublocations)
// //                         </option>
// //                       ))}
// //                     </select>
// //                     <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Search Bar - Only show when component is selected */}
// //               {selectedComponent && (
// //                 <div className="relative w-full sm:w-1/2 md:w-1/3 mt-7">
// //                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
// //                   <input
// //                     type="text"
// //                     placeholder="Search floors..."
// //                     className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
// //                     value={searchTerm}
// //                     onChange={(e) => setSearchTerm(e.target.value)}
// //                   />
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Show content only when component is selected */}
// //         {selectedComponent ? (
// //           <>
// //             {/* Filters and Tabs */}
// //             <div className="px-4 sm:px-6 pt-4 pb-2">
// //               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //                 {/* Tab Buttons */}
// //                 <div className="flex">
// //                   <button
// //                     onClick={() => setActiveTab("Active")}
// //                     className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
// //                       activeTab === "Active"
// //                         ? "bg-red-500 text-white border-red-500"
// //                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
// //                     }`}
// //                   >
// //                     Active ({activeCount})
// //                   </button>
// //                   <button
// //                     onClick={() => setActiveTab("Inactive")}
// //                     className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
// //                       activeTab === "Inactive"
// //                         ? "bg-red-500 text-white border-red-500"
// //                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
// //                     }`}
// //                   >
// //                     Inactive ({inactiveCount})
// //                   </button>
// //                 </div>

// //                 {/* Items per page selector */}
// //                 <div className="flex items-center gap-2">
// //                   <span className="text-sm text-gray-600">Show:</span>
// //                   <select
// //                     value={itemsPerPage}
// //                     onChange={(e) => setItemsPerPage(Number(e.target.value))}
// //                     className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
// //                   >
// //                     <option value={5}>5</option>
// //                     <option value={10}>10</option>
// //                     <option value={25}>25</option>
// //                     <option value={50}>50</option>
// //                   </select>
// //                   <span className="text-sm text-gray-600">per page</span>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Loading State */}
// //             {loading && floors.length === 0 ? (
// //               <div className="p-6 text-center">
// //                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto"></div>
// //                 <p className="mt-2 text-gray-600">Loading floors...</p>
// //               </div>
// //             ) : (
// //               <>
// //                 {/* Desktop Table View */}
// //                 <div className="hidden lg:block p-6">
// //                   <div className="overflow-x-auto">
// //                     <table className="w-full">
// //                       <thead>
// //                         <tr className="border-b border-gray-200">
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Floor
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Given Name
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Level
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Assigned Layout Components
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Assigned Checklist
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Status
// //                           </th>
// //                           <th className="text-left py-3 px-4 font-medium text-gray-900">
// //                             Action
// //                           </th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {paginatedFloors.length === 0 ? (
// //                           <tr>
// //                             <td
// //                               colSpan="7"
// //                               className="py-8 text-center text-gray-500"
// //                             >
// //                               No floors found
// //                             </td>
// //                           </tr>
// //                         ) : (
// //                           paginatedFloors.map((floor) => (
// //                             <tr
// //                               key={floor.id}
// //                               className="border-b border-gray-100 hover:bg-gray-50"
// //                             >
// //                               <td className="py-4 px-4 text-gray-900">
// //                                 {floor.structure}
// //                               </td>
// //                               <td className="py-4 px-4 text-gray-900">
// //                                 {floor.floorName}
// //                               </td>
// //                               <td className="py-4 px-4 text-gray-600">
// //                                 {floor.level || "User to define"}
// //                               </td>
// //                               <td className="py-4 px-4">
// //                                 <button
// //                                   onClick={() => showPopup(floor, "layouts")}
// //                                   className="text-blue-600 hover:text-blue-800 underline"
// //                                 >
// //                                   {floor.layoutCount}
// //                                 </button>
// //                               </td>
// //                               <td className="py-4 px-4">
// //                                 <button
// //                                   onClick={() => showPopup(floor, "checklist")}
// //                                   className="text-blue-600 hover:text-blue-800 underline"
// //                                 >
// //                                   {floor.checklistCount}
// //                                 </button>
// //                               </td>
// //                               <td className="py-4 px-4">
// //                                 <span
// //                                   className={`px-2 py-1 rounded-full text-xs font-medium ${
// //                                     floor.isActive
// //                                       ? "bg-green-100 text-green-800"
// //                                       : "bg-red-100 text-red-800"
// //                                   }`}
// //                                 >
// //                                   {floor.isActive ? "Active" : "Inactive"}
// //                                 </span>
// //                               </td>
// //                               <td className="py-4 px-4">
// //                                 <div className="flex items-center gap-2">
// //                                   <button
// //                                     onClick={() => openEditModal(floor)}
// //                                     className="text-orange-500 hover:text-orange-700"
// //                                     title="Edit"
// //                                   >
// //                                     <Edit className="w-4 h-4" />
// //                                   </button>
// //                                   <button
// //                                     onClick={() => handleDelete(floor.id)}
// //                                     className="text-red-500 hover:text-red-700"
// //                                     title="Delete"
// //                                   >
// //                                     <Trash2 className="w-4 h-4" />
// //                                   </button>
// //                                   <button
// //                                     type="button"
// //                                     onClick={() => toggleActive(floor.id)}
// //                                     className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
// //                                       floor.isActive
// //                                         ? "bg-green-500"
// //                                         : "bg-gray-300"
// //                                     }`}
// //                                   >
// //                                     <span
// //                                       className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
// //                                         floor.isActive
// //                                           ? "translate-x-5"
// //                                           : "translate-x-1"
// //                                       }`}
// //                                     />
// //                                   </button>
// //                                 </div>
// //                               </td>
// //                             </tr>
// //                           ))
// //                         )}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 </div>

// //                 {/* Mobile/Tablet Card View */}
// //                 <div className="lg:hidden p-4 sm:p-6">
// //                   <div className="space-y-4">
// //                     {paginatedFloors.length === 0 ? (
// //                       <div className="text-center py-8 text-gray-500">
// //                         No floors found
// //                       </div>
// //                     ) : (
// //                       paginatedFloors.map((floor) => (
// //                         <div
// //                           key={floor.id}
// //                           className="bg-gray-50 rounded-lg p-4 border border-gray-200"
// //                         >
// //                           <div className="flex items-start justify-between mb-3">
// //                             <div className="flex items-center gap-3">
// //                               <MapPin className="w-12 h-12 text-red-500" />
// //                               <div>
// //                                 <h3 className="font-medium text-gray-900 text-sm sm:text-base">
// //                                   {floor.floorName}
// //                                 </h3>
// //                                 <p className="text-xs text-gray-500 mt-1">
// //                                   {floor.structure}
// //                                 </p>
// //                                 <p className="text-xs text-gray-500">
// //                                   Level: {floor.level || "User to define"}
// //                                 </p>
// //                                 <span
// //                                   className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
// //                                     floor.isActive
// //                                       ? "bg-green-100 text-green-800"
// //                                       : "bg-red-100 text-red-800"
// //                                   }`}
// //                                 >
// //                                   {floor.isActive ? "Active" : "Inactive"}
// //                                 </span>
// //                               </div>
// //                             </div>

// //                             <div className="flex items-center gap-1">
// //                               <button
// //                                 onClick={() => openEditModal(floor)}
// //                                 className="text-orange-500 hover:text-orange-700 p-1"
// //                               >
// //                                 <Edit className="w-4 h-4" />
// //                               </button>
// //                               <button
// //                                 onClick={() => handleDelete(floor.id)}
// //                                 className="text-red-500 hover:text-red-700 p-1"
// //                               >
// //                                 <Trash2 className="w-4 h-4" />
// //                               </button>
// //                             </div>
// //                           </div>

// //                           <div className="grid grid-cols-2 gap-2">
// //                             <div
// //                               className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
// //                               onClick={() => showPopup(floor, "layouts")}
// //                             >
// //                               <div className="text-lg font-semibold text-blue-600">
// //                                 {floor.layoutCount}
// //                               </div>
// //                               <div className="text-xs text-gray-500">
// //                                 Layout Components
// //                               </div>
// //                             </div>
// //                             <div
// //                               className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
// //                               onClick={() => showPopup(floor, "checklist")}
// //                             >
// //                               <div className="text-lg font-semibold text-blue-600">
// //                                 {floor.checklistCount}
// //                               </div>
// //                               <div className="text-xs text-gray-500">
// //                                 Checklist
// //                               </div>
// //                             </div>
// //                           </div>
// //                         </div>
// //                       ))
// //                     )}
// //                   </div>
// //                 </div>

// //                 {/* Pagination */}
// //                 {totalPages > 1 && (
// //                   <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
// //                     <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
// //                       <div className="text-sm text-gray-600">
// //                         Showing{" "}
// //                         {Math.min(
// //                           (currentPage - 1) * itemsPerPage + 1,
// //                           totalCount
// //                         )}{" "}
// //                         to {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
// //                         {totalCount} entries
// //                       </div>

// //                       <div className="flex items-center gap-2">
// //                         <button
// //                           onClick={() => setCurrentPage(currentPage - 1)}
// //                           disabled={currentPage === 1}
// //                           className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
// //                         >
// //                           <ChevronLeft className="w-4 h-4" />
// //                         </button>

// //                         {getPageNumbers().map((page) => (
// //                           <button
// //                             key={page}
// //                             onClick={() => setCurrentPage(page)}
// //                             className={`px-3 py-2 text-sm font-medium rounded-md ${
// //                               currentPage === page
// //                                 ? "bg-red-500 text-white"
// //                                 : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
// //                             }`}
// //                           >
// //                             {page}
// //                           </button>
// //                         ))}

// //                         <button
// //                           onClick={() => setCurrentPage(currentPage + 1)}
// //                           disabled={currentPage === totalPages}
// //                           className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
// //                         >
// //                           <ChevronRight className="w-4 h-4" />
// //                         </button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 )}
// //               </>
// //             )}

// //             {/* No Component Selected State */}
// //             {!selectedComponent && !selectedComponentId && (
// //               <div className="p-12 text-center">
// //                 <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
// //                 <h3 className="text-lg font-medium text-gray-900 mb-2">
// //                   Select a Component
// //                 </h3>
// //                 <p className="text-gray-500">
// //                   Choose a component from the dropdown to view its floors
// //                 </p>
// //               </div>
// //             )}

// //             {/* No Floors State */}
// //             {selectedComponent && floors.length === 0 && !loading && (
// //               <div className="p-12 text-center">
// //                 <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
// //                 <h3 className="text-lg font-medium text-gray-900 mb-2">
// //                   No Floors Found
// //                 </h3>
// //                 <p className="text-gray-500">
// //                   This component doesn't have any floors yet
// //                 </p>
// //               </div>
// //             )}
// //           </>
// //         ) : (
// //           <div className="p-12 text-center">
// //             <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
// //             <h3 className="text-lg font-medium text-gray-900 mb-2">
// //               Select a Component
// //             </h3>
// //             <p className="text-gray-500">
// //               Choose a component from the dropdown to view its floors
// //             </p>
// //           </div>
// //         )}

// //         {/* Edit Floor Modal */}
// //         {isModalOpen && (
// //           <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
// //             <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
// //               <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
// //                 <h2 className="text-lg sm:text-xl font-medium text-red-400">
// //                   Edit Floor - {editingFloor?.floorName}
// //                 </h2>
// //                 <button
// //                   onClick={closeModal}
// //                   className="text-gray-400 hover:text-gray-600 text-xl leading-none"
// //                 >
// //                   ✕
// //                 </button>
// //               </div>

// //               <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
// //                 <div className="space-y-6">
// //                   {/* Floor Name Input */}
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-2">
// //                       Given Name (Floor-1)
// //                     </label>
// //                     <input
// //                       type="text"
// //                       value={modalData.floorName}
// //                       onChange={(e) =>
// //                         setModalData((prev) => ({
// //                           ...prev,
// //                           floorName: e.target.value,
// //                         }))
// //                       }
// //                       className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
// //                       placeholder="Enter floor name"
// //                     />
// //                   </div>

// //                   {/* Level Input */}
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-2">
// //                       Level
// //                     </label>
// //                     <input
// //                       type="text"
// //                       value={modalData.level}
// //                       onChange={(e) =>
// //                         setModalData((prev) => ({
// //                           ...prev,
// //                           level: e.target.value,
// //                         }))
// //                       }
// //                       className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
// //                       placeholder="User to define"
// //                     />
// //                   </div>

// //                   {/* Assign Layout Components */}
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-4">
// //                       Assign Layout Components
// //                     </label>

// //                     {/* Category Tabs */}
// //                     {/* <div className="flex mb-4 border-b">
// //                       <button className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-t-md">
// //                         Residential
// //                       </button>
// //                       <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
// //                         Commercial
// //                       </button>
// //                       <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
// //                         Industrial
// //                       </button>
// //                       <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
// //                         Other
// //                       </button>
// //                     </div> */}

// //                     {/* Layout Components Grid */}
// //                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-4 bg-gray-50">
// //                       {layouts.map((layout) => (
// //                         <label
// //                           key={layout.id || layout._id}
// //                           className="flex items-center space-x-3 p-2 rounded border bg-white hover:bg-gray-50 cursor-pointer"
// //                         >
// //                           <input
// //                             type="checkbox"
// //                             checked={modalData.layout.includes(
// //                               layout.id || layout._id
// //                             )}
// //                             onChange={() =>
// //                               toggleLayoutSelection(layout.id || layout._id)
// //                             }
// //                             className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500"
// //                           />
// //                           <span className="text-sm text-gray-700">
// //                             {layout.name || `Layout component-${layout.id}`}
// //                           </span>
// //                         </label>
// //                       ))}
// //                     </div>

// //                     {layouts.length === 0 && (
// //                       <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-md border border-gray-200">
// //                         No layout components available
// //                       </div>
// //                     )}

// //                     <div className="text-xs text-gray-500 mt-2">
// //                       Entire list as in master admin shall be displayed for
// //                       selection
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
// //                 <button
// //                   onClick={handleSave}
// //                   disabled={loading || !modalData.floorName.trim()}
// //                   className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
// //                 >
// //                   {loading ? "Saving..." : "SAVE"}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* Popup Modal for Layouts/Checklist */}
// //         {isPopupOpen && popupType === "layouts" && (
// //           <LayoutModal
// //             isOpen={isPopupOpen}
// //             onClose={() => setIsPopupOpen(false)}
// //             floor={popupData}
// //             layouts={popupData?.layoutDetails || []}
// //           />
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default LayoutsPage;

// import React, { useState, useEffect, useMemo } from "react";
// import {
//   Search,
//   Plus,
//   Edit,
//   Trash2,
//   Eye,
//   EyeOff,
//   ChevronLeft,
//   ChevronRight,
//   Building2,
//   ChevronDown,
//   MapPin,
//   CheckSquare,
// } from "lucide-react";
// import { useProjectConfigContext } from "../../../../contexts/ProjectConfigContext";
// import { authApi } from "../../../../api/axiosConfig";
// import { toast } from "react-hot-toast";
// import LayoutModal from "./LayoutModal";

// const LayoutsPage = ({ projectId, property, selectedComponentId = null }) => {
//   const { data: components, loading: componentsLoading } =
//     useProjectConfigContext();
//   console.log({ components }, "datais");
//   // State
//   const [selectedComponent, setSelectedComponent] =
//     useState(selectedComponentId);
//   console.log({ selectedComponentId });
//   const [floors, setFloors] = useState([]);
//   const [layouts, setLayouts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // UI State
//   const [activeTab, setActiveTab] = useState("Active");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingFloor, setEditingFloor] = useState(null);
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const [popupData, setPopupData] = useState(null);
//   const [popupType, setPopupType] = useState(""); // "layouts" or "checklist"

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   // Modal data
//   const [modalData, setModalData] = useState({
//     floorName: "",
//     level: "",
//     layout: [],
//   });

//   // Get available components (active ones)
//   const availableComponents = useMemo(() => {
//     return (components || []).filter((comp) => comp.isActive);
//   }, [components]);
//   console.log({ components });

//   console.log({ availableComponents });

//   // Fetch floors for selected component
//   const fetchFloors = async (componentId) => {
//     if (!componentId) return;

//     setLoading(true);
//     setError(null);
//     try {
//       console.log({ componentId });

//       const res = await authApi.get(
//         `client/projectConfig/floor/list/${componentId}`
//       );
//       if (res?.success) {
//         const floorsData = res.data || [];
//         console.log({ floorsData });
//         const normalizedFloors = floorsData.map((floor) => ({
//           ...floor,
//           id: floor._id || floor.id,
//           isActive: floor.status === "active",
//           layoutCount: Array.isArray(floor.layout) ? floor.layout.length : 0,
//           checklistCount: floor.checklist ? floor.checklist.length : 0,
//         }));
//         setFloors(normalizedFloors);
//       } else {
//         setError("Failed to fetch floors");
//       }
//     } catch (err) {
//       setError("Error fetching floors");
//       console.error("Error fetching floors:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch all layouts for selection
//   const fetchLayouts = async () => {
//     try {
//       const res = await authApi.get(
//         `client/projectConfig/floor-layout-component`
//       ); // Adjust endpoint as needed
//       if (res?.success) {
//         setLayouts(res.data || []);
//       }
//     } catch (err) {
//       console.error("Error fetching layouts:", err);
//     }
//   };

//   // Add this function to your LayoutsPage component
//   const fetchLayoutDetails = async (layoutIds) => {
//     if (!layoutIds || layoutIds.length === 0) return [];

//     try {
//       // Fetch all layouts first (you might already have this in your layouts state)
//       const allLayouts = layouts; // Your existing layouts state

//       // Filter layouts that match the IDs from the floor
//       const floorLayouts = allLayouts.filter((layout) =>
//         layoutIds.includes(layout._id || layout.id)
//       );

//       return floorLayouts;
//     } catch (err) {
//       console.error("Error fetching layout details:", err);
//       return [];
//     }
//   };
//   // Effects
//   useEffect(() => {
//     fetchLayouts();
//   }, []);
//   useEffect(() => {
//     if (selectedComponentId && availableComponents.length > 0) {
//       const component = availableComponents.find(
//         (c) => c.id === selectedComponentId
//       );
//       if (component) {
//         setSelectedComponent(selectedComponentId);
//         fetchFloors(selectedComponentId);
//       }
//     }
//   }, [selectedComponentId, availableComponents]);

//   useEffect(() => {
//     if (selectedComponent) {
//       fetchFloors(selectedComponent);
//     }
//   }, [selectedComponent]);

//   // Handle component selection
//   const handleComponentChange = (componentId) => {
//     setSelectedComponent(componentId);
//     setCurrentPage(1);
//   };

//   // Filter floors
//   const filteredFloors = useMemo(() => {
//     return floors.filter((floor) => {
//       const matchesTab =
//         activeTab === "Active" ? floor.isActive : !floor.isActive;
//       const matchesSearch = floor.floorName
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase());
//       return matchesTab && matchesSearch;
//     });
//   }, [floors, activeTab, searchTerm]);
//   console.log({ filteredFloors });

//   // Pagination
//   const totalCount = filteredFloors.length;
//   const totalPages = Math.ceil(totalCount / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedFloors = filteredFloors.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const activeCount = floors.filter((floor) => floor.isActive).length;
//   const inactiveCount = floors.length - activeCount;

//   console.log({ paginatedFloors });

//   // Modal operations
//   const openEditModal = (floor) => {
//     setEditingFloor(floor);
//     setModalData({
//       floorName: floor.floorName,
//       level: floor.level || "",
//       layout: Array.isArray(floor.layout) ? floor.layout : [],
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingFloor(null);
//     setModalData({
//       floorName: "",
//       level: "",
//       layout: [],
//     });
//   };

//   // Handle save
//   const handleSave = async () => {
//     if (!modalData.floorName.trim()) {
//       toast.error("Floor name is required");
//       return;
//     }

//     try {
//       setLoading(true);
//       const updateData = {
//         floorName: modalData.floorName.trim(),
//         level: modalData.level,
//         layout: modalData.layout,
//       };

//       const res = await authApi.put(
//         `client/projectConfig/update/floor/${editingFloor.id}`,
//         updateData
//       );

//       if (res?.success) {
//         toast.success("Floor updated successfully");
//         closeModal();
//         fetchFloors(selectedComponent);
//       } else {
//         toast.error("Failed to update floor");
//       }
//     } catch (err) {
//       console.error("Error updating floor:", err);
//       toast.error("Failed to update floor");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle delete
//   const handleDelete = async (floorId) => {
//     const floor = floors.find((f) => f.id === floorId);
//     if (!floor) return;

//     if (
//       window.confirm(`Are you sure you want to delete "${floor.floorName}"?`)
//     ) {
//       try {
//         setLoading(true);
//         const res = await authApi.delete(
//           `client/projectConfig/floor/delete/${floorId}`
//         );

//         if (res?.success) {
//           toast.success("Floor deleted successfully");
//           fetchFloors(selectedComponent);
//         } else {
//           toast.error("Failed to delete floor");
//         }
//       } catch (err) {
//         console.error("Error deleting floor:", err);
//         toast.error("Failed to delete floor");
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   // Toggle active status
//   const toggleActive = async (floorId) => {
//     const floor = floors.find((f) => f.id === floorId);
//     if (!floor) return;

//     try {
//       setLoading(true);
//       const newStatus = !floor.isActive;
//       const updateData = {
//         floorName: floor.floorName,
//         level: floor.level,
//         layout: floor.layout,
//         status: newStatus ? "active" : "inactive",
//       };

//       const res = await authApi.put(
//         `client/projectConfig/update/floor/${floorId}`,
//         updateData
//       );

//       if (res?.success) {
//         toast.success(
//           `Floor ${newStatus ? "activated" : "deactivated"} successfully`
//         );
//         fetchFloors(selectedComponent);
//       } else {
//         toast.error("Failed to update floor status");
//       }
//     } catch (err) {
//       console.error("Error toggling floor status:", err);
//       toast.error("Failed to update floor status");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Show popup
//   // const showPopup = (floor, type) => {
//   //   setPopupData(floor);
//   //   setPopupType(type);
//   //   setIsPopupOpen(true);
//   // };
//   // Update your showPopup function
//   const showPopup = async (floor, type) => {
//     setPopupData(floor);
//     setPopupType(type);

//     if (type === "layouts") {
//       // Fetch the actual layout details
//       const layoutDetails = await fetchLayoutDetails(floor.layout);
//       setPopupData({ ...floor, layoutDetails });
//     }

//     setIsPopupOpen(true);
//   };

//   // Layout selection handlers
//   const toggleLayoutSelection = (layoutId) => {
//     setModalData((prev) => ({
//       ...prev,
//       layout: prev.layout.includes(layoutId)
//         ? prev.layout.filter((id) => id !== layoutId)
//         : [...prev.layout, layoutId],
//     }));
//   };

//   // Pagination helpers
//   const getPageNumbers = () => {
//     const pages = [];
//     const maxVisible = 5;
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
//     let endPage = Math.min(totalPages, startPage + maxVisible - 1);

//     if (endPage - startPage < maxVisible - 1) {
//       startPage = Math.max(1, endPage - maxVisible + 1);
//     }

//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
//     return pages;
//   };

//   if (componentsLoading) {
//     return (
//       <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading components...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
//       <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="p-4 sm:p-6 border-b border-gray-200">
//           <div className="flex flex-col gap-4">
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ">
//               <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
//                 Sublocation Layouts
//                 {selectedComponent &&
//                   floors.length > 0 &&
//                   ` (${floors.length})`}
//               </h1>
//             </div>

//             {/* Component Selector - Only show if no selectedComponentId passed */}
//             <div className="flex gap-12">
//               {!selectedComponentId && (
//                 <div className="w-full sm:w-1/2 md:w-1/3 ">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Select Component
//                   </label>
//                   <div className="relative">
//                     <select
//                       value={selectedComponent || ""}
//                       onChange={(e) => handleComponentChange(e.target.value)}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
//                     >
//                       <option value="">Select a component...</option>
//                       {availableComponents?.map((component) => (
//                         <option key={component.id} value={component.id}>
//                           {component.towerName} ({component.floors}{" "}
//                           sublocations)
//                         </option>
//                       ))}
//                     </select>
//                     <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
//                   </div>
//                 </div>
//               )}

//               {/* Search Bar - Only show when component is selected */}
//               {selectedComponent && (
//                 <div className="relative w-full sm:w-1/2 md:w-1/3 mt-7">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                   <input
//                     type="text"
//                     placeholder="Search floors..."
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Show content only when component is selected */}
//         {selectedComponent ? (
//           <>
//             {/* Filters and Tabs */}
//             <div className="px-4 sm:px-6 pt-4 pb-2">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 {/* Tab Buttons */}
//                 <div className="flex">
//                   <button
//                     onClick={() => setActiveTab("Active")}
//                     className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
//                       activeTab === "Active"
//                         ? "bg-red-500 text-white border-red-500"
//                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
//                     }`}
//                   >
//                     Active ({activeCount})
//                   </button>
//                   <button
//                     onClick={() => setActiveTab("Inactive")}
//                     className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
//                       activeTab === "Inactive"
//                         ? "bg-red-500 text-white border-red-500"
//                         : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
//                     }`}
//                   >
//                     Inactive ({inactiveCount})
//                   </button>
//                 </div>

//                 {/* Items per page selector */}
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-gray-600">Show:</span>
//                   <select
//                     value={itemsPerPage}
//                     onChange={(e) => setItemsPerPage(Number(e.target.value))}
//                     className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                   >
//                     <option value={5}>5</option>
//                     <option value={10}>10</option>
//                     <option value={25}>25</option>
//                     <option value={50}>50</option>
//                   </select>
//                   <span className="text-sm text-gray-600">per page</span>
//                 </div>
//               </div>
//             </div>

//             {/* Loading State */}
//             {loading && floors.length === 0 ? (
//               <div className="p-6 text-center">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto"></div>
//                 <p className="mt-2 text-gray-600">Loading floors...</p>
//               </div>
//             ) : (
//               <>
//                 {/* Desktop Table View */}
//                 <div className="hidden lg:block p-6">
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead>
//                         <tr className="border-b border-gray-200">
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Floor
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Given Name
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Level
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Assigned Layout Components
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Assigned Checklist
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Status
//                           </th>
//                           <th className="text-left py-3 px-4 font-medium text-gray-900">
//                             Action
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {paginatedFloors.length === 0 ? (
//                           <tr>
//                             <td
//                               colSpan="7"
//                               className="py-8 text-center text-gray-500"
//                             >
//                               No floors found
//                             </td>
//                           </tr>
//                         ) : (
//                           paginatedFloors.map((floor) => (
//                             <tr
//                               key={floor.id}
//                               className="border-b border-gray-100 hover:bg-gray-50"
//                             >
//                               <td className="py-4 px-4 text-gray-900">
//                                 {floor.structure}
//                               </td>
//                               <td className="py-4 px-4 text-gray-900">
//                                 {floor.floorName}
//                               </td>
//                               <td className="py-4 px-4 text-gray-600">
//                                 {floor.level || "User to define"}
//                               </td>
//                               <td className="py-4 px-4">
//                                 <button
//                                   onClick={() => showPopup(floor, "layouts")}
//                                   className="text-blue-600 hover:text-blue-800 underline"
//                                 >
//                                   {floor.layoutCount}
//                                 </button>
//                               </td>
//                               <td className="py-4 px-4">
//                                 <button
//                                   onClick={() => showPopup(floor, "checklist")}
//                                   className="text-blue-600 hover:text-blue-800 underline"
//                                 >
//                                   {floor.checklistCount}
//                                 </button>
//                               </td>
//                               <td className="py-4 px-4">
//                                 <span
//                                   className={`px-2 py-1 rounded-full text-xs font-medium ${
//                                     floor.isActive
//                                       ? "bg-green-100 text-green-800"
//                                       : "bg-red-100 text-red-800"
//                                   }`}
//                                 >
//                                   {floor.isActive ? "Active" : "Inactive"}
//                                 </span>
//                               </td>
//                               <td className="py-4 px-4">
//                                 <div className="flex items-center gap-2">
//                                   <button
//                                     onClick={() => openEditModal(floor)}
//                                     className="text-orange-500 hover:text-orange-700"
//                                     title="Edit"
//                                   >
//                                     <Edit className="w-4 h-4" />
//                                   </button>
//                                   <button
//                                     onClick={() => handleDelete(floor.id)}
//                                     className="text-red-500 hover:text-red-700"
//                                     title="Delete"
//                                   >
//                                     <Trash2 className="w-4 h-4" />
//                                   </button>
//                                   <button
//                                     type="button"
//                                     onClick={() => toggleActive(floor.id)}
//                                     className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                                       floor.isActive
//                                         ? "bg-green-500"
//                                         : "bg-gray-300"
//                                     }`}
//                                   >
//                                     <span
//                                       className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                                         floor.isActive
//                                           ? "translate-x-5"
//                                           : "translate-x-1"
//                                       }`}
//                                     />
//                                   </button>
//                                 </div>
//                               </td>
//                             </tr>
//                           ))
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>

//                 {/* Mobile/Tablet Card View */}
//                 <div className="lg:hidden p-4 sm:p-6">
//                   <div className="space-y-4">
//                     {paginatedFloors.length === 0 ? (
//                       <div className="text-center py-8 text-gray-500">
//                         No floors found
//                       </div>
//                     ) : (
//                       paginatedFloors.map((floor) => (
//                         <div
//                           key={floor.id}
//                           className="bg-gray-50 rounded-lg p-4 border border-gray-200"
//                         >
//                           <div className="flex items-start justify-between mb-3">
//                             <div className="flex items-center gap-3">
//                               <MapPin className="w-12 h-12 text-red-500" />
//                               <div>
//                                 <h3 className="font-medium text-gray-900 text-sm sm:text-base">
//                                   {floor.floorName}
//                                 </h3>
//                                 <p className="text-xs text-gray-500 mt-1">
//                                   {floor.structure}
//                                 </p>
//                                 <p className="text-xs text-gray-500">
//                                   Level: {floor.level || "User to define"}
//                                 </p>
//                                 <span
//                                   className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
//                                     floor.isActive
//                                       ? "bg-green-100 text-green-800"
//                                       : "bg-red-100 text-red-800"
//                                   }`}
//                                 >
//                                   {floor.isActive ? "Active" : "Inactive"}
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="flex items-center gap-1">
//                               <button
//                                 onClick={() => openEditModal(floor)}
//                                 className="text-orange-500 hover:text-orange-700 p-1"
//                               >
//                                 <Edit className="w-4 h-4" />
//                               </button>
//                               <button
//                                 onClick={() => handleDelete(floor.id)}
//                                 className="text-red-500 hover:text-red-700 p-1"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </button>
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-2 gap-2">
//                             <div
//                               className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
//                               onClick={() => showPopup(floor, "layouts")}
//                             >
//                               <div className="text-lg font-semibold text-blue-600">
//                                 {floor.layoutCount}
//                               </div>
//                               <div className="text-xs text-gray-500">
//                                 Layout Components
//                               </div>
//                             </div>
//                             <div
//                               className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
//                               onClick={() => showPopup(floor, "checklist")}
//                             >
//                               <div className="text-lg font-semibold text-blue-600">
//                                 {floor.checklistCount}
//                               </div>
//                               <div className="text-xs text-gray-500">
//                                 Checklist
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                 </div>

//                 {/* Pagination */}
//                 {totalPages > 1 && (
//                   <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
//                     <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//                       <div className="text-sm text-gray-600">
//                         Showing{" "}
//                         {Math.min(
//                           (currentPage - 1) * itemsPerPage + 1,
//                           totalCount
//                         )}{" "}
//                         to {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
//                         {totalCount} entries
//                       </div>

//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => setCurrentPage(currentPage - 1)}
//                           disabled={currentPage === 1}
//                           className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <ChevronLeft className="w-4 h-4" />
//                         </button>

//                         {getPageNumbers().map((page) => (
//                           <button
//                             key={page}
//                             onClick={() => setCurrentPage(page)}
//                             className={`px-3 py-2 text-sm font-medium rounded-md ${
//                               currentPage === page
//                                 ? "bg-red-500 text-white"
//                                 : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
//                             }`}
//                           >
//                             {page}
//                           </button>
//                         ))}

//                         <button
//                           onClick={() => setCurrentPage(currentPage + 1)}
//                           disabled={currentPage === totalPages}
//                           className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           <ChevronRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}

//             {/* No Component Selected State */}
//             {!selectedComponent && !selectedComponentId && (
//               <div className="p-12 text-center">
//                 <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                 <h3 className="text-lg font-medium text-gray-900 mb-2">
//                   Select a Component
//                 </h3>
//                 <p className="text-gray-500">
//                   Choose a component from the dropdown to view its floors
//                 </p>
//               </div>
//             )}

//             {/* No Floors State */}
//             {selectedComponent && floors.length === 0 && !loading && (
//               <div className="p-12 text-center">
//                 <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                 <h3 className="text-lg font-medium text-gray-900 mb-2">
//                   No Floors Found
//                 </h3>
//                 <p className="text-gray-500">
//                   This component doesn't have any floors yet
//                 </p>
//               </div>
//             )}
//           </>
//         ) : (
//           <div className="p-12 text-center">
//             <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//             <h3 className="text-lg font-medium text-gray-900 mb-2">
//               Select a Component
//             </h3>
//             <p className="text-gray-500">
//               Choose a component from the dropdown to view its floors
//             </p>
//           </div>
//         )}

//         {/* Edit Floor Modal */}
//         {isModalOpen && (
//           <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
//               <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
//                 <h2 className="text-lg sm:text-xl font-medium text-red-400">
//                   Edit Floor - {editingFloor?.floorName}
//                 </h2>
//                 <button
//                   onClick={closeModal}
//                   className="text-gray-400 hover:text-gray-600 text-xl leading-none"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
//                 <div className="space-y-6">
//                   {/* Floor Name Input */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Given Name (Floor-1)
//                     </label>
//                     <input
//                       type="text"
//                       value={modalData.floorName}
//                       onChange={(e) =>
//                         setModalData((prev) => ({
//                           ...prev,
//                           floorName: e.target.value,
//                         }))
//                       }
//                       className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                       placeholder="Enter floor name"
//                     />
//                   </div>

//                   {/* Level Input */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Level
//                     </label>
//                     <input
//                       type="text"
//                       value={modalData.level}
//                       onChange={(e) =>
//                         setModalData((prev) => ({
//                           ...prev,
//                           level: e.target.value,
//                         }))
//                       }
//                       className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
//                       placeholder="User to define"
//                     />
//                   </div>

//                   {/* Assign Layout Components */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-4">
//                       Assign Layout Components
//                     </label>

//                     {/* Layout Components Grid */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-4 bg-gray-50">
//                       {layouts.map((layout) => (
//                         <label
//                           key={layout.id || layout._id}
//                           className="flex items-center space-x-3 p-2 rounded border bg-white hover:bg-gray-50 cursor-pointer"
//                         >
//                           <input
//                             type="checkbox"
//                             checked={modalData.layout.includes(
//                               layout.id || layout._id
//                             )}
//                             onChange={() =>
//                               toggleLayoutSelection(layout.id || layout._id)
//                             }
//                             className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500"
//                           />
//                           <span className="text-sm text-gray-700">
//                             {layout.name || `Layout component-${layout.id}`}
//                           </span>
//                         </label>
//                       ))}
//                     </div>

//                     {layouts.length === 0 && (
//                       <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-md border border-gray-200">
//                         No layout components available
//                       </div>
//                     )}

//                     <div className="text-xs text-gray-500 mt-2">
//                       Entire list as in master admin shall be displayed for
//                       selection
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
//                 <button
//                   onClick={handleSave}
//                   disabled={loading || !modalData.floorName.trim()}
//                   className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {loading ? "Saving..." : "SAVE"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Popup Modal for Layouts/Checklist */}
//         {isPopupOpen && popupType === "layouts" && (
//           <LayoutModal
//             isOpen={isPopupOpen}
//             onClose={() => setIsPopupOpen(false)}
//             floor={popupData}
//             layouts={popupData?.layoutDetails || []}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default LayoutsPage;

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Building2,
  ChevronDown,
  MapPin,
  CheckSquare,
} from "lucide-react";
import { useProjectConfigContext } from "../../../../contexts/ProjectConfigContext";
import { authApi } from "../../../../api/axiosConfig";
import { toast } from "react-hot-toast";
import LayoutModal from "./LayoutModal";

const LayoutsPage = ({ projectId, property, selectedComponentId = null }) => {
  const {
    data: components,
    loading: componentsLoading,
    fetchProjectConfigs,
  } = useProjectConfigContext();

  console.log({ components }, "datais");

  // State
  const [selectedComponent, setSelectedComponent] =
    useState(selectedComponentId);
  const [floors, setFloors] = useState([]);
  const [layouts, setLayouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  console.log({ selectedComponent });

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFloor, setEditingFloor] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [popupType, setPopupType] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modal data
  const [modalData, setModalData] = useState({
    floorName: "",
    level: "",
    layout: [],
  });

  // Get available components (active ones)
  const availableComponents = useMemo(() => {
    return (components || []).filter((comp) => comp.isActive);
  }, [components]);

  // Fetch project configs when projectId changes and components array is empty
  useEffect(() => {
    if (projectId && (!components || components.length === 0)) {
      console.log("Fetching project configs for projectId:", projectId);
      fetchProjectConfigs(projectId);
    }
  }, [projectId, components, fetchProjectConfigs]);

  // Fetch floors for selected component
  const fetchFloors = async (componentId) => {
    if (!componentId) return;

    setLoading(true);
    setError(null);
    try {
      console.log({ componentId });

      const res = await authApi.get(
        `client/projectConfig/floor/list/${componentId}`
      );
      if (res?.success) {
        const floorsData = res.data || [];
        console.log({ floorsData });
        const normalizedFloors = floorsData.map((floor) => ({
          ...floor,
          id: floor._id || floor.id,
          isActive: floor.status === "active",
          layoutCount: Array.isArray(floor.layout) ? floor.layout.length : 0,
          checklistCount: floor.checklist ? floor.checklist.length : 0,
        }));
        setFloors(normalizedFloors);
      } else {
        setError("Failed to fetch floors");
      }
    } catch (err) {
      setError("Error fetching floors");
      console.error("Error fetching floors:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all layouts for selection
  const fetchLayouts = async () => {
    try {
      const res = await authApi.get(
        `client/projectConfig/floor-layout-component`
      );
      if (res?.success) {
        setLayouts(res.data || []);
      }
    } catch (err) {
      console.error("Error fetching layouts:", err);
    }
  };

  const fetchLayoutDetails = async (layoutIds) => {
    if (!layoutIds || layoutIds.length === 0) return [];

    try {
      const allLayouts = layouts;
      const floorLayouts = allLayouts.filter((layout) =>
        layoutIds.includes(layout._id || layout.id)
      );
      return floorLayouts;
    } catch (err) {
      console.error("Error fetching layout details:", err);
      return [];
    }
  };

  // Initialize layouts on mount
  useEffect(() => {
    fetchLayouts();
  }, []);

  // Handle selectedComponentId prop changes with better timing
  useEffect(() => {
    if (selectedComponentId && availableComponents.length > 0) {
      const component = availableComponents.find(
        (c) => c.id === selectedComponentId
      );
      if (component) {
        console.log(
          "Setting selected component from prop:",
          selectedComponentId
        );
        setSelectedComponent(selectedComponentId);
      }
    }
  }, [selectedComponentId, availableComponents]);

  // Fetch floors when selectedComponent changes
  useEffect(() => {
    if (selectedComponent) {
      console.log("Fetching floors for selected component:", selectedComponent);
      fetchFloors(selectedComponent);
    }
  }, [selectedComponent]);

  // Handle component selection
  const handleComponentChange = (componentId) => {
    console.log("Component selection changed to:", componentId);
    setSelectedComponent(componentId);
    setCurrentPage(1);
  };

  // Filter floors
  const filteredFloors = useMemo(() => {
    return floors.filter((floor) => {
      const matchesTab =
        activeTab === "Active" ? floor.isActive : !floor.isActive;
      const matchesSearch = floor.floorName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [floors, activeTab, searchTerm]);

  // Pagination
  const totalCount = filteredFloors.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFloors = filteredFloors.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const activeCount = floors.filter((floor) => floor.isActive).length;
  const inactiveCount = floors.length - activeCount;

  // Modal operations
  const openEditModal = (floor) => {
    setEditingFloor(floor);
    setModalData({
      floorName: floor.floorName,
      level: floor.level || "",
      layout: Array.isArray(floor.layout) ? floor.layout : [],
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFloor(null);
    setModalData({
      floorName: "",
      level: "",
      layout: [],
    });
  };

  // Handle save
  const handleSave = async () => {
    if (!modalData.floorName.trim()) {
      toast.error("Floor name is required");
      return;
    }

    try {
      setLoading(true);
      const updateData = {
        floorName: modalData.floorName.trim(),
        level: modalData.level,
        layout: modalData.layout,
      };

      const res = await authApi.put(
        `client/projectConfig/update/floor/${editingFloor.id}`,
        updateData
      );

      if (res?.success) {
        toast.success("Floor updated successfully");
        closeModal();
        fetchFloors(selectedComponent);
      } else {
        toast.error("Failed to update floor");
      }
    } catch (err) {
      console.error("Error updating floor:", err);
      toast.error("Failed to update floor");
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (floorId) => {
    console.log(selectedComponent, "inside delete");

    const floor = floors.find((f) => f.id === floorId);
    if (!floor) return;

    if (
      window.confirm(`Are you sure you want to delete "${floor.floorName}"?`)
    ) {
      try {
        setLoading(true);
        const res = await authApi.delete(
          `client/projectConfig/floor/delete/${floorId}/${selectedComponent}`
        );

        if (res?.success) {
          toast.success("Floor deleted successfully");
          await fetchFloors(selectedComponent);
          await fetchProjectConfigs(projectId);
        } else {
          toast.error("Failed to delete floor");
        }
      } catch (err) {
        console.error("Error deleting floor:", err);
        toast.error("Failed to delete floor");
      } finally {
        setLoading(false);
      }
    }
  };

  // Toggle active status
  const toggleActive = async (floorId) => {
    const floor = floors.find((f) => f.id === floorId);
    if (!floor) return;

    try {
      setLoading(true);
      const newStatus = !floor.isActive;
      const updateData = {
        floorName: floor.floorName,
        level: floor.level,
        layout: floor.layout,
        status: newStatus ? "active" : "inactive",
      };

      const res = await authApi.put(
        `client/projectConfig/update/floor/${floorId}`,
        updateData
      );

      if (res?.success) {
        toast.success(
          `Floor ${newStatus ? "activated" : "deactivated"} successfully`
        );
        fetchFloors(selectedComponent);
      } else {
        toast.error("Failed to update floor status");
      }
    } catch (err) {
      console.error("Error toggling floor status:", err);
      toast.error("Failed to update floor status");
    } finally {
      setLoading(false);
    }
  };

  const showPopup = async (floor, type) => {
    setPopupData(floor);
    setPopupType(type);

    if (type === "layouts") {
      const layoutDetails = await fetchLayoutDetails(floor.layout);
      setPopupData({ ...floor, layoutDetails });
    }

    setIsPopupOpen(true);
  };

  // Layout selection handlers
  const toggleLayoutSelection = (layoutId) => {
    setModalData((prev) => ({
      ...prev,
      layout: prev.layout.includes(layoutId)
        ? prev.layout.filter((id) => id !== layoutId)
        : [...prev.layout, layoutId],
    }));
  };

  // Pagination helpers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  // Show loading while components are being fetched
  if (componentsLoading || (!components && projectId)) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading components...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="bg-white rounded-lg shadow-sm max-w-7xl mx-auto">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ">
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                Sublocation Layouts
                {selectedComponent &&
                  floors.length > 0 &&
                  ` (${floors.length})`}
              </h1>
            </div>

            {/* Component Selector and Search */}
            <div className="flex gap-12">
              {!selectedComponentId && (
                <div className="w-full sm:w-1/2 md:w-1/3 ">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Component
                  </label>
                  <div className="relative">
                    <select
                      value={selectedComponent || ""}
                      onChange={(e) => handleComponentChange(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
                      disabled={availableComponents.length === 0}
                    >
                      <option value="">
                        {availableComponents.length === 0
                          ? "No components available..."
                          : "Select a component..."}
                      </option>
                      {availableComponents.map((component) => (
                        <option key={component.id} value={component.id}>
                          {component.towerName} ({component.floors}{" "}
                          sublocations)
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                  </div>
                  {availableComponents.length === 0 && (
                    <p className="text-xs text-red-500 mt-1">
                      No active components found. Please create components
                      first.
                    </p>
                  )}
                </div>
              )}

              {/* Search Bar - Only show when component is selected */}
              {selectedComponent && (
                <div className="relative w-full sm:w-1/2 md:w-1/3 mt-7">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search floors..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Rest of the component remains the same... */}
        {/* Show content only when component is selected */}
        {selectedComponent ? (
          <>
            {/* Filters and Tabs */}
            <div className="px-4 sm:px-6 pt-4 pb-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Tab Buttons */}
                <div className="flex">
                  <button
                    onClick={() => setActiveTab("Active")}
                    className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-l-md border ${
                      activeTab === "Active"
                        ? "bg-red-500 text-white border-red-500"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    Active ({activeCount})
                  </button>
                  <button
                    onClick={() => setActiveTab("Inactive")}
                    className={`px-4 sm:px-6 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                      activeTab === "Inactive"
                        ? "bg-red-500 text-white border-red-500"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    Inactive ({inactiveCount})
                  </button>
                </div>

                {/* Items per page selector */}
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

            {/* Loading State */}
            {loading && floors.length === 0 ? (
              <div className="p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto"></div>
                <p className="mt-2 text-gray-600">Loading floors...</p>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Floor
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Given Name
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Level
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Assigned Layout Components
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Assigned Checklist
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Status
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginatedFloors.length === 0 ? (
                          <tr>
                            <td
                              colSpan="7"
                              className="py-8 text-center text-gray-500"
                            >
                              No floors found
                            </td>
                          </tr>
                        ) : (
                          paginatedFloors.map((floor) => (
                            <tr
                              key={floor.id}
                              className="border-b border-gray-100 hover:bg-gray-50"
                            >
                              <td className="py-4 px-4 text-gray-900">
                                {floor.structure}
                              </td>
                              <td className="py-4 px-4 text-gray-900">
                                {floor.floorName}
                              </td>
                              <td className="py-4 px-4 text-gray-600">
                                {floor.level || "User to define"}
                              </td>
                              <td className="py-4 px-4">
                                <button
                                  onClick={() => showPopup(floor, "layouts")}
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  {floor.layoutCount}
                                </button>
                              </td>
                              <td className="py-4 px-4">
                                <button
                                  onClick={() => showPopup(floor, "checklist")}
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  {floor.checklistCount}
                                </button>
                              </td>
                              <td className="py-4 px-4">
                                <span
                                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    floor.isActive
                                      ? "bg-green-100 text-green-800"
                                      : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {floor.isActive ? "Active" : "Inactive"}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => openEditModal(floor)}
                                    className="text-orange-500 hover:text-orange-700"
                                    title="Edit"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(floor.id)}
                                    className="text-red-500 hover:text-red-700"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => toggleActive(floor.id)}
                                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                      floor.isActive
                                        ? "bg-green-500"
                                        : "bg-gray-300"
                                    }`}
                                  >
                                    <span
                                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                        floor.isActive
                                          ? "translate-x-5"
                                          : "translate-x-1"
                                      }`}
                                    />
                                  </button>
                                </div>
                              </td>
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
                    {paginatedFloors.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        No floors found
                      </div>
                    ) : (
                      paginatedFloors.map((floor) => (
                        <div
                          key={floor.id}
                          className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <MapPin className="w-12 h-12 text-red-500" />
                              <div>
                                <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                                  {floor.floorName}
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">
                                  {floor.structure}
                                </p>
                                <p className="text-xs text-gray-500">
                                  Level: {floor.level || "User to define"}
                                </p>
                                <span
                                  className={`px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
                                    floor.isActive
                                      ? "bg-green-100 text-green-800"
                                      : "bg-red-100 text-red-800"
                                  }`}
                                >
                                  {floor.isActive ? "Active" : "Inactive"}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openEditModal(floor)}
                                className="text-orange-500 hover:text-orange-700 p-1"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(floor.id)}
                                className="text-red-500 hover:text-red-700 p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div
                              className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
                              onClick={() => showPopup(floor, "layouts")}
                            >
                              <div className="text-lg font-semibold text-blue-600">
                                {floor.layoutCount}
                              </div>
                              <div className="text-xs text-gray-500">
                                Layout Components
                              </div>
                            </div>
                            <div
                              className="text-center p-2 bg-white rounded border cursor-pointer hover:bg-blue-50"
                              onClick={() => showPopup(floor, "checklist")}
                            >
                              <div className="text-lg font-semibold text-blue-600">
                                {floor.checklistCount}
                              </div>
                              <div className="text-xs text-gray-500">
                                Checklist
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-sm text-gray-600">
                        Showing{" "}
                        {Math.min(
                          (currentPage - 1) * itemsPerPage + 1,
                          totalCount
                        )}{" "}
                        to {Math.min(currentPage * itemsPerPage, totalCount)} of{" "}
                        {totalCount} entries
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setCurrentPage(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        {getPageNumbers().map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-2 text-sm font-medium rounded-md ${
                              currentPage === page
                                ? "bg-red-500 text-white"
                                : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                            }`}
                          >
                            {page}
                          </button>
                        ))}

                        <button
                          onClick={() => setCurrentPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <div className="p-12 text-center">
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Select a Component
            </h3>
            <p className="text-gray-500">
              Choose a component from the dropdown to view its floors
            </p>
          </div>
        )}

        {/* Edit Floor Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
                <h2 className="text-lg sm:text-xl font-medium text-red-400">
                  Edit Floor - {editingFloor?.floorName}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                >
                  ✕
                </button>
              </div>

              <div className="px-6 sm:px-8 py-6 flex-1 overflow-y-auto">
                <div className="space-y-6">
                  {/* Floor Name Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Given Name (Floor-1)
                    </label>
                    <input
                      type="text"
                      value={modalData.floorName}
                      onChange={(e) =>
                        setModalData((prev) => ({
                          ...prev,
                          floorName: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                      placeholder="Enter floor name"
                    />
                  </div>

                  {/* Level Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Level
                    </label>
                    <input
                      type="text"
                      value={modalData.level}
                      onChange={(e) =>
                        setModalData((prev) => ({
                          ...prev,
                          level: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 bg-gray-100 border-0 rounded-md text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:bg-white text-sm sm:text-base"
                      placeholder="User to define"
                    />
                  </div>

                  {/* Assign Layout Components */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Assign Layout Components
                    </label>

                    {/* Layout Components Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-4 bg-gray-50">
                      {layouts.map((layout) => (
                        <label
                          key={layout.id || layout._id}
                          className="flex items-center space-x-3 p-2 rounded border bg-white hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={modalData.layout.includes(
                              layout.id || layout._id
                            )}
                            onChange={() =>
                              toggleLayoutSelection(layout.id || layout._id)
                            }
                            className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500"
                          />
                          <span className="text-sm text-gray-700">
                            {layout.name || `Layout component-${layout.id}`}
                          </span>
                        </label>
                      ))}
                    </div>

                    {layouts.length === 0 && (
                      <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-md border border-gray-200">
                        No layout components available
                      </div>
                    )}

                    <div className="text-xs text-gray-500 mt-2">
                      Entire list as in master admin shall be displayed for
                      selection
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-gray-200 flex-shrink-0">
                <button
                  onClick={handleSave}
                  disabled={loading || !modalData.floorName.trim()}
                  className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Saving..." : "SAVE"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Popup Modal for Layouts/Checklist */}
        {isPopupOpen && popupType === "layouts" && (
          <LayoutModal
            isOpen={isPopupOpen}
            onClose={() => setIsPopupOpen(false)}
            floor={popupData}
            layouts={popupData?.layoutDetails || []}
          />
        )}
      </div>
    </div>
  );
};

export default LayoutsPage;
