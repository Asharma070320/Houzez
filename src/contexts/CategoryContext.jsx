// import { createContext, useContext, useEffect, useState } from "react";
// import { authApi } from "../api/axiosConfig";
// import { useAuth } from "./AuthContext";
// export const UserCategoryContext = createContext({});

// const CategoryContext = ({ children }) => {
//   const [data, setData] = useState([]);
//   const [subCategoryData, setSubCategoryData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [categoryCurrentPage, setCategoryCurrentPage] = useState(1);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [error, setError] = useState(null);

//   const { isAuthenticated } = useAuth();
//   const [totalPages, setTotalPages] = useState(0);

//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [total, setTotal] = useState(0);
//   const [subTotal, setSubTotal] = useState(0);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("active");
//   const [searchLoading, setSearchLoading] = useState(false);

//   const [searchSubTerm, setSearchSubTerm] = useState("");
//   const [statusSubFilter, setStatusSubFilter] = useState("active");
//   const [searchSubLoading, setSearchSubLoading] = useState(false);
//   const auth = useAuth();
//   // Fetch main categories with enhanced error handling
//   const fetchCategories = async (isSearch = false) => {
//     // setLoading(true);
//     // setError(null);
//     try {
//       if (isSearch) {
//         setSearchLoading(true);
//       } else {
//         setLoading(true);
//       }

//       const params = {
//         page: categoryCurrentPage,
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

//       const res = await authApi.get(`category/index`, { params });
//       // const res = await authApi.get(
//       //   `category/index?page=${currentPage}&limit=${itemsPerPage}`
//       // );
//       const categories = res.data || [];
//       setTotalPages(res.pagination.totalPages);
//       setTotal(res?.pagination?.total);

//       // console.log("categories is ", categories);
//       // Normalize category data to ensure consistent status handling
//       const normalizedCategories = categories.map((cat) => ({
//         ...cat,
//         isActive: cat.status === "active" || cat.isActive === true,
//         status: cat.status || (cat.isActive ? "active" : "inactive"),
//       }));

//       setData(normalizedCategories);
//     } catch (err) {
//       console.error("Error fetching categories:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch categories";
//       setError(errorMessage);
//     } finally {
//       if (isSearch) {
//         setSearchLoading(false);
//       } else {
//         setLoading(false);
//       }
//     }
//   };
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [statusSubFilter]);
//   useEffect(() => {
//     setCategoryCurrentPage(1);
//   }, [statusFilter]);

//   const toggleStatus = async (id) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.patch(`category/toggle-status/${id}`);

//       await fetchCategories(); // refresh after update
//       return { success: true, data: res.data };
//     } catch (err) {
//       console.error("Error toggling main category status:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleSubStatus = async (id) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await authApi.patch(`sub-category/toggle-status/${id}`);

//       await fetchCategories(); // refresh after update
//       return { success: true, data: res.data };
//     } catch (err) {
//       console.error("Error toggling main category status:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch subcategories with enhanced error handling
//   const fetchSubCategories = async (isSearch = false) => {
//     // setLoading(true);
//     //setError(null);
//     //console.log({ subCategoryData });

//     try {
//       if (isSearch) {
//         setSearchSubLoading(true);
//       } else {
//         setLoading(true);
//       }

//       const params = {
//         page: currentPage,
//         limit: itemsPerPage,
//       };

//       // Add search term if provided
//       if (searchSubTerm) {
//         params.search = searchSubTerm;
//       }

//       // Add status filter if not "all"
//       if (statusSubFilter !== "all") {
//         params.status = statusSubFilter;
//       }

//       const res = await authApi.get(`sub-category/index`, { params });

//       const subCategories = res.data || [];
//       setTotalPages(res.pagination.totalPages);
//       setSubTotal(res?.pagination?.total);

//       // Normalize subcategory data
//       const normalizedSubCategories = subCategories.map((subCat) => ({
//         ...subCat,
//         isActive: subCat.status === "active" || subCat.isActive === true,
//         status: subCat.status || (subCat.isActive ? "active" : "inactive"),
//       }));

