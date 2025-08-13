import { useState, useMemo, useEffect } from "react";
import { usePropertyContext } from "../contexts/PropertyContext";
import { GetCtx } from "../contexts/CategoryContext"; // For companies
import { toast } from "react-hot-toast";

const useProperties = () => {
  const {
    data,
    loading,
    error,
    setLoading,
    setError,
    addProperty,
    updateProperty,
    deleteProperty,
    fetchProperties,
  } = usePropertyContext();

  // Get companies from category context (assuming companies are there)
  const { data: categoryData } = GetCtx();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // User context - this should come from your auth context
  // For now, I'll simulate it - you should replace this with actual user context
  const [userInfo, setUserInfo] = useState({
    role: "superadmin", // "superadmin" or "superuser"
    companyId: null,
    companyName: "",
  });

  // Fetch properties on component mount
  useEffect(() => {
    fetchProperties();
  }, []);

  // Extract companies for dropdown
  const companies = useMemo(() => {
    return (categoryData?.companies || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
    }));
  }, [categoryData?.companies]);

  // Mapped Properties (UI shape) with proper status handling
  const properties = useMemo(() => {
    return (data || []).map((item) => ({
      id: item._id || item.id,
      name: item.name,
      company: item.company?.name || item.companyName || "Unknown",
      companyId: item.companyId?._id || item.companyId?.id || item.companyId,
      registeredOn: item.createdAt
        ? new Date(item.createdAt).toLocaleDateString()
        : "N/A",
      numberOfUsers: item.numberOfUsers || item.userCount || 0,
      city: item.city || "N/A",
      address: item.fullAddress || "N/A",
      locationCode: item.locationCode || "",
      postcode: item.postcode || "",
      latitude: item.latitude || "",
      longitude: item.longitude || "",
      timezone: item.timezone || "GMT +00:00",
      // Proper status mapping
      isActive:
        item.status === "active" ||
        item.isActive === true ||
        (item.status !== "inactive" && item.isActive !== false),
      status: item.status || (item.isActive ? "active" : "inactive"),
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [data]);

  // Filter properties based on user role
  const filteredPropertiesByRole = useMemo(() => {
    if (userInfo.role === "superadmin") {
      return properties; // Superadmin can see all properties
    } else if (userInfo.role === "superuser") {
      // Superuser can only see properties from their company
      return properties.filter(
        (property) => property.companyId === userInfo.companyId
      );
    }
    return properties;
  }, [properties, userInfo]);

  // Enhanced filtering with proper status handling
  const filteredProperties = useMemo(() => {
    return filteredPropertiesByRole.filter((property) => {
      const matchesTab =
        activeTab === "Active" ? property.isActive : !property.isActive;
      const matchesSearch = property.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCompany = selectedCompany
        ? property.companyId === selectedCompany
        : true;
      return matchesTab && matchesSearch && matchesCompany;
    });
  }, [filteredPropertiesByRole, activeTab, searchTerm, selectedCompany]);

  // Pagination calculations
  const totalCount = filteredProperties.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, selectedCompany, itemsPerPage]);

  // Calculate active/inactive counts
  const activeCount = filteredPropertiesByRole.filter(
    (property) => property.isActive
  ).length;
  const inactiveCount = filteredPropertiesByRole.length - activeCount;

  // Modal operations
  const openAddModal = () => {
    setEditingProperty(null);
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setEditingProperty(null);
  };

  // CRUD operations
  const handleDelete = async (id) => {
    const property = properties.find((prop) => prop.id === id);
    if (!property) {
      toast.error("Property not found");
      return;
    }

    if (window.confirm(`Are you sure you want to delete "${property.name}"?`)) {
      try {
        setLoading(true);
        const result = await deleteProperty(id);

        if (result.success) {
          toast.success("Property deleted successfully");
          // Refresh properties
          await fetchProperties();
          // Adjust pagination if needed
          const newTotalCount = properties.length - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete property");
        }
      } catch (err) {
        console.error("Error deleting property:", err);
        toast.error("Failed to delete property");
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleActive = async (id) => {
    const property = properties.find((prop) => prop.id === id);
    if (!property) {
      toast.error("Property not found");
      return;
    }

    try {
      setLoading(true);
      const newStatus = !property.isActive;
      const updatedData = {
        name: property.name,
        companyId: property.companyId,
        locationCode: property.locationCode,
        fullAddress: property.address,
        postcode: property.postcode,
        latitude: property.latitude,
        longitude: property.longitude,
        city: property.city,
        timezone: property.timezone,
        isActive: newStatus,
        status: newStatus ? "active" : "inactive",
        typeName: "property",
      };

      const result = await updateProperty(id, updatedData);

      if (result.success) {
        toast.success(
          `Property ${newStatus ? "activated" : "deactivated"} successfully`
        );
        // Refresh properties
        await fetchProperties();
      } else {
        toast.error(result.error || "Failed to update property status");
      }
    } catch (err) {
      console.error("Error toggling property status:", err);
      toast.error("Failed to update property status");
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
    setSelectedCompany("");
    setActiveTab("Active");
    setCurrentPage(1);
    setItemsPerPage(10);
  };

  return {
    // State
    activeTab,
    searchTerm,
    selectedCompany,
    isAddModalOpen,
    editingProperty,
    loading,
    error,
    currentPage,
    itemsPerPage,
    userInfo,

    // Computed values
    filteredProperties: paginatedProperties,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,
    companies,
    allProperties: properties,

    // State setters
    setActiveTab,
    setSearchTerm,
    setSelectedCompany,
    setCurrentPage,
    setItemsPerPage,
    setUserInfo, // For setting user context

    // Modal operations
    openAddModal,
    closeAddModal,

    // CRUD operations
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

    // Context functions
    addProperty,
    fetchProperties,
  };
};

export default useProperties;
