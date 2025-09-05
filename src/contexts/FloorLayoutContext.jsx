import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const FloorLayoutContext = createContext({});

const FloorLayoutContextProvider = ({ children }) => {
  const [data, setData] = useState({ floorLayouts: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [checklists, setChecklists] = useState(null);
  //
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);

  // Pagination state
  const [itemsPerPage, setItemsPerPage] = useState(10);
  // Fetch floor layouts
  const fetchFloorLayouts = async (isSearch = false) => {
    // setLoading(true);
    // setError(null);
    try {
      if (isSearch) {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }

      const params = {
        page: currentPage,
        limit: itemsPerPage,
      };

      // Add search term if provided
      if (searchTerm) {
        params.search = searchTerm;
      }

      // Add status filter if not "all"
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }
      const res = await authApi.get(`floor-layout-component/index`, { params });
      // console.log("floor layouts are ", res.data);
      if (res?.success || res?.data?.success) {
        // Handle both direct success and nested success response
        const layoutsData = res.data?.data || res.data || [];
        setData({ floorLayouts: layoutsData });
        setTotalPages(res.pagination.totalPages);
        setTotal(res?.pagination?.total);

        // console.log("Floor layouts fetched:", layoutsData);
      }
    } catch (err) {
      console.error("Error fetching floor layouts:", err);
      setError(err.message);
      // Set mock data for development
      // setData({
      //   floorLayouts: [
      //     {
      //       _id: "1",
      //       name: "Ground Floor",
      //       type: "residential",
      //       description: "Main entrance and reception area",
      //       status: true,
      //       checklist_ids: [
      //         {
      //           _id: "checklist1",
      //           name: "Safety Checklist",
      //           category: "Safety",
      //           subcategory: "Fire Safety",
      //           status: "active",
      //           qmsType: "ncr",
      //           items: [
      //             {
      //               type: "text",
      //               label: "Check smoke detectors",
      //               required: true,
      //             },
      //             {
      //               type: "checkbox",
      //               label: "Fire extinguisher present",
      //               required: true,
      //             },
      //           ],
      //           createdAt: "2024-01-15T10:00:00Z",
      //           updatedAt: "2024-01-15T10:00:00Z",
      //         },
      //       ],
      //       image: null,
      //       createdAt: "2024-01-15T10:00:00Z",
      //       updatedAt: "2024-01-15T10:00:00Z",
      //     },
      //     {
      //       _id: "2",
      //       name: "First Floor",
      //       type: "commercial",
      //       description: "Office spaces and meeting rooms",
      //       status: true,
      //       checklist_ids: [
      //         {
      //           _id: "checklist2",
      //           name: "Maintenance Checklist",
      //           category: "Maintenance",
      //           subcategory: "Regular Maintenance",
      //           status: "inactive",
      //           qmsType: "audit",
      //           items: [
      //             {
      //               type: "textarea",
      //               label: "Maintenance notes",
      //               required: false,
      //             },
      //             { type: "date", label: "Next service date", required: true },
      //           ],
      //           createdAt: "2024-01-16T10:00:00Z",
      //           updatedAt: "2024-01-16T10:00:00Z",
      //         },
      //       ],
      //       image: null,
      //       createdAt: "2024-01-15T11:00:00Z",
      //       updatedAt: "2024-01-15T11:00:00Z",
      //     },
      //     {
      //       _id: "3",
      //       name: "Basement",
      //       type: "industrial",
      //       description: "Storage and maintenance area",
      //       status: false,
      //       checklist_ids: [],
      //       image: null,
      //       createdAt: "2024-01-15T09:00:00Z",
      //       updatedAt: "2024-01-15T09:00:00Z",
      //     },
      //   ],
      // });
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  //
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  //
  useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all") {
      fetchFloorLayouts(true); // search loader
    } else {
      fetchFloorLayouts(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

  // useEffect(() => {
  //   fetchFloorLayouts();
  // }, [currentPage, itemsPerPage]);

  // Add floor layout
  const addFloorLayout = async (layoutData) => {
    setLoading(true);
    try {
      // Remove FormData and send as regular JSON
      const res = await authApi.post(
        "floor-layout-component/store",
        layoutData
      );

      if (res?.success || res?.data?.success) {
        await fetchFloorLayouts();
        return {
          success: true,
          message: res.data?.message || "Added successfully",
        };
      } else {
        return { success: false, error: "Failed to add floor layout" };
      }
    } catch (err) {
      console.error("Error adding floor layout:", err);
      return {
        success: false,
        error: err.response?.data?.message || err.message,
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchChecklists = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.get("common/checklist");

      if (res?.success || res?.data) {
        setChecklists(res?.data);
      }
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchChecklists();
  }, []);
  //toggle Active
  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(
        `floor-layout-component/toggle-status/${id}`
      );

      await fetchFloorLayouts(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling main category status:", err);
    } finally {
      setLoading(false);
    }
  };

  // Update floor layout
  const updateFloorLayout = async (id, layoutData) => {
    setLoading(true);
    try {
      // Remove FormData and send as regular JSON
      const res = await authApi.put(
        `floor-layout-component/update/${id}`,
        layoutData
      );

      if (res.data?.success || res?.success) {
        await fetchFloorLayouts();
        return { success: true, message: "Updated successfully" };
      }

      return { success: false, error: "Failed to update floor layout" };
    } catch (err) {
      console.error("Error updating floor layout:", err);
      return {
        success: false,
        error: err.response?.data?.message || err.message,
      };
    } finally {
      setLoading(false);
    }
  };
  // Delete floor layout
  const deleteFloorLayout = async (id) => {
    setLoading(true);
    try {
      await authApi.delete(`floor-layout-component/delete/${id}`);
      await fetchFloorLayouts(); // refresh after delete
      return { success: true };
    } catch (err) {
      console.error("Error deleting floor layout:", err);
      return {
        success: false,
        error: err.response?.data?.message || err.message,
      };
    } finally {
      setLoading(false);
    }
  };

  // Get floor layout for editing
  const editFloorLayout = async (id) => {
    try {
      const res = await authApi.get(`floor-layout-component/edit/${id}`);
      if (res.data?.success) {
        return { success: true, data: res.data.data };
      }
      return { success: false, error: "Failed to fetch floor layout" };
    } catch (err) {
      console.error("Error fetching floor layout for edit:", err);
      return {
        success: false,
        error: err.response?.data?.message || err.message,
      };
    }
  };

  const values = {
    data,
    loading,
    error,
    totalPages,
    currentPage,
    itemsPerPage,
    setTotalPages,
    setCurrentPage,
    setItemsPerPage,
    setLoading,
    setError,
    fetchFloorLayouts,
    addFloorLayout,
    updateFloorLayout,
    deleteFloorLayout,
    editFloorLayout,
    toggleStatus,
    total,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter, //
    searchLoading,
    checklists, //
  };

  return (
    <FloorLayoutContext.Provider value={values}>
      {children}
    </FloorLayoutContext.Provider>
  );
};

export const GetFloorLayoutCtx = () => useContext(FloorLayoutContext);

export default FloorLayoutContextProvider;
