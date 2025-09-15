// import { createContext, useState, useEffect, useContext } from "react";
// import { authApi } from "../api/axiosConfig";

// export const UserMilestoneContext = createContext({});

// const MilestoneContext = ({ children }) => {
//   const [milestoneData, setMilestoneData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [totalCount, setTotalCount] = useState(0);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("active");
//   const [searchLoading, setSearchLoading] = useState(false);

//   const fetchMilestoneData = async (isSearch = false) => {
//     try {
//       if (isSearch) {
//         setSearchLoading(true);
//       } else {
//         setLoading(true);
//       }

//       const params = {
//         page: currentPage,
//         limit: itemsPerPage,
//       };

//       // Add search term if provided
//       if (searchTerm) {
//         params.search = searchTerm;
//       }

//       // Add status filter if not "all"
//       if (statusFilter !== "all") {
//         params.status = statusFilter;
//       }

//       const response = await authApi.get(`client/milestone/index`, { params });
//       setMilestoneData(response?.data?.data || []);
//       setTotalPages(response?.data?.pagination?.totalPages || 0);
//       setTotalCount(response?.data?.pagination?.total || 0);
//     } catch (err) {
//       setError(err.message);
//       console.error("Error fetching milestones:", err);
//     } finally {
//       if (isSearch) {
//         setSearchLoading(false);
//       } else {
//         setLoading(false);
//       }
//     }
//   };

//   const addMilestone = async (data) => {
//     try {
//       setLoading(true);
//       const response = await authApi.post("client/milestone/store", data);
//       await fetchMilestoneData();
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateMilestone = async (id, data) => {
//     try {
//       setLoading(true);
//       const response = await authApi.put(`client/milestone/update/${id}`, data);
//       await fetchMilestoneData();
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteMilestone = async (id) => {
//     try {
//       setLoading(true);
//       const response = await authApi.delete(`client/milestone/delete/${id}`);
//       await fetchMilestoneData();
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleStatus = async (id) => {
//     try {
//       setLoading(true);
//       const response = await authApi.patch(
//         `client/milestone/toggle-status/${id}`
//       );
//       await fetchMilestoneData();
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [statusFilter]);

//   // Fetch data when dependencies change
//   useEffect(() => {
//     if (searchTerm !== "" || statusFilter !== "all") {
//       fetchMilestoneData(true); // search loader
//     } else {
//       fetchMilestoneData(false); // normal loader
//     }
//   }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

//   const value = {
//     milestoneData,
//     loading,
//     error,
//     fetchMilestoneData,
//     addMilestone,
//     updateMilestone,
//     deleteMilestone,
//     toggleStatus,
//     itemsPerPage,
//     currentPage,
//     totalPages,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     totalCount,
//     searchTerm,
//     setSearchTerm,
//     statusFilter,
//     setStatusFilter,
//     searchLoading,
//   };

//   return (
//     <UserMilestoneContext.Provider value={value}>
//       {children}
//     </UserMilestoneContext.Provider>
//   );
// };

// export const useMilestoneContext = () => {
//   return useContext(UserMilestoneContext);
// };

// export default MilestoneContext;

import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";
import { useAuth } from "./AuthContext";

export const MilestoneContext = createContext({});

const MilestoneContextProvider = ({ children }) => {
  const [milestoneData, setMilestoneData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  // Dropdown data states
  const [projects, setProjects] = useState([]);
  const [locations, setLocations] = useState([]);
  const [subLocations, setSubLocations] = useState([]);
  const [activities, setActivities] = useState([]);
  const [contractors, setContractors] = useState([]);
  const { user } = useAuth();
  const companyId = user?.companyId?._id;
  const fetchMilestoneData = async (isSearch = false) => {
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

      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await authApi.get(`client/milestone/index`, {
        params,
      });

      setMilestoneData(response?.data || []);
      setTotalPages(response?.pagination?.totalPages || 0);
      setTotalCount(response?.pagination?.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };
  console.log({ projects });

  // Fetch projects
  const fetchProjects = async () => {
    try {
      //const response = await authApi.get(`client/project/index`);
      const response = await authApi.get(`common/project-detail/${companyId}`);
      setProjects(response?.data || []);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  // Fetch locations based on project
  const fetchLocations = async (projectId) => {
    try {
      const response = await authApi.get(
        `common/project-config-detail/${projectId}`
      );
      setLocations(response?.data || []);
      setSubLocations([]); // Reset sub locations
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  };

  // Fetch sub locations based on location
  const fetchSubLocations = async (projectConfigDetailId) => {
    try {
      const response = await authApi.get(
        `common/project-structure-detail/${projectConfigDetailId}`
      );
      setSubLocations(response?.data || []);
    } catch (err) {
      console.error("Error fetching sub locations:", err);
    }
  };

  // Fetch activities
  const fetchActivities = async () => {
    try {
      const response = await authApi.get(`common/activity`);
      setActivities(response?.data || []);
    } catch (err) {
      console.error("Error fetching activities:", err);
    }
  };

  // Fetch contractors based on project
  const fetchContractors = async (projectId) => {
    try {
      const response = await authApi.get(
        `client/user/getAllContractor?projectId=${projectId}`
      );
      setContractors(response?.data || []);
    } catch (err) {
      console.error("Error fetching contractors:", err);
    }
  };

  const addMilestone = async (data) => {
    try {
      setLoading(true);
      const response = await authApi.post("client/milestone/store", data);
      await fetchMilestoneData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateMilestone = async (id, data) => {
    try {
      setLoading(true);
      const response = await authApi.put(`client/milestone/update/${id}`, data);
      await fetchMilestoneData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteMilestone = async (id) => {
    try {
      setLoading(true);
      const response = await authApi.delete(`client/milestone/delete/${id}`);
      await fetchMilestoneData();
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchProjects();
    fetchActivities();
  }, []);

  useEffect(() => {
    if (searchTerm !== "") {
      fetchMilestoneData(true); // search loader
    } else {
      fetchMilestoneData(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm]);

  const value = {
    milestoneData,
    loading,
    searchLoading,
    error,
    fetchMilestoneData,
    addMilestone,
    updateMilestone,
    deleteMilestone,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    totalCount,
    searchTerm,
    setSearchTerm,
    // Dropdown data
    projects,
    locations,
    subLocations,
    activities,
    contractors,
    // Dropdown methods
    fetchProjects,
    fetchLocations,
    fetchSubLocations,
    fetchActivities,
    fetchContractors,
  };

  return (
    <MilestoneContext.Provider value={value}>
      {children}
    </MilestoneContext.Provider>
  );
};

export const useMilestoneContext = () => {
  return useContext(MilestoneContext);
};

export default MilestoneContextProvider;
