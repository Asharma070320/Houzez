import { useState, useMemo, useEffect } from "react";
import { authApi } from "../api/axiosConfig";
import { toast } from "react-hot-toast";

const useProjectComponents = (projectId) => {
  // Data state
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // UI State
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState(null);
  const [isFloorModalOpen, setIsFloorModalOpen] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modal data
  const [modalData, setModalData] = useState({
    name: "",
  });

  const [floorModalData, setFloorModalData] = useState({
    id: null,
    name: "",
    floorCount: 1,
  });

  // API Functions
  const fetchComponents = async () => {
    if (!projectId) return;

    setLoading(true);
    setError(null);
    try {
      const response = await authApi.get(
        `client/project/${projectId}/components`
      );
      if (response.success) {
        setComponents(response.data || []);
      } else {
        setError("Failed to fetch components");
      }
    } catch (err) {
      console.error("Error fetching components:", err);
      setError(err.response?.data?.message || "Failed to fetch components");
    } finally {
      setLoading(false);
    }
  };

  const addComponent = async (componentData) => {
    try {
      setLoading(true);
      const response = await authApi.post(
        `client/project/${projectId}/components`,
        componentData
      );
      if (response.success) {
        await fetchComponents(); // Refresh the list
        return { success: true, data: response.data };
      }
      return { success: false, error: "Failed to add component" };
    } catch (err) {
      console.error("Error adding component:", err);
      return {
        success: false,
        error: err.response?.data?.message || "Failed to add component",
      };
    } finally {
      setLoading(false);
    }
  };

  const updateComponentFloors = async (componentId, floorData) => {
    try {
      setLoading(true);
      const response = await authApi.put(
        `client/project/${projectId}/components/${componentId}/floors`,
        floorData
      );
      if (response.success) {
        await fetchComponents(); // Refresh the list
        return { success: true, data: response.data };
      }
      return { success: false, error: "Failed to update component floors" };
    } catch (err) {
      console.error("Error updating component floors:", err);
      return {
        success: false,
        error:
          err.response?.data?.message || "Failed to update component floors",
      };
    } finally {
      setLoading(false);
    }
  };

  const deleteComponent = async (componentId) => {
    try {
      setLoading(true);
      const response = await authApi.delete(
        `client/project/${projectId}/components/${componentId}`
      );
      if (response.success) {
        await fetchComponents(); // Refresh the list
        return { success: true };
      }
      return { success: false, error: "Failed to delete component" };
    } catch (err) {
      console.error("Error deleting component:", err);
      return {
        success: false,
        error: err.response?.data?.message || "Failed to delete component",
      };
    } finally {
      setLoading(false);
    }
  };

  // Fetch components on component mount or projectId change
  useEffect(() => {
    fetchComponents();
  }, [projectId]);

  // Mapped Components with UI shape
  const mappedComponents = useMemo(() => {
    return components.map((component, index) => ({
      id: component._id || component.id,
      name: component.name,
      floorCount: component.floors?.length || component.floorCount || 0,
      createdOn: component.createdAt
        ? new Date(component.createdAt).toLocaleDateString()
        : new Date().toLocaleDateString(),
      floors: component.floors || [],
    }));
  }, [components]);

  // Filtered components based on search
  const filteredComponents = useMemo(() => {
    return mappedComponents.filter((component) =>
      component.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [mappedComponents, searchTerm]);

  // Pagination calculations
  const totalCount = filteredComponents.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedComponents = filteredComponents.slice(startIndex, endIndex);

  // Reset to first page when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  // Modal operations
  const openAddModal = () => {
    setEditingComponent(null);
    setModalData({ name: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (component) => {
    setEditingComponent(component);
    setModalData({ name: component.name });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingComponent(null);
    setModalData({ name: "" });
  };

  const openFloorModal = (component) => {
    setFloorModalData({
      id: component.id,
      name: component.name,
      floorCount: component.floorCount || 1,
    });
    setIsFloorModalOpen(true);
  };

  const closeFloorModal = () => {
    setIsFloorModalOpen(false);
    setFloorModalData({
      id: null,
      name: "",
      floorCount: 1,
    });
  };

  // CRUD operations
  const handleSave = async () => {
    if (!modalData.name.trim()) {
      toast.error("Component name is required");
      return;
    }

    try {
      const componentData = {
        name: modalData.name.trim(),
        projectId: projectId,
      };

      const result = await addComponent(componentData);

      if (result.success) {
        closeModal();
        toast.success("Component added successfully");
      } else {
        toast.error(result.error || "Failed to add component");
      }
    } catch (err) {
      console.error("Error saving component:", err);
      toast.error("Failed to save component");
    }
  };

  const handleFloorSave = async (onNavigateToLayouts) => {
    if (!floorModalData.floorCount || floorModalData.floorCount < 1) {
      toast.error("Please enter a valid number of floors");
      return;
    }

    try {
      const floorData = {
        floorCount: floorModalData.floorCount,
      };

      const result = await updateComponentFloors(floorModalData.id, floorData);

      if (result.success) {
        closeFloorModal();
        toast.success(`${floorModalData.floorCount} floors added successfully`);

        // Navigate to layouts page with components as props
        if (onNavigateToLayouts) {
          onNavigateToLayouts(mappedComponents);
        }
      } else {
        toast.error(result.error || "Failed to update floors");
      }
    } catch (err) {
      console.error("Error saving floors:", err);
      toast.error("Failed to save floors");
    }
  };

  const handleDelete = async (componentId) => {
    const component = mappedComponents.find((comp) => comp.id === componentId);
    if (!component) {
      toast.error("Component not found");
      return;
    }

    if (
      window.confirm(`Are you sure you want to delete "${component.name}"?`)
    ) {
      try {
        const result = await deleteComponent(componentId);

        if (result.success) {
          toast.success("Component deleted successfully");
          // Adjust pagination if needed
          const newTotalCount = mappedComponents.length - 1;
          const newTotalPages = Math.ceil(newTotalCount / itemsPerPage);
          if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(newTotalPages);
          }
        } else {
          toast.error(result.error || "Failed to delete component");
        }
      } catch (err) {
        console.error("Error deleting component:", err);
        toast.error("Failed to delete component");
      }
    }
  };

  // Modal data handlers
  const updateModalData = (field, value) => {
    setModalData((prev) => ({ ...prev, [field]: value }));
  };

  const updateFloorModalData = (field, value) => {
    setFloorModalData((prev) => ({ ...prev, [field]: value }));
  };

  // Pagination helpers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return {
    // State
    searchTerm,
    isModalOpen,
    editingComponent,
    modalData,
    loading,
    error,
    currentPage,
    itemsPerPage,
    isFloorModalOpen,
    floorModalData,

    // Computed values
    filteredComponents: paginatedComponents,
    totalCount,
    totalPages,
    allComponents: mappedComponents,

    // State setters
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,

    // Modal operations
    openAddModal,
    openEditModal,
    closeModal,
    openFloorModal,
    closeFloorModal,

    // CRUD operations
    handleSave,
    handleDelete,
    handleFloorSave,

    // Modal data handlers
    updateModalData,
    updateFloorModalData,

    // Pagination helpers
    goToPage,

    // API functions
    fetchComponents,
    addComponent,
    updateComponentFloors,
    deleteComponent,
  };
};

export default useProjectComponents;