//       setSubCategoryData(normalizedSubCategories);
//       // console.log("Subcategories fetched:", normalizedSubCategories.length);
//     } catch (err) {
//       console.error("Error fetching sub categories:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch subcategories";
//       setError(errorMessage);
//     } finally {
//       if (isSearch) {
//         setSearchSubLoading(false);
//       } else {
//         setLoading(false);
//       }
//     }
//   };

//   // useEffect(() => {
//   //   if (isAuthenticated) {
//   //     fetchCategories();
//   //     fetchSubCategories();
//   //   }
//   // }, [isAuthenticated, itemsPerPage, currentPage]);
//   useEffect(() => {
//     if (searchTerm !== "" || statusFilter !== "all") {
//       fetchCategories(true); // search loader
//     } else {
//       fetchCategories(false); // normal loader
//     }
//   }, [itemsPerPage, categoryCurrentPage, searchTerm, statusFilter]);

//   useEffect(() => {
//     if (searchSubTerm !== "" || statusSubFilter !== "all") {
//       // console.log("inside");

//       fetchSubCategories(true); // search loader
//     } else {
//       fetchSubCategories(false); // normal loader
//     }
//   }, [itemsPerPage, currentPage, searchSubTerm, statusSubFilter]);

//   // useEffect(() => {
//   //   const isSearching = searchTerm !== "" || statusFilter !== "all";

//   //   // Fetch categories if the function exists
//   //   if (typeof fetchCategories === "function") {
//   //     fetchCategories(isSearching);
//   //   }

//   //   // Fetch subcategories if the function exists
//   //   if (typeof fetchSubCategories === "function") {
//   //     fetchSubCategories(isSearching);
//   //   }
//   // }, [itemsPerPage, currentPage, searchTerm, statusFilter]);

//   // ---------- MAIN CATEGORY CRUD ----------
//   const addCategory = async (categoryData) => {
//     try {
//       setError(null);
//       const formData = new FormData();

//       // Ensure proper data formatting
//       formData.append("name", categoryData.name?.trim() || "");
//       formData.append("description", categoryData.description?.trim() || "");
//       formData.append("color", categoryData.color || "#6B7280");

//       // Handle status properly - convert boolean to string
//       const status =
//         categoryData.isActive !== undefined
//           ? categoryData.isActive
//             ? "active"
//             : "inactive"
//           : categoryData.status || "active";
//       formData.append("status", status);

//       formData.append("typeName", categoryData.typeName || "category");

//       // Handle image upload
//       if (categoryData.image instanceof File) {
//         formData.append("image", categoryData.image);
//       }
//       console.log({ categoryData });
//       const response = await authApi.post("category/store", categoryData);

//       console.log("Category added successfully:", response.data);
//       await fetchCategories(); // refresh after add
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error adding category:", err);
//       const errorMessage =
//         err.response?.data?.message || err.message || "Failed to add category";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const updateCategory = async (id, categoryData) => {
//     try {
//       setError(null);
//       const formData = new FormData();

//       // Ensure proper data formatting
//       formData.append("name", categoryData.name?.trim() || "");
//       formData.append("description", categoryData.description?.trim() || "");
//       formData.append("color", categoryData.color || "#6B7280");

//       // Handle status properly - convert boolean to string
//       const status =
//         categoryData.isActive !== undefined
//           ? categoryData.isActive
//             ? "active"
//             : "inactive"
//           : categoryData.status || "active";
//       formData.append("status", status);

//       formData.append("typeName", categoryData.typeName || "category");

//       // Handle image upload
//       if (categoryData.image instanceof File) {
//         formData.append("image", categoryData.image);
//         console.log(" categoryData.image:", categoryData.image);
//       }

//       const response = await authApi.put(`category/update/${id}`, categoryData);

//       console.log({ response });
//       await fetchCategories(); // refresh after update
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error updating category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to update category";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const deleteCategory = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.delete(`category/delete/${id}`);
//       console.log("Category deleted successfully:", response.data);
//       await fetchCategories(); // refresh after delete
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error deleting category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to delete category";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Get single category for editing
//   const getCategory = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.get(`category/edit/${id}`);
//       const category = response.data;

