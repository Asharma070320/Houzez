import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Eye,
  UserPlus,
  Calendar,
  Image as ImageIcon,
  MapPin,
  FileText,
  User,
  Activity,
  ArrowLeft,
} from "lucide-react";
import useWir from "./useWir";
import InspectionImagesModal from "./components/InspectionImagesModal";
import InspectorAssignmentModal from "../MIR/components/InspectorAssignmentModal";
import Pagination from "../../Pagination"; // Same pagination component as MIR
import { useLocation, useNavigate, useParams } from "react-router";


const Wir = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const companyId = location.state?.selectedCompany;

  const { projectId } = useParams();

  const {
    // State
    searchTerm,
    selectedStatus,
    statusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    filteredWirs,
    totalCount,
    totalPages,
    statusOptions,
    inspectors,

    // State setters
    setSearchTerm,
    setSelectedStatus,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewWir,
    handleAssignInspector,

    // Utility functions
    formatDate,
    getStatusColor,
  } = useWir(projectId, navigate, companyId);

  // Local search term for debouncing - same as MIR implementation
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Modal states
  const [inspectionImagesModalData, setInspectionImagesModalData] = useState({
    isOpen: false,
    images: [],
    wirNo: "",
  });

  const [inspectorModalData, setInspectorModalData] = useState({
    isOpen: false,
    wirId: "",
    wirNo: "",
    currentInspectorId: "",
  });

  // Debounce function - same as MIR implementation
  const debounce = useCallback((func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }, []);

  // Debounced search handler
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Search change handler
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // Sync search terms
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Handle inspection images click
  const handleInspectionImagesClick = (images, wirNo) => {
    setInspectionImagesModalData({
      isOpen: true,
      images,
      wirNo,
    });
  };

  // Handle assign inspector click
  const handleAssignClick = (wirId, wirNo, currentInspectorId) => {
    setInspectorModalData({
      isOpen: true,
      wirId,
      wirNo,
      currentInspectorId,
    });
  };

  // Handle inspector assignment
  const handleInspectorAssignment = async (inspectorId) => {
    return await handleAssignInspector(inspectorModalData.wirId, inspectorId);
  };

  // Close modals
  const closeInspectionImagesModal = () => {
    setInspectionImagesModalData({ isOpen: false, images: [], wirNo: "" });
  };

  const closeInspectorModal = () => {
    setInspectorModalData({
      isOpen: false,
      wirId: "",
      wirNo: "",
      currentInspectorId: "",
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading WIRs...</p>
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
                  onClick={() => navigate('/qms')}
                  className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                 <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                WIR Reports ({totalCount})
              </h1>
              </div>
             
            </div>

            {/* Search Bar - Updated with debounced functionality */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by WIR number, drawing, or description..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {searchLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                </div>
              )}
            </div>
          </div>
          {/* Display search loading indicator like in MIR */}
          {searchLoading && (
            <p className="text-sm text-gray-500 mt-1">Searching...</p>
          )}
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Left side filters */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Status:
                </span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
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
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    WIR Number
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Drawing Info
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Images
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Visiting Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Inspector Assigned
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredWirs.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">
                      No WIRs found
                    </td>
                  </tr>
                ) : (
                  filteredWirs.map((wir) => (
                    <tr
                      key={wir.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="text-gray-900 font-medium">
                          {wir.wirNo}
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatDate(wir.createdAt)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          <div>Drawing: {wir.drawingNo}</div>
                          <div className="text-gray-500">
                            Rev: {wir.drawingRevisionNo}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm max-w-xs truncate">
                          {wir.description || "No description"}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() =>
                            handleInspectionImagesClick(
                              wir.inspectionImages,
                              wir.wirNo
                            )
                          }
                          className="text-blue-600 hover:text-blue-800 font-medium underline flex items-center gap-1"
                        >
                          <ImageIcon className="w-4 h-4" />
                          {wir.inspectionImageCount} images
                        </button>
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {formatDate(wir.visitingDate)}
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {wir?.inspectorName
                          ? wir.inspectorName
                          : "Not Assigned"}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            wir.inspectorStatus
                          )}`}
                        >
                          {wir.inspectorStatus}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewWir(wir.id, wir)}
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleAssignClick(
                                wir.id,
                                wir.wirNo,
                                wir.inspectorId
                              )
                            }
                            className="text-green-500 hover:text-green-700"
                            title="Assign Inspector"
                          >
                            <UserPlus className="w-4 h-4" />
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
            {filteredWirs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No WIRs found
              </div>
            ) : (
              filteredWirs.map((wir) => (
                <div
                  key={wir.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {wir.wirNo}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(wir.createdAt)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            wir.inspectorStatus
                          )}`}
                        >
                          {wir.inspectorStatus}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleViewWir(wir.id, wir)}
                        className="text-blue-500 hover:text-blue-700 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleAssignClick(wir.id, wir.wirNo, wir.inspectorId)
                        }
                        className="text-green-500 hover:text-green-700 p-1"
                        title="Assign Inspector"
                      >
                        <UserPlus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Drawing:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {wir.drawingNo} (Rev: {wir.drawingRevisionNo})
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Description:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {wir.description || "No description"}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Images:
                      </span>
                      <button
                        onClick={() =>
                          handleInspectionImagesClick(
                            wir.inspectionImages,
                            wir.wirNo
                          )
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium underline flex-1"
                      >
                        {wir.inspectionImageCount} images
                      </button>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Visiting:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {formatDate(wir.visitingDate)}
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
            {/* Results info */}
            <div className="text-sm text-gray-600">
              Showing{" "}
              {Math.min((currentPage - 1) * itemsPerPage + 1, totalCount)} to{" "}
              {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
              results
            </div>
            {/* Pagination using the same component as MAR */}
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <InspectionImagesModal
        isOpen={inspectionImagesModalData.isOpen}
        onClose={closeInspectionImagesModal}
        images={inspectionImagesModalData.images}
        wirNo={inspectionImagesModalData.wirNo}
      />

      <InspectorAssignmentModal
        isOpen={inspectorModalData.isOpen}
        onClose={closeInspectorModal}
        inspectors={inspectors}
        currentInspectorId={inspectorModalData.currentInspectorId}
        mirNo={inspectorModalData.wirNo}
        onAssign={handleInspectorAssignment}
      />
    </div>
  );
};

export default Wir;
