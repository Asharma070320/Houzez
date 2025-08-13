import { useState, useMemo, useEffect } from "react";
import { usePropertyContext } from "../contexts/PropertyContext";

const useProperties = () => {
  const {
    properties,
    loading,
    error,
    setLoading,
    fetchProperties,
    setError,
    addProperty,
    updateProperty,
    deleteProperty,
    togglePropertyStatus,
    getPropertyById,
  } = usePropertyContext();

  // UI State
  const [activeTab, setActiveTab] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Mapped Properties (UI shape)
  const mappedProperties = useMemo(() => {
    return properties.map((item) => ({
      id: item._id || item.id,
      propertyName: item.propertyName || item.name,
      company: item.company,
      locationCode: item.locationCode,
      timeZone: item.timeZone,
      fullAddress: item.fullAddress,
      postcode: item.postcode,
      latitude: item.latitude,
      longitude: item.longitude,
      city: item.city,
      state: item.state,
      country: item.country,
      numberOfUsers: item.numberOfUsers || 0,
      registeredDate: item.createdAt
        ? new Date(item.createdAt).toLocaleDateString("en-GB")
        : new Date().toLocaleDateString("en-GB"),
      isActive: item.status === "active" || item.isActive === true,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [properties]);

  // Filtering
  const filteredProperties = useMemo(() => {
    return mappedProperties.filter((property) => {
      const matchesTab =
        activeTab === "Active" ? property.isActive : !property.isActive;
      const matchesSearch =
        property.propertyName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        property.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.fullAddress?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [mappedProperties, activeTab, searchTerm]);

  // Pagination calculations
  const totalCount = filteredProperties.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, itemsPerPage]);

  const activeCount = mappedProperties.filter((prop) => prop.isActive).length;
  const inactiveCount = mappedProperties.filter(
    (prop) => !prop.isActive
  ).length;

  // Modal operations
  const openAddModal = () => {
    setEditingProperty(null);
    setIsModalOpen(true);
  };

  const openEditModal = async (propertyId) => {
    try {
      setLoading(true);
      const result = await getPropertyById(propertyId);

      if (result.success) {
        setEditingProperty(result.data);
        setIsModalOpen(true);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProperty(null);
  };

  // CRUD Operations
  const handleSave = async (propertyData) => {
    try {
      setLoading(true);
      setError(null);

      const result = editingProperty
        ? await updateProperty(
            editingProperty.id || editingProperty._id,
            propertyData
          )
        : await addProperty(propertyData);

      if (result.success) {
        closeModal();
        return {
          success: true,
          message: editingProperty
            ? "Property updated successfully"
            : "Property added successfully",
        };
      } else {
        setError(result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      try {
        setLoading(true);
        const result = await deleteProperty(id);

        if (result.success) {
          return { success: true, message: "Property deleted successfully" };
        } else {
          setError(result.error);
          return { success: false, error: result.error };
        }
      } catch (err) {
        setError(err.message);
        return { success: false, error: err.message };
      } finally {
        setLoading(false);
      }
    }
    return { success: false, cancelled: true };
  };

  const handleToggleStatus = async (id) => {
    try {
      setLoading(true);
      const result = await togglePropertyStatus(id);

      if (result.success) {
        return {
          success: true,
          message: "Property status updated successfully",
        };
      } else {
        setError(result.error);
        return { success: false, error: result.error };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Search and filter handlers
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to first page on tab change
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); // Reset to first page
  };

  return {
    // State
    activeTab,
    searchTerm,
    isModalOpen,
    editingProperty,
    loading,
    error,
    currentPage,
    itemsPerPage,

    // Computed values
    properties: paginatedProperties, // Return paginated results
    allProperties: mappedProperties, // Return all mapped properties
    filteredProperties,
    totalCount,
    totalPages,
    activeCount,
    inactiveCount,

    // State setters
    setActiveTab: handleTabChange,
    setSearchTerm: handleSearchChange,
    setCurrentPage: handlePageChange,
    setItemsPerPage: handleItemsPerPageChange,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,

    // CRUD operations
    handleSave,
    handleDelete,
    handleToggleStatus,

    // Utility functions
    clearError: () => setError(null),
    refreshProperties: () => fetchProperties(),
  };
};

export default useProperties;