//       // Normalize the category data
//       const normalizedCategory = {
//         ...category,
//         isActive: category.status === "active" || category.isActive === true,
//         status: category.status || (category.isActive ? "active" : "inactive"),
//       };

//       return { success: true, data: normalizedCategory };
//     } catch (err) {
//       console.error("Error fetching category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch category";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // ---------- SUB CATEGORY CRUD ----------
//   const addSubCategory = async (subCategoryData) => {
//     try {
//       setError(null);
//       const formData = new FormData();

//       formData.append("categoryId", subCategoryData.categoryId || "");
//       formData.append("name", subCategoryData.name?.trim() || "");
//       formData.append("description", subCategoryData.description?.trim() || "");
//       formData.append("color", subCategoryData.color || "#6B7280");

//       // Handle status properly
//       const status =
//         subCategoryData.isActive !== undefined
//           ? subCategoryData.isActive
//             ? "active"
//             : "inactive"
//           : subCategoryData.status || "active";
//       formData.append("status", status);

//       formData.append("typeName", subCategoryData.typeName || "subcategory");

//       if (subCategoryData.image instanceof File) {
//         formData.append("image", subCategoryData.image);
//       }

//       const response = await authApi.post(
//         "sub-category/store",
//         subCategoryData
//       );

//       console.log("Subcategory added successfully:", response.data);
//       await fetchSubCategories(); // refresh after add
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error adding sub category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to add subcategory";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const updateSubCategory = async (id, subCategoryData) => {
//     try {
//       setError(null);
//       const formData = new FormData();

//       formData.append("categoryId", subCategoryData.categoryId || "");
//       formData.append("name", subCategoryData.name?.trim() || "");
//       formData.append("description", subCategoryData.description?.trim() || "");
//       formData.append("color", subCategoryData.color || "#6B7280");

//       // Handle status properly
//       const status =
//         subCategoryData.isActive !== undefined
//           ? subCategoryData.isActive
//             ? "active"
//             : "inactive"
//           : subCategoryData.status || "active";
//       formData.append("status", status);

//       formData.append("typeName", subCategoryData.typeName || "subcategory");

//       if (subCategoryData.image instanceof File) {
//         formData.append("image", subCategoryData.image);
//       }

//       const response = await authApi.put(
//         `sub-category/update/${id}`,
//         subCategoryData
//       );

//       console.log("Subcategory updated successfully:", response.data);
//       await fetchSubCategories(); // refresh after update
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error updating sub category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to update subcategory";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const deleteSubCategory = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.delete(`sub-category/delete/${id}`);
//       console.log("Subcategory deleted successfully:", response.data);
//       await fetchSubCategories(); // refresh after delete
//       return { success: true, data: response.data };
//     } catch (err) {
//       console.error("Error deleting sub category:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to delete subcategory";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   const editSubCategory = async (id) => {
//     try {
//       setError(null);
//       const response = await authApi.get(`sub-category/edit/${id}`);
//       const subCategory = response.data;

//       // Normalize the subcategory data
//       const normalizedSubCategory = {
//         ...subCategory,
//         isActive:
//           subCategory.status === "active" || subCategory.isActive === true,
//         status:
//           subCategory.status || (subCategory.isActive ? "active" : "inactive"),
//       };

//       return { success: true, data: normalizedSubCategory };
//     } catch (err) {
//       console.error("Error fetching sub category for edit:", err);
//       const errorMessage =
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to fetch subcategory";
//       setError(errorMessage);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // Clear error function
//   const clearError = () => setError(null);

//   // Retry function
//   const retryFetch = async () => {
//     await Promise.all([fetchCategories(), fetchSubCategories()]);
//   };

//   const values = {
//     // Data structure - maintain backward compatibility
//     data: {
//       categories: data,
//       subCategories: subCategoryData,
//     },

//     // Also provide direct access for backward compatibility
//     categories: data,
//     subCategories: subCategoryData,

//     // State
//     loading,
//     error,
//     totalPages,
//     currentPage,

