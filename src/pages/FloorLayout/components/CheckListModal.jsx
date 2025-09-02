import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const ChecklistModal = ({ isOpen, onClose, layout }) => {
  console.log("selected layout", layout);

  // Get checklists directly from layout
  const checklists = layout?.checklist_ids || [];
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  console.log({ layout }, "layout");

  if (!isOpen || !layout) return null;

  const totalPages = Math.ceil(checklists.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedChecklists = checklists.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "ongoing":
      case "in progress":
        return "bg-orange-100 text-orange-800";
      case "not started":
      case "pending":
        return "bg-gray-100 text-gray-800";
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
              Assigned Checklists
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {layout.name} - Type:{" "}
              {layout.type?.charAt(0).toUpperCase() + layout.type?.slice(1)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Total: {checklists.length} checklist
              {checklists.length !== 1 ? "s" : ""}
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
          {checklists.length > 0 ? (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-blue-50">
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Checklist Name
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Category
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Sub-Category
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Status
                        </th>
                        {/* <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Date Assigned
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900 border-b border-gray-200">
                          Date Completed
                        </th> */}
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedChecklists.map((checklist, index) => (
                        <tr
                          key={checklist._id || index}
                          className="border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4">
                            <button className="text-blue-600 hover:text-blue-800 hover:underline font-medium">
                              {checklist.name || `Checklist ${index + 1}`}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-gray-700">
                            {checklist.category || "General"}
                          </td>
                          <td className="py-3 px-4 text-gray-700">
                            {checklist.subcategory || "Default"}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                                checklist.status
                              )}`}
                            >
                              {checklist.status || "Pending"}
                            </span>
                          </td>
                          {/* <td className="py-3 px-4 text-gray-600">
                            {formatDate(checklist.dateAssigned)}
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            {formatDate(checklist.dateCompleted)}
                          </td> */}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden p-4 sm:p-6">
                <div className="space-y-4">
                  {paginatedChecklists.map((checklist, index) => (
                    <div
                      key={checklist._id || index}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <button className="text-blue-600 hover:text-blue-800 hover:underline font-medium text-left">
                            {checklist.name || `Checklist ${index + 1}`}
                          </button>
                          <p className="text-sm text-gray-600 mt-1">
                            {checklist.category || "General"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {checklist.subCategory || "Default"}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                            checklist.status
                          )}`}
                        >
                          {checklist.status || "Pending"}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Date Assigned:</span>
                          <p className="text-gray-700">
                            {formatDate(checklist.dateAssigned)}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Date Completed:</span>
                          <p className="text-gray-700">
                            {formatDate(checklist.dateCompleted)}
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
              <div className="text-gray-500 mb-2">No checklists assigned</div>
              <p className="text-sm text-gray-400">
                There are no checklists assigned to this floor layout yet.
              </p>
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        {checklists.length > itemsPerPage && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex-shrink-0">
            <div className="flex items-center justify-between">
              {/* Pagination info */}
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1} to{" "}
                {Math.min(startIndex + itemsPerPage, checklists.length)} of{" "}
                {checklists.length} entries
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

export default ChecklistModal;
