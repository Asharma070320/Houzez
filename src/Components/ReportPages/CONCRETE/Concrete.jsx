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
  Package,
  Activity,
  ArrowLeft,
} from "lucide-react";
import useConcrete from "./useConcrete";
import ConcreteDetail from "./ConcreteDetail";
import ImageModal from "./components/ImageModal";
import { useLocation, useParams,useNavigate } from "react-router";
import Pagination from "../../Pagination";

const Concrete = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { projectId } = useParams();
  const imageUrl = import.meta.env.VITE_AWS_BASE_URL;
  const completeUrl = `${imageUrl}/concrete/`;

  const {
    // State
    searchTerm,
    //statusFilter,
    //gradeFilter,
    //setStatusFilter,
    //setGradeFilter,
    searchLoading,
    loading,
    error,
    currentPage,
    itemsPerPage,
    selectedConcrete,
    showDetails,

    // Computed values
    filteredConcretes,
    totalCount,
    totalPages,
    statusOptions,
    gradeOptions,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Actions
    handleViewConcrete,
    handleBackToList,
    handleUpdateStatus,

    // Utility functions
    formatDate,
    formatDateTime,
    getStatusColor,
    getStatusText,
  } = useConcrete(projectId);

  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Image Modal states
  const [imageModalData, setImageModalData] = useState({
    isOpen: false,
    images: [],
    title: "",
    currentIndex: 0,
  });

  // Handle photos click
  const handlePhotosClick = (photos, title) => {
    setImageModalData({
      isOpen: true,
      images: photos,
      title,
      currentIndex: 0,
    });
  };

  // Image modal handlers
  const closeImageModal = () => {
    setImageModalData({
      isOpen: false,
      images: [],
      title: "",
      currentIndex: 0,
    });
  };

  const handleNextImage = () => {
    setImageModalData((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
  };

  const handlePrevImage = () => {
    setImageModalData((prev) => ({
      ...prev,
      currentIndex:
        prev.currentIndex === 0
          ? prev.images.length - 1
          : prev.currentIndex - 1,
    }));
  };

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

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Concrete Reports...</p>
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

  if (showDetails && selectedConcrete) {
    return (
      <ConcreteDetail
        concreteData={selectedConcrete}
        onBack={handleBackToList}
      />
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
                Concrete Reports ({totalCount})
              </h1>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2 md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by serial number, grade..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
              {searchLoading && (
                <p className="text-sm text-gray-500 mt-1">Searching...</p>
              )}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Right side controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:ml-auto">
              {/* Grade Filter */}
              {/* <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  Grade:
                </span>
                <select
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {gradeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div> */}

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
                    Serial No
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Grade
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Concrete Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Quantity (m³)
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Cubes Progress
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Photos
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
                {filteredConcretes.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-gray-500">
                      No concrete reports found
                    </td>
                  </tr>
                ) : (
                  filteredConcretes.map((concrete) => (
                    <tr
                      key={concrete.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="text-gray-900 font-medium">
                          {concrete.serialNo}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm font-medium">
                          {concrete.grade}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          {formatDate(concrete.concreteDate)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm font-medium">
                          {concrete.concreteQty}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900 text-sm">
                          <div className="font-medium">
                            {concrete.completedCubes}/{concrete.cubesNo}{" "}
                            completed
                          </div>
                          <div className="text-gray-500 text-xs">
                            {(
                              (concrete.completedCubes / concrete.cubesNo) *
                              100
                            ).toFixed(0)}
                            % complete
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() =>
                            handlePhotosClick(
                              concrete.photos,
                              `Concrete ${concrete.serialNo}`
                            )
                          }
                          className="text-blue-600 hover:text-blue-800 font-medium underline flex items-center gap-1"
                        >
                          <ImageIcon className="w-4 h-4" />
                          {concrete.photoCount} photos
                        </button>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            concrete
                          )}`}
                        >
                          {getStatusText(concrete)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleViewConcrete(concrete.id, concrete)
                            }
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
            {filteredConcretes.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No concrete reports found
              </div>
            ) : (
              filteredConcretes.map((concrete) => (
                <div
                  key={concrete.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">
                        Serial No: {concrete.serialNo}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Grade: {concrete.grade}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            concrete
                          )}`}
                        >
                          {getStatusText(concrete)}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          handleViewConcrete(concrete.id, concrete)
                        }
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
                        Date:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {formatDate(concrete.concreteDate)}
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Quantity:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {concrete.concreteQty} m³
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Progress:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {concrete.completedCubes}/{concrete.cubesNo} cubes
                        completed
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Photos:
                      </span>
                      <button
                        onClick={() =>
                          handlePhotosClick(
                            concrete.photos,
                            `Concrete ${concrete.serialNo}`
                          )
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium underline flex-1 text-left"
                      >
                        {concrete.photoCount} photos
                      </button>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium text-gray-600 w-24 flex-shrink-0">
                        Inspector:
                      </span>
                      <span className="text-gray-900 flex-1">
                        {concrete.inspector?.firstName || "Not assigned"}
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

            <Pagination
              pageNo={currentPage}
              setPageNo={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={imageModalData.isOpen}
        images={imageModalData.images}
        title={imageModalData.title}
        currentIndex={imageModalData.currentIndex}
        onClose={closeImageModal}
        onNext={handleNextImage}
        onPrev={handlePrevImage}
        baseUrl={completeUrl}
      />
    </div>
  );
};

export default Concrete;