//     //search
//     searchTerm,
//     searchLoading,
//     setSearchTerm,
//     statusFilter,
//     setStatusFilter,

//     //for subcat
//     searchSubTerm,
//     searchSubLoading,
//     setSearchSubTerm,
//     statusSubFilter,
//     setStatusSubFilter,
//     categoryCurrentPage,
//     setCategoryCurrentPage,
//     CategoryContext,
//     itemsPerPage,
//     setCurrentPage,
//     setItemsPerPage,
//     setTotalPages,

//     // Fetch functions
//     fetchCategories,
//     fetchSubCategories,
//     retryFetch,
//     // Main Category CRUD
//     addCategory,
//     updateCategory,
//     deleteCategory,
//     getCategory,
//     toggleStatus,
//     toggleSubStatus,

//     // SubCategory CRUD
//     addSubCategory,
//     updateSubCategory,
//     deleteSubCategory,
//     editSubCategory,

//     // Utility functions
//     setLoading,
//     setError,
//     clearError,
//     total,
//     subTotal,
//   };

//   return (
//     <UserCategoryContext.Provider value={values}>
//       {children}
//     </UserCategoryContext.Provider>
//   );
// };

// export const GetCtx = () => useContext(UserCategoryContext);

// export default CategoryContext;

import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";
import { useAuth } from "./AuthContext";
export const UserCategoryContext = createContext({});

