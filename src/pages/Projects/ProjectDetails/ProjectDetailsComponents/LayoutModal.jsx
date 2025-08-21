import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Building, Image } from "lucide-react";

const LayoutModal = ({ isOpen, onClose, floor, layouts = [] }) => {
  console.log("selected floor", floor);
  console.log("layouts data", layouts);

  // Get layout data - either from layouts prop or from floor.layout
  const layoutData = layouts.length > 0 ? layouts : floor?.layout || [];
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  if (!isOpen || !floor) return null;

  const totalPages = Math.ceil(layoutData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLayouts = layoutData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case "residential":
        return "bg-blue-100 text-blue-800";
      case "commercial":
        return "bg-purple-100 text-purple-800";
      case "industrial":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-[2px] bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-6xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-6 border-b border-gray-200 flex-shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-medium text-gray-900">
              Assigned Layout Components
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {floor.floorName} - Level: {floor.level || "User to define"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Total: {layoutData.length} layout component
              {layoutData.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {layoutData.length > 0 ? (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-blue-50">
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Image
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Layout Name
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Type
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Description
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Assigned Checklists
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Created Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedLayouts.map((layout, index) => (
                        <tr
                          key={layout._id || index}
                          className="border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                              {layout.image ? (
                                <img
                                  src={layout.image}
                                  alt={layout.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.target.style.display = "none";
                                    e.target.nextSibling.style.display = "flex";
                                  }}
                                />
                              ) : null}
                              <div
                                className="w-full h-full flex items-center justify-center text-gray-400"
                                style={{
                                  display: layout.image ? "none" : "flex",
                                }}
                              >
                                <Image className="w-6 h-6" />
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-blue-600 hover:text-blue-800 hover:underline font-medium text-left">
                              {layout.name || `Layout ${index + 1}`}
                            </button>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-medium ${getTypeColor(
                                layout.type
                              )}`}
                            >
                              {layout.type
                                ? layout.type.charAt(0).toUpperCase() +
                                  layout.type.slice(1)
                                : "Unknown"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700 max-w-xs">
                            <div
                              className="truncate"
                              title={layout.description}
                            >
                              {layout.description || "No description"}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                              {layout.checklist_ids
                                ? layout.checklist_ids.length
                                : 0}{" "}
                              checklists
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(
                                layout.status
                              )}`}
                            >
                              {layout.status
                                ? layout.status.charAt(0).toUpperCase() +
                                  layout.status.slice(1)
                                : "Unknown"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600 text-sm">
                            {formatDate(layout.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden p-4 sm:p-6">
                <div className="space-y-4">
                  {paginatedLayouts.map((layout, index) => (
                    <div
                      key={layout._id || index}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
                          {layout.image ? (
                            <img
                              src={layout.image}
                              alt={layout.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = "none";
                                e.target.nextSibling.style.display = "flex";
                              }}
                            />
                          ) : null}
                          <div
                            className="w-full h-full flex items-center justify-center text-gray-400"
                            style={{ display: layout.image ? "none" : "flex" }}
                          >
                            <Image className="w-8 h-8" />
                          </div>
                        </div>

                        <div className="flex-1">
                          <button className="text-blue-600 hover:text-blue-800 hover:underline font-medium text-left mb-1">
                            {layout.name || `Layout ${index + 1}`}
                          </button>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-medium ${getTypeColor(
                                layout.type
                              )}`}
                            >
                              {layout.type
                                ? layout.type.charAt(0).toUpperCase() +
                                  layout.type.slice(1)
                                : "Unknown"}
                            </span>
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(
                                layout.status
                              )}`}
                            >
                              {layout.status
                                ? layout.status.charAt(0).toUpperCase() +
                                  layout.status.slice(1)
                                : "Unknown"}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                            {layout.description || "No description available"}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">
                            Assigned Checklists:
                          </span>
                          <p className="text-gray-700 font-medium">
                            {layout.checklist_ids
                              ? layout.checklist_ids.length
                              : 0}{" "}
                            items
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Created Date:</span>
                          <p className="text-gray-700">
                            {formatDate(layout.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="text-center py-12">
              <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <div className="text-gray-500 mb-2">
                No layout components assigned
              </div>
              <p className="text-sm text-gray-400">
                There are no layout components assigned to this floor yet.
              </p>
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        {layoutData.length > itemsPerPage && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex-shrink-0">
            <div className="flex items-center justify-between">
              {/* Pagination info */}
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1} to{" "}
                {Math.min(startIndex + itemsPerPage, layoutData.length)} of{" "}
                {layoutData.length} entries
              </div>

              {/* Pagination controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={currentPage === 1}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === page
                            ? "bg-red-500 text-white"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LayoutModal;
