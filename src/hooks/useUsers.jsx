import { useState, useMemo, useEffect } from "react";
import { GetUserCtx } from "../contexts/UserContext";
import { toast } from "react-hot-toast";
import { authApi } from "../api/axiosConfig";

const useUsers = () => {
  const {
    data: userData,
    loading,
    error,
    setLoading,
    setError,
    updateUser,
    createUser, // Add this method to your UserContext
    deleteUser,
    fetchUsers,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    toggleStatus,
    total,
    companyData,
    setCompanyData,
    setCompanyFilter,
    companyFilter,
    searchTerm, // Get searchTerm from context
    setSearchTerm, // Get setSearchTerm from context
    statusFilter, // Get statusFilter from context
    setStatusFilter, // Get setStatusFilter from context
    searchLoading, //
  } = GetUserCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  //const [searchTerm, setSearchTerm] = useState("");///
  const [selectedRole, setSelectedRole] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  // Mapped Users (UI shape) with proper status handling
  const users = useMemo(() => {
    return (userData?.users || []).map((item) => ({
      id: item._id || item.id,
      firstName: item.firstName || "",
      lastName: item.lastName || "",
      shortName: item.shortName || "",
      email: item.email || "",
      phone: item.phone || "",
      jobTitle: item.jobTitle || "",
      timeZone: item.timeZone || "",
      welcomeEmail: item.welcomeEmail || "no",
      deleteAuditReports: item.deleteAuditReports || "no",
      role: item.role || "",
      profile_image: item.profile_image || "",
      isEmailVerify: item.isEmailVerify || false,
      location: item.location || {},
      companyId: item.companyId || null,
      contractorId: item.contractorId || null,
      // Proper status mapping - handle both status field and isActive boolean
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [userData?.users]);

  // Get unique roles for filter dropdown
  const roles = useMemo(() => {
    const uniqueRoles = [
      ...new Set(users.map((user) => user.role).filter(Boolean)),
    ];
    return uniqueRoles.sort();
  }, [users]);

  // const company = () => {
  //   companyData.map((item, index) => {
  //     console.log("companyName:", item.companyName);

  //     setCompanyFilter(item.companyName);
  //   });
  // };
  // useEffect(() => {
  //   company();
  // }, []);
  ///
  // Enhanced filtering with proper status handling
  // const filteredUsers = useMemo(() => {
  //   return users.filter((user) => {
  //     const matchesTab =
  //       activeTab === "Active" ? user.isActive : !user.isActive;
  //     const matchesSearch =
  //       user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       user.email.toLowerCase().includes(searchTerm.toLowerCase());
  //     const matchesRole = selectedRole ? user.role === selectedRole : true;

  //     return matchesTab && matchesSearch && matchesRole;
  //   });
  // }, [users, activeTab, searchTerm, selectedRole]);

  const filteredUsers = users; //

  // Pagination calculations
  const totalCount = filteredUsers.length;

  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to first page when filters change
  //
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [activeTab, searchTerm, selectedRole, itemsPerPage]);

  //
  useEffect(() => {
    setStatusFilter(activeTab === "Active" ? "active" : "inactive");
  }, [activeTab, setStatusFilter]);

  // Calculate active/inactive counts
  const activeCount = users.filter((user) => user.isActive).length;
  const inactiveCount = users.length - activeCount;

  //  const activeCount = useMemo(() => {
  //   return users.filter((dict) => dict.status === "active").length;
  // }, [users]);

  // const inactiveCount = useMemo(() => {
  //   return users.filter((dict) => dict.status !== "active").length;
  // }, [users]);
  // Modal operations
  const openAddModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  // Enhanced CRUD operations with proper error handling and toast notifications
  const handleCreate = async (userData) => {
    if (!userData.firstName?.trim()) {
      toast.error("First name is required");
      return;
    }

    if (!userData.email?.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!userData.role) {
      toast.error("Role is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = await createUser(userData);

      if (result.success) {
        closeModal();
        toast.success("User created successfully");
        // Refresh users
        await fetchUsers();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error creating user:", err);
      toast.error("Failed to create user");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id, userData) => {
    if (!userData.firstName?.trim()) {
      toast.error("First name is required");
      return;
    }

    if (!userData.email?.trim()) {
      toast.error("Email is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = await updateUser(id, userData);

      if (result.success) {
        closeModal();
        toast.success("User updated successfully");
        // Refresh users
        await fetchUsers();
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error updating user:", err);
      toast.error("Failed to update user");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const user = users.find((usr) => usr.id === id);
    if (!user) {
      toast.error("User not found");
      return;
    }

    try {
      setLoading(true);
      const result = await deleteUser(id);

      if (result.success) {
        toast.success("User deleted successfully");
        // Refresh users
        await fetchUsers();
        // Adjust pagination if needed
        const newTotalCount = users.length - 1;
        const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } else {
        toast.error(result.error || "Failed to delete user");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error("Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id) => {
    const user = users.find((usr) => usr.id === id);
    if (!user) {
      toast.error("User not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !user.isActive;

      const result = await toggleStatus(id);

      if (result.success) {
        toast.success(
          `User ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh users
        await fetchUsers();
      } else {
        toast.error(result.error || "Failed to update user status");
      }
    } catch (err) {
      console.error("Error toggling user status:", err);
      toast.error("Failed to update user status");
    } finally {
      setLoading(false);
    }
  };

  // Pagination helpers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () =>
    setCurrentPage(Math.min(totalPages, currentPage + 1));

  // Search and filter helpers
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedRole("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm, //
    searchLoading, //
    selectedRole,
    isModalOpen,
    editingUser,
    loading,
    error,

    // Computed values
    filteredUsers,
    filteredUsers,
    totalCount,
    totalPages,
    total,
    activeCount,
    inactiveCount,
    roles,
    allUsers: users,

    // State setters
    setActiveTab,
    setSearchTerm, //
    setSelectedRole,
    currentPage,
    itemsPerPage,
    totalPages,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    companyFilter,
    setCompanyFilter,
    companyData,
    setCompanyData,
    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleCreate,
    handleUpdate,
    handleDelete,
    toggleActive,

    // Pagination helpers
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,

    // Utility functions
    clearSearch,
    resetFilters,
  };
};

export default useUsers;