const CategoryContext = ({ children }) => {
  const [data, setData] = useState([]);
  const [subCategoryData, setSubCategoryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categoryCurrentPage, setCategoryCurrentPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState(null);

  const { isAuthenticated } = useAuth();
  const [totalPages, setTotalPages] = useState(0);
  const [totalSubPages, setTotalSubPages] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [subTotal, setSubTotal] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchLoading, setSearchLoading] = useState(false);

  const [searchSubTerm, setSearchSubTerm] = useState("");
  const [statusSubFilter, setStatusSubFilter] = useState("active");
  const [searchSubLoading, setSearchSubLoading] = useState(false);

  // Add category filter state
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("");

  const auth = useAuth();

  // Fetch main categories with enhanced error handling
  const fetchCategories = async (isSearch = false) => {
    try {
      if (isSearch) {
        setSearchLoading(true);
      } else {
        setLoading(true);
      }

      const params = {
        page: categoryCurrentPage,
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

      const res = await authApi.get(`category/index`, { params });
      const categories = res.data || [];
      setTotalPages(res.pagination.totalPages);
      setTotal(res?.pagination?.total);

      // Normalize category data to ensure consistent status handling
      const normalizedCategories = categories.map((cat) => ({
        ...cat,
        isActive: cat.status === "active" || cat.isActive === true,
        status: cat.status || (cat.isActive ? "active" : "inactive"),
      }));

      setData(normalizedCategories);
    } catch (err) {
      console.error("Error fetching categories:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch categories";
      setError(errorMessage);
    } finally {
      if (isSearch) {
        setSearchLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [statusSubFilter, selectedCategoryFilter]); // Reset page when subcategory filters change

  useEffect(() => {
    setCategoryCurrentPage(1);
  }, [statusFilter]);

  const toggleStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`category/toggle-status/${id}`);
      await fetchCategories(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling main category status:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSubStatus = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.patch(`sub-category/toggle-status/${id}`);
      await fetchSubCategories(); // refresh after update
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error toggling sub category status:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch subcategories with enhanced error handling and category filter
  const fetchSubCategories = async (isSearch = false) => {
    try {
      if (isSearch) {
        setSearchSubLoading(true);
      } else {
        setLoading(true);
      }

      const params = {
        page: currentPage,
        limit: itemsPerPage,
      };

      // Add search term if provided
      if (searchSubTerm) {
        params.search = searchSubTerm;
      }

      // Add status filter if not "all"
      if (statusSubFilter !== "all") {
        params.status = statusSubFilter;
      }

      // Add category filter if provided - NEW ADDITION
      if (selectedCategoryFilter) {
        params.category = selectedCategoryFilter;
      }

      const res = await authApi.get(`sub-category/index`, { params });

      const subCategories = res.data || [];
      setTotalSubPages(res.pagination.totalPages);
      setSubTotal(res?.pagination?.total);

      // Normalize subcategory data
      const normalizedSubCategories = subCategories.map((subCat) => ({
        ...subCat,
        isActive: subCat.status === "active" || subCat.isActive === true,
        status: subCat.status || (subCat.isActive ? "active" : "inactive"),
      }));

      setSubCategoryData(normalizedSubCategories);
    } catch (err) {
      console.error("Error fetching sub categories:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch subcategories";
      setError(errorMessage);
    } finally {
      if (isSearch) {
        setSearchSubLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (searchTerm !== "" || statusFilter !== "all") {
      fetchCategories(true); // search loader
    } else {
      fetchCategories(false); // normal loader
    }
  }, [itemsPerPage, categoryCurrentPage, searchTerm, statusFilter]);

  useEffect(() => {
    if (
      searchSubTerm !== "" ||
      statusSubFilter !== "all" ||
      selectedCategoryFilter !== ""
    ) {
      fetchSubCategories(true); // search loader
    } else {
      fetchSubCategories(false); // normal loader
    }
  }, [
    itemsPerPage,
    currentPage,
    searchSubTerm,
    statusSubFilter,
    selectedCategoryFilter,
  ]);

  // ---------- MAIN CATEGORY CRUD ----------
  const addCategory = async (categoryData) => {
    try {
      setError(null);
      const formData = new FormData();

      // Ensure proper data formatting
      formData.append("name", categoryData.name?.trim() || "");
      formData.append("description", categoryData.description?.trim() || "");
      formData.append("color", categoryData.color || "#6B7280");

      // Handle status properly - convert boolean to string
      const status =
        categoryData.isActive !== undefined
          ? categoryData.isActive
            ? "active"
            : "inactive"
          : categoryData.status || "active";
      formData.append("status", status);

      formData.append("typeName", categoryData.typeName || "category");

      // Handle image upload
      if (categoryData.image instanceof File) {
        formData.append("image", categoryData.image);
      }
      console.log({ categoryData });
      const response = await authApi.post("category/store", categoryData);

      console.log("Category added successfully:", response.data);
      await fetchCategories(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding category:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add category";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateCategory = async (id, categoryData) => {
    try {
      setError(null);
      const formData = new FormData();

      // Ensure proper data formatting
      formData.append("name", categoryData.name?.trim() || "");
      formData.append("description", categoryData.description?.trim() || "");
      formData.append("color", categoryData.color || "#6B7280");

      // Handle status properly - convert boolean to string
      const status =
        categoryData.isActive !== undefined
          ? categoryData.isActive
            ? "active"
            : "inactive"
          : categoryData.status || "active";
      formData.append("status", status);

      formData.append("typeName", categoryData.typeName || "category");

      // Handle image upload
      if (categoryData.image instanceof File) {
        formData.append("image", categoryData.image);
        console.log(" categoryData.image:", categoryData.image);
      }

      const response = await authApi.put(`category/update/${id}`, categoryData);

      console.log({ response });
      await fetchCategories(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update category";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const deleteCategory = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`category/delete/${id}`);
      console.log("Category deleted successfully:", response.data);
      await fetchCategories(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to delete category";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Get single category for editing
  const getCategory = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`category/edit/${id}`);
      const category = response.data;

      // Normalize the category data
      const normalizedCategory = {
        ...category,
        isActive: category.status === "active" || category.isActive === true,
        status: category.status || (category.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedCategory };
    } catch (err) {
      console.error("Error fetching category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch category";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // ---------- SUB CATEGORY CRUD ----------
  const addSubCategory = async (subCategoryData) => {
    try {
      setError(null);
      const formData = new FormData();

      formData.append("categoryId", subCategoryData.categoryId || "");
      formData.append("name", subCategoryData.name?.trim() || "");
      formData.append("description", subCategoryData.description?.trim() || "");
      formData.append("color", subCategoryData.color || "#6B7280");

      // Handle status properly
      const status =
        subCategoryData.isActive !== undefined
          ? subCategoryData.isActive
            ? "active"
            : "inactive"
          : subCategoryData.status || "active";
      formData.append("status", status);

      formData.append("typeName", subCategoryData.typeName || "subcategory");

      if (subCategoryData.image instanceof File) {
        formData.append("image", subCategoryData.image);
      }

      const response = await authApi.post(
        "sub-category/store",
        subCategoryData
      );

      console.log("Subcategory added successfully:", response.data);
      await fetchSubCategories(); // refresh after add
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding sub category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to add subcategory";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateSubCategory = async (id, subCategoryData) => {
    try {
      setError(null);
      const formData = new FormData();

      formData.append("categoryId", subCategoryData.categoryId || "");
      formData.append("name", subCategoryData.name?.trim() || "");
      formData.append("description", subCategoryData.description?.trim() || "");
      formData.append("color", subCategoryData.color || "#6B7280");

      // Handle status properly
      const status =
        subCategoryData.isActive !== undefined
          ? subCategoryData.isActive
            ? "active"
            : "inactive"
          : subCategoryData.status || "active";
      formData.append("status", status);

      formData.append("typeName", subCategoryData.typeName || "subcategory");

      if (subCategoryData.image instanceof File) {
        formData.append("image", subCategoryData.image);
      }

      const response = await authApi.put(
        `sub-category/update/${id}`,
        subCategoryData
      );

      console.log("Subcategory updated successfully:", response.data);
      await fetchSubCategories(); // refresh after update
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating sub category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to update subcategory";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const deleteSubCategory = async (id) => {
    try {
      setError(null);
      const response = await authApi.delete(`sub-category/delete/${id}`);
      console.log("Subcategory deleted successfully:", response.data);
      await fetchSubCategories(); // refresh after delete
      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting sub category:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to delete subcategory";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const editSubCategory = async (id) => {
    try {
      setError(null);
      const response = await authApi.get(`sub-category/edit/${id}`);
      const subCategory = response.data;

      // Normalize the subcategory data
      const normalizedSubCategory = {
        ...subCategory,
        isActive:
          subCategory.status === "active" || subCategory.isActive === true,
        status:
          subCategory.status || (subCategory.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedSubCategory };
    } catch (err) {
      console.error("Error fetching sub category for edit:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch subcategory";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await Promise.all([fetchCategories(), fetchSubCategories()]);
  };

  const values = {
    // Data structure - maintain backward compatibility
    data: {
      categories: data,
      subCategories: subCategoryData,
    },

    // Also provide direct access for backward compatibility
    categories: data,
    subCategories: subCategoryData,

    // State
    loading,
    error,
    totalPages,
    currentPage,

    //search
    searchTerm,
    searchLoading,
    setSearchTerm,
    statusFilter,
    setStatusFilter,

    //for subcat
    searchSubTerm,
    searchSubLoading,
    setSearchSubTerm,
    statusSubFilter,
    setStatusSubFilter,

    // Add category filter values
    selectedCategoryFilter,
    setSelectedCategoryFilter,

    categoryCurrentPage,
    setCategoryCurrentPage,
    CategoryContext,
    itemsPerPage,
    setCurrentPage,
    setItemsPerPage,
    setTotalPages,
    setTotalSubPages,
    totalSubPages,

    // Fetch functions
    fetchCategories,
    fetchSubCategories,
    retryFetch,
    // Main Category CRUD
    addCategory,
    updateCategory,
    deleteCategory,
    getCategory,
    toggleStatus,
    toggleSubStatus,

    // SubCategory CRUD
    addSubCategory,
    updateSubCategory,
    deleteSubCategory,
    editSubCategory,

    // Utility functions
    setLoading,
    setError,
    clearError,
    total,
    subTotal,
  };

  return (
    <UserCategoryContext.Provider value={values}>
      {children}
    </UserCategoryContext.Provider>
  );
};

export const GetCtx = () => useContext(UserCategoryContext);

export default CategoryContext;
