// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";

// export const UserUserContext = createContext({});

// const UserContext = ({ children }) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [totalPages, setTotalPages] = useState(0);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [total, setTotal] = useState(0);

//   // Fetch users with enhanced error handling
//   const fetchUsers = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.get(
//         `user/index?page=${currentPage}&limit=${itemsPerPage}`
//       );
//       const users = res.data || [];

//       // Set pagination data if available
//       if (res.pagination) {
//         setTotalPages(res.pagination.totalPages);
//         setTotal(res.pagination.total);
//       }

//       // Normalize user data to ensure consistent status handling
//       const normalizedUsers = users.map((user) => ({
//         ...user,
//         isActive: user.status === "active" || user.isActive === true,
//         status: user.status || (user.isActive ? "active" : "inactive"),
//       }));

//       setData(normalizedUsers);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to fetch users";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [currentPage, itemsPerPage]);

//   const toggleStatus = async (id) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.patch(`user/toggle-status/${id}`);

//       await fetchUsers(); // refresh after update
//       return { success: true, data: res.data };
//     } catch (err) {
//       console.error("Error toggling user status:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to toggle user status";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------- USER CRUD ----------
//   const updateUser = async (id, userData) => {
//     try {
//       setError(null);

//       const response = await authApi.put(`user/update/${id}`, userData);

//       console.log("User updated successfully:", response.data);
//       await fetchUsers(); // refresh after update
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error updating user:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to update user";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const deleteUser = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.delete(`user/delete/${id}`);
//       console.log("User deleted successfully:", response.data);
//       await fetchUsers(); // refresh after delete
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error deleting user:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to delete user";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Get single user for editing
//   const getUser = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.get(`user/edit/${id}`);
//       const user = response.data.data;

//       // Normalize the user data
//       const normalizedUser = {
//         ...user,
//         isActive: user.status === "active" || user.isActive === true,
//         status: user.status || (user.isActive ? "active" : "inactive"),
//       };

//       return { success: true, data: normalizedUser };
//     } catch (err) {
//       console.error("Error fetching user:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to fetch user";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async () => {
//     await fetchUsers();
//   };

//   const values = {
//     // Data structure
//     data: {
//       users: data,
//     },

//     // Also provide direct access for backward compatibility
//     users: data,

//     // State
//     loading,
//     error,

//     // Fetch functions
//     fetchUsers,
//     retryFetch,

//     // User CRUD
//     updateUser,
//     deleteUser,
//     getUser,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,
//     currentPage,
//     totalPages,
//     itemsPerPage,
//     total,
//     toggleStatus,

//     // Utility functions
//     setLoading,
//     setError,
//     clearError,
//   };

//   return (
//     <UserUserContext.Provider value={values}>
//       {children}
//     </UserUserContext.Provider>
//   );
// };

// export const GetUserCtx = () => useContext(UserUserContext);

// export default UserContext;


import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const UserUserContext = createContext({});

const UserContext = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
//
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchLoading, setSearchLoading] = useState(false);
  

  // Fetch users with enhanced error handling
  const fetchUsers = async (isSearch = false) => {
    // setLoading(true);
    // setError(null);
    //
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
      //
      const res = await authApi.get(
        `user/index`,{params}
      );
      const users = res.data || [];

      // Set pagination data if available
      if (res.pagination) {
        setTotalPages(res.pagination.totalPages);
        setTotal(res.pagination.total);
      }

      // Normalize user data to ensure consistent status handling
      const normalizedUsers = users.map((user) => ({
        ...user,
        isActive: user.status === "active" || user.isActive === true,
        status: user.status || (user.isActive ? "active" : "inactive"),
      }));

      setData(normalizedUsers);
    } catch (err) {
      console.error("Error fetching users:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch users";
      setError(errorMessage);
    } finally {
      //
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
  

  // useEffect(() => {
  //   fetchUsers();
  // }, [currentPage, itemsPerPage]);

  //
    useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all") {
      fetchUsers(true); // search loader
    } else {
      fetchUsers(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);



  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`user/toggle-status/${id}`);

      await fetchUsers(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling user status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to toggle user status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // ---------- USER CRUD ----------

  // Create new user
  const createUser = async (userData) => {
    try {
      setError(null);

      const response = await authApi.post(`user/store`, userData);

      console.log("User created successfully:", response.data);
      await fetchUsers(); // refresh after create
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error creating user:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to create user";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateUser = async (id, userData) => {
    try {
      setError(null);

      const response = await authApi.put(`user/update/${id}`, userData);

      console.log("User updated successfully:", response.data);
      await fetchUsers(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating user:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to update user";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const deleteUser = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`user/delete/${id}`);
      console.log("User deleted successfully:", response.data);
      await fetchUsers(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting user:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to delete user";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single user for editing
  const getUser = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`user/edit/${id}`);
      const user = response.data.data;

      // Normalize the user data
      const normalizedUser = {
        ...user,
        isActive: user.status === "active" || user.isActive === true,
        status: user.status || (user.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedUser };
    } catch (err) {
      console.error("Error fetching user:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to fetch user";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchUsers();
  };

  const values = {
    // Data structure
    data: {
      users: data,
    },

    // Also provide direct access for backward compatibility
    users: data,

    // State
    loading,
    error,

    // Fetch functions
    fetchUsers,
    retryFetch,

    // User CRUD
    createUser,
    updateUser,
    deleteUser,
    getUser,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    currentPage,
    totalPages,
    itemsPerPage,
    total,
    toggleStatus,

    // Utility functions
    setLoading,
    setError,
    clearError,
    searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  };

  return (
    <UserUserContext.Provider value={values}>
      {children}
    </UserUserContext.Provider>
  );
};

export const GetUserCtx = () => useContext(UserUserContext);

export default UserContext;
