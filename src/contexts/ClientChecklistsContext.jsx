import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { useParams } from "react-router-dom";

export const UserClientChecklists = createContext({});

const ClientChecklistsContext = ({ children }) => {
  const { projectId } = useParams();
  console.log({projectId},"000 - ProjectId from useParams");
  const [clientChecklistsData, setClientChecklistsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  const fetchClientChecklistsData = async (isSearch = false) => {
    console.log("fetchClientChecklistsData called with:", { projectId, isSearch });
    
    if (!projectId) {
      console.warn("No projectId found, skipping API call");
      return;
    }
    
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

      // Add milestone filter if selected
      if (selectedMilestone) {
        params.milestone = selectedMilestone;
      }

      // Add location filter if selected
      if (selectedLocation) {
        params.location = selectedLocation;
      }

      console.log("API Request params:", params);
      console.log("API URL:", `client/report/assignedChecklist/${projectId}`);

      // ISSUE 1: You're not using the params in the API call
      // Change this line to include params
      const response = await authApi.get(`client/report/assignedChecklist/${projectId}`, { 
        params 
      });
      
      console.log("API Response:", response);
      console.log("Response data:", response?.data);
      console.log("Response status:", response?.status);
      
      // Check if response structure is as expected
      if (response?.success) {
        console.log("Setting clientChecklistsData to:", response?.data || []);
        setClientChecklistsData(response?.data || []);
        setTotalPages(response?.pagination?.totalPages || 0);
        setTotalCount(response?.pagination?.total || 0);
      } else {
        console.warn("Response data is undefined");
      }
      
    } catch (err) {
      console.error("Error fetching client checklists:", err);
      console.error("Error details:", {
        message: err.message,
        response: err.response,
        status: err.response?.status,
        data: err.response?.data
      });
      setError(err.message);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  // Reset to first page when filters change
  useEffect(() => {
    console.log("Filter changed, resetting to page 1");
    setCurrentPage(1);
  }, [statusFilter, selectedMilestone, selectedLocation]);

  // ISSUE 2: Better dependency management
  useEffect(() => {
    console.log("useEffect triggered with:", {
      projectId,
      currentPage,
      itemsPerPage,
      searchTerm,
      statusFilter,
      selectedMilestone,
      selectedLocation
    });

    if (projectId) {
    //   if (searchTerm !== "" || statusFilter !== "all" || selectedMilestone || selectedLocation) {
    //     console.log("Fetching with search loader");
        fetchClientChecklistsData(true); // search loader
    //   } else {
    //     console.log("Fetching with normal loader");
    //     fetchClientChecklistsData(false); // normal loader
    //   }
    } else {
      console.warn("No projectId available in useEffect");
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter, selectedMilestone, selectedLocation, projectId]);

  // Update checklist status
  const updateChecklistStatus = async (checklistId, status, progress = 0) => {
    setLoading(true);
    setError(null);
    try {
      console.log("Updating checklist status:", { checklistId, status, progress });
      const res = await authApi.patch(
        `client/checklist/update-status/${checklistId}`,
        { status, progress }
      );
      console.log("Status update response:", res.data);
      await fetchClientChecklistsData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error updating checklist status:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update checklist progress
  const updateChecklistProgress = async (checklistId, progress) => {
    setLoading(true);
    setError(null);
    try {
      console.log("Updating checklist progress:", { checklistId, progress });
      const res = await authApi.patch(
        `client/checklist/update-progress/${checklistId}`,
        { progress }
      );
      console.log("Progress update response:", res.data);
      await fetchClientChecklistsData(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error updating checklist progress:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Add new checklist
  const addChecklist = async (data) => {
    try {
      setLoading(true);
      console.log("Adding checklist:", { ...data, projectId });
      const response = await authApi.post(`client/checklist/store`, {
        ...data,
        projectId
      });
      console.log("Add checklist response:", response.data);
      await fetchClientChecklistsData();
      return response.data;
    } catch (err) {
      console.error("Error adding checklist:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update checklist
  const updateChecklist = async (id, data) => {
    try {
      setLoading(true);
      console.log("Updating checklist:", { id, data });
      const response = await authApi.put(
        `client/checklist/update/${id}`,
        data
      );
      console.log("Update checklist response:", response.data);
      await fetchClientChecklistsData();
      return response.data;
    } catch (err) {
      console.error("Error updating checklist:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete checklist
  const deleteChecklist = async (id) => {
    try {
      setLoading(true);
      console.log("Deleting checklist:", id);
      const response = await authApi.delete(
        `client/checklist/delete/${id}`
      );
      console.log("Delete checklist response:", response.data);
      await fetchClientChecklistsData();
      return response.data;
    } catch (err) {
      console.error("Error deleting checklist:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Save milestone (bulk save functionality)
  const saveMilestone = async (milestoneData) => {
    try {
      setLoading(true);
      console.log("Saving milestone:", milestoneData);
      const response = await authApi.post(
        `client/milestone/save/${projectId}`,
        milestoneData
      );
      console.log("Save milestone response:", response.data);
      await fetchClientChecklistsData();
      return response.data;
    } catch (err) {
      console.error("Error saving milestone:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    projectId,
    clientChecklistsData,
    loading,
    searchLoading,
    error,
    fetchClientChecklistsData,
    addChecklist,
    updateChecklist,
    deleteChecklist,
    updateChecklistStatus,
    updateChecklistProgress,
    saveMilestone,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    selectedMilestone,
    setSelectedMilestone,
    selectedLocation,
    setSelectedLocation,
  };

  return (
    <UserClientChecklists.Provider value={value}>
      {children}
    </UserClientChecklists.Provider>
  );
};

export const ClientChecklistsCtx = () => {
  const ctx = useContext(UserClientChecklists);
  return ctx;
};

export default ClientChecklistsContext;