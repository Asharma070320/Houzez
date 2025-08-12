import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const UserCategoryContext = createContext({});

const CategoryContext = ({ children }) => {
  const [data, setData] = useState([]);
  const [subCategoryData, setSubCategoryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch main categories
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await authApi.get("category/index");
      setData(res.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // console.log(data);

  // Fetch subcategories
  const fetchSubCategories = async () => {
    setLoading(true);
    try {
      const res = await authApi.get("sub-category/index");
      setSubCategoryData(res.data || []);
      console.log(subCategoryData);
    } catch (err) {
      console.error("Error fetching sub categories:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchSubCategories();
  }, []);

  // ---------- MAIN CATEGORY CRUD ----------
  const addCategory = async (categoryData) => {
    try {
      const formData = new FormData();
      formData.append("name", categoryData.name);
      formData.append("description", categoryData.description);
      formData.append("color", categoryData.color);
      formData.append("status", categoryData.isActive ? "active" : "inactive");
      formData.append("typeName", categoryData.typeName || "category");
      if (categoryData.image instanceof File) {
        formData.append("image", categoryData.image);
      }
      await authApi.post("category/store", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchCategories(); // refresh after add
      return { success: true };
    } catch (err) {
      console.error("Error adding category:", err);
      return { success: false, error: err.message };
    }
  };

  const updateCategory = async (id, categoryData) => {
    try {
      const formData = new FormData();
      formData.append("name", categoryData.name);
      formData.append("description", categoryData.description);
      formData.append("color", categoryData.color);
      formData.append("status", categoryData.isActive ? "active" : "inactive");
      formData.append("typeName", categoryData.typeName || "category");
      if (categoryData.image instanceof File) {
        formData.append("image", categoryData.image);
      }
      await authApi.put(`category/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchCategories(); // refresh after update
      return { success: true };
    } catch (err) {
      console.error("Error updating category:", err);
      return { success: false, error: err.message };
    }
  };

  const deleteCategory = async (id) => {
    try {
      await authApi.delete(`category/delete/${id}`);
      await fetchCategories(); // refresh after delete
      return { success: true };
    } catch (err) {
      console.error("Error deleting category:", err);
      return { success: false, error: err.message };
    }
  };

  // ---------- SUB CATEGORY CRUD ----------
  const addSubCategory = async (subCategoryData) => {
    try {
      const formData = new FormData();
      formData.append("categoryId", subCategoryData.categoryId);
      formData.append("name", subCategoryData.name);
      formData.append("description", subCategoryData.description);
      formData.append("color", subCategoryData.color);
      formData.append("status", subCategoryData.status || "active");
      formData.append("typeName", subCategoryData.typeName || "subcategory");
      if (subCategoryData.image instanceof File) {
        formData.append("image", subCategoryData.image);
      }
      await authApi.post("sub-category/store", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchSubCategories(); // refresh after add
      return { success: true };
    } catch (err) {
      console.error("Error adding sub category:", err);
      return { success: false, error: err.message };
    }
  };

  const updateSubCategory = async (id, subCategoryData) => {
    try {
      const formData = new FormData();
      formData.append("categoryId", subCategoryData.categoryId);
      formData.append("name", subCategoryData.name);
      formData.append("description", subCategoryData.description);
      formData.append("color", subCategoryData.color);
      formData.append(
        "status",
        subCategoryData.status ||
          (subCategoryData.isActive ? "active" : "inactive")
      );
      formData.append("typeName", subCategoryData.typeName || "subcategory");
      if (subCategoryData.image instanceof File) {
        formData.append("image", subCategoryData.image);
      }
      await authApi.put(`sub-category/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchSubCategories(); // refresh after update
      return { success: true };
    } catch (err) {
      console.error("Error updating sub category:", err);
      return { success: false, error: err.message };
    }
  };

  const deleteSubCategory = async (id) => {
    try {
      await authApi.delete(`sub-category/delete/${id}`);
      await fetchSubCategories(); // refresh after delete
      return { success: true };
    } catch (err) {
      console.error("Error deleting sub category:", err);
      return { success: false, error: err.message };
    }
  };

  const editSubCategory = async (id) => {
    try {
      const res = await authApi.get(`sub-category/edit/${id}`);
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error fetching sub category for edit:", err);
      return { success: false, error: err.message };
    }
  };

  const values = {
    // Original category data and operations
    data: {
      categories: data,
      subCategories: subCategoryData,
    },
    loading,
    error,
    fetchCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    setLoading,
    setError,

    // SubCategory operations
    fetchSubCategories,
    addSubCategory,
    updateSubCategory,
    deleteSubCategory,
    editSubCategory,
  };

  return (
    <UserCategoryContext.Provider value={values}>
      {children}
    </UserCategoryContext.Provider>
  );
};

export const GetCtx = () => useContext(UserCategoryContext);

export default CategoryContext;
