import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  Eye,
  Calendar,
  Image as ImageIcon,
  FileText,
  User,
  Building,
  CheckCircle,
  Clock,
  ArrowLeft,
} from "lucide-react";
import useMar from "./useMar";
import MarDetail from "./MarDetail";
import { useLocation, useParams, useNavigate } from "react-router";
import Pagination from "../../Pagination";
const Mar = () => {
  const location = useLocation();
  const { projectId } = useParams();
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/Mar/`;
  const {
    // State
    searchTerm,
    statusFilter,
    setStatusFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    selectedMar,
    showDetails,

    // Computed values
    filteredMars,
    totalCount,
    totalPages,
    statusOptions,

    // State setters
    setSearchTerm,
    setSelectedStatus,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewMar,
    handleBackToList,
    handleUpdateStatus,

    // Utility functions
    formatDate,
    getStatusColor,
  } = useMar(projectId);

   const navigate = useNavigate();

  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  // Modal states
  const [photosModalData, setPhotosModalData] = useState({
    isOpen: false,
    photos: [],
    marNo: "",
  });

  // Handle photos click
  const handlePhotosClick = (photos, marNo) => {
    setPhotosModalData({
      isOpen: true,
      photos,
      marNo,
    });
  };

  // Close photos modal
  const closePhotosModal = () => {
    setPhotosModalData({ isOpen: false, photos: [], marNo: "" });
  };

  const debounce = useCallback((func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }, []);

  // ADD debounced search handler:
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  // ADD search change handler:
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    debouncedSearch(value);
  };

  // ADD useEffect to sync search terms:
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading MARs...</p>
        </div>
      </div>
    );
  }

  {
    searchLoading && <p className="text-sm text-gray-500 mt-1">Searching...</p>;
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
  if (showDetails && selectedMar) {
    return <MarDetail marData={selectedMar} onBack={handleBackToList} />;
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
                MAR Reports ({totalCount})
              </h1>
              </div>

              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                MAR Reports ({totalCount})
              </h1>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by MAR number, format, description..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
              {/* Status Filter */}
              {/* <div className="flex items-center gap-2">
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
              </div> */}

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
                    MAR Number
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Material
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Photos
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    MAR Date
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
                {filteredMars.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No MARs found
                    </td>
                  </tr>
                ) : (
                  filteredMars.map((mar) => (
                    <tr
                      key={mar.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="text-gray-900 font-medium">
                          {mar.marNo}
                        </div>
                        <div className="text-sm text-gray-500">
                          {mar.formatNo}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          <div className="font-medium">
                            {mar.material?.name || "N/A"}
                          </div>
                          <div className="text-gray-500 text-xs">
                            {mar.material?.materialsAndType || ""}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          <div>{mar.category?.name || "N/A"}</div>
                          <div className="text-gray-500 text-xs">
                            {mar.subcategory?.name || ""}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm max-w-xs truncate">
                          {mar.description || "No description"}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() =>
                            handlePhotosClick(mar.photos, mar.marNo)
                          }
                          className="text-blue-600 hover:text-blue-800 font-medium underline flex items-center gap-1"
                        >
                          <ImageIcon className="w-4 h-4" />
                          {mar.photoCount} photos
                        </button>
                      </td>
                      <td className="py-4 px-4 text-gray-900">
                        {formatDate(mar.marDate)}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            mar.status
                          )}`}
                        >
                          {mar.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewMar(mar.id, mar)}
                            className="text-blue-500 hover:text-blue-700"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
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
            {filteredMars.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No MARs found
              </div>
            ) : (
              filteredMars.map((mar) => (
                <div
                  key={mar.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        {mar.marNo}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {mar.formatNo}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            mar.status
                          )}`}
                        >
                          {mar.status}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleViewMar(mar.id, mar)}
                        className="text-blue-500 hover:text-blue-700 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Material:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mar.material?.name || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Category:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mar.category?.name || "N/A"}
                        {mar.subcategory?.name && ` / ${mar.subcategory.name}`}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Description:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mar.description || "No description"}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Photos:
                      </span>
                      <button
                        onClick={() => handlePhotosClick(mar.photos, mar.marNo)}
                        className="text-blue-600 hover:text-blue-800 font-medium underline flex-1 text-left"
                      >
                        {mar.photoCount} photos
                      </button>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        MAR Date:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {formatDate(mar.marDate)}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Days:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {mar.daysTaken} days taken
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
            {/* Simple pagination buttons */}
            {/* <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div> */}
            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>

      {/* Photos Modal */}
      {photosModalData.isOpen && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-full w-full overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                Photos - {photosModalData.marNo}
              </h3>
              <button
                onClick={closePhotosModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="text-xl">✕</span>
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto">
              {photosModalData.photos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {photosModalData.photos.map((photo, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-2"
                    >
                      <img
                        src={
                          photo.startsWith("http")
                            ? photo
                            : `${completeUrl}${photo}`
                        }
                        alt={`Photo ${index + 1}`}
                        className="w-full h-32 object-cover rounded cursor-pointer hover:opacity-80"
                        onClick={() => {
                          closePhotosModal();
                          setSelectedImageIndex(photo);
                        }}
                        onError={(e) => {
                          e.target.src = "/api/placeholder/200/128";
                        }}
                      />
                      <p className="text-center text-sm text-gray-600 mt-2">
                        Photo {index + 1}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No photos found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mar;
