import { useState, useMemo, useEffect } from "react";
import { usePropertyContext } from "../contexts/PropertyContext";
import { GetCtx } from "../contexts/CategoryContext";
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

  // Get companies from category context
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

  // Mapped Properties with correct company name resolution
  console.log("property data", data[0]);
  const properties = useMemo(() => {
    return (data || []).map((item) => {
      return {
        id: item._id || item.id,
        name: item.name,
        company: item.companyId?.companyName || "Unknown", // Direct access from API response
        companyId: item.companyId?._id || item.companyId?.id || item.companyId,
        registeredOn: item.createdAt
          ? new Date(item.createdAt).toLocaleDateString()
          : "N/A",
        numberOfUsers: item.contributorId.length || item.userCount || 0,
        city: item.location?.city || "N/A",
        address: item.location?.address || "N/A",
        locationCode: item.locationCode || "",
        postcode: item.zipcode || "",
        latitude: item.location?.latitude || "",
        longitude: item.location?.longitude || "",
        timezone: item.timeZone || "GMT +00:00",
        projectType: item.projectType || "",
        isActive:
          item.status === "Active" ||
          item.isActive === true ||
          (item.status !== "inactive" && item.isActive !== false),
        status: item.status || (item.isActive ? "active" : "inactive"),
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      };
    });
  }, [data]);

  console.log("properties", properties);
  // Enhanced filtering with status and search
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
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
  }, [properties, activeTab, searchTerm, selectedCompany]);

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
  const activeCount = properties.filter((property) => property.isActive).length;
  const inactiveCount = properties.length - activeCount;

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
        locationCode: property.locationCode,
        timeZone: property.timezone,
        location: {
          address: property.address,
          latitude: property.latitude,
          longitude: property.longitude,
        },
        zipcode: property.postcode,
        projectType: property.projectType,
        status: newStatus ? "Active" : "Inactive",
      };

      const result = await updateProperty(id, updatedData);
      console.log(result);
      if (result.success) {
        toast.success(
          `Property ${newStatus ? "activated" : "deactivated"} successfully`
        );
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
