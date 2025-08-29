import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const MaterialContext = createContext({});

const MaterialContextProvider = ({ children }) => {
  const [materials, setMaterials] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [totalPages, setTotalPages] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total,setTotal] = useState(0);

  //
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchLoading, setSearchLoading] = useState(false);
  


  // Fetch materials with enhanced error handling
  const fetchMaterials = async (isSearch = false) => {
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
      const res = await authApi.get(
        `material/index`,{params}
      );
      setTotalPages(res.pagination.totalPages);
      setTotal(res?.pagination?.total)
      const materialsData = res.data || [];
      // console.log("materials is ", materialsData);

      setMaterials(materialsData);
    } catch (err) {
      console.error("Error fetching materials:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch materials";
      setError(errorMessage);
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
      fetchMaterials(true); // search loader
    } else {
      fetchMaterials(false); // normal loader
    }
  }, [itemsPerPage, currentPage, searchTerm, statusFilter]);



  // Fetch categories for dropdown
  const fetchCategories = async () => {
    try {
      const res = await authApi.get("category/index");

      const categoriesData = res.data || [];
      setCategories(categoriesData);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  // Fetch subcategories for dropdown
  const fetchSubCategories = async () => {
    try {
      const res = await authApi.get("sub-category/index");
      const subCategoriesData = res.data || [];
      setSubCategories(subCategoriesData);
      // console.log("subCategor",subCategories);
    } catch (err) {
      console.error("Error fetching subcategories:", err);
    }
  };

  // Fetch checklists for dropdown
  const fetchChecklists = async () => {
    try {
      const res = await authApi.get("common/checklist");
      const checklistsData = res.data || [];
      setChecklists(checklistsData);
    } catch (err) {
      console.error("Error fetching checklists:", err);
    }
  };

  useEffect(() => {
    fetchMaterials();
    fetchCategories();
    fetchSubCategories();
    fetchChecklists();
  }, [currentPage, itemsPerPage]);

  // Add material
  const addMaterial = async (materialData) => {
    try {
      setError(null);
      // console.log("materialData", materialData);

      const payload = {
        categoryId: materialData.categoryId,
        subcategoryId: materialData.subcategoryId,
        name: materialData.name?.trim() || "",
        description: materialData.description?.trim() || "",
        checklistId: materialData.checklistId,
        // Handle status properly - convert boolean to string
        // status:
        //   materialData.isActive !== undefined
        //     ? materialData.isActive
        //       ? "active"
        //       : "inactive"
        //     : materialData.status || "active",
        materialsAndType: materialData.materialsAndType, // Add this line
      };

      const response = await authApi.post("material/store", payload);

      console.log("Material added successfully:", response.data);
      await fetchMaterials(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding material:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add material";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Update material
  const updateMaterial = async (id, materialData) => {
    try {
      setError(null);

      const payload = {
        categoryId: materialData.categoryId,
        subcategoryId: materialData.subcategoryId,
        name: materialData.name?.trim() || "",
        description: materialData.description?.trim() || "",
        checklistId: materialData.checklistId,
        // Handle status properly - convert boolean to string
        // status:
        //   materialData.isActive !== undefined
        //     ? materialData.isActive
        //       ? "active"
        //       : "inactive"
        //     : materialData.status || "active",
        materialsAndType: materialData.materialsAndType, // Add this line
      };

      const response = await authApi.put(`material/update/${id}`, payload);

      console.log("Material updated successfully:", response.data);
      await fetchMaterials(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating material:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update material";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Toggle material status
  const toggleMaterialStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`material/toggle-status/${id}`);

      await fetchMaterials(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling material status:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to toggle material status";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Delete material
  const deleteMaterial = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`material/delete/${id}`);
      console.log("Material deleted successfully:", response.data);
      await fetchMaterials(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting material:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to delete material";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single material for editing
  const getMaterial = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`material/edit/${id}`);
      const material = response.data;

      // Normalize the material data
      const normalizedMaterial = {
        ...material,
        isActive: material.status === "active" || material.isActive === true,
        // status: material.status || (material.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedMaterial };
    } catch (err) {
      console.error("Error fetching material:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch material";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await Promise.all([
      fetchMaterials(),
      fetchCategories(),
      fetchSubCategories(),
      fetchChecklists(),
    ]);
  };

  const values = {
    // Data
    materials,
    categories,
    subCategories,
    checklists,
    totalPages,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    // State
    loading,
    error,

    // Fetch functions
    fetchMaterials,
    fetchCategories,
    fetchSubCategories,
    fetchChecklists,
    retryFetch,

    // Material CRUD
    addMaterial,
    updateMaterial,
    deleteMaterial,
    getMaterial,
    toggleMaterialStatus,

    // Utility functions
    setLoading,
    setError,
    clearError,
    total,
     searchTerm, // Export search term
    setSearchTerm, // Export setSearchTerm
    statusFilter, // Export status filter
    setStatusFilter,//
    searchLoading,//
  };

  return (
    <MaterialContext.Provider value={values}>
      {children}
    </MaterialContext.Provider>
  );
};

export const useMaterialContext = () => useContext(MaterialContext);

export default MaterialContextProvider;
