import { createContext, useContext, useEffect, useState } from "react";
import { mockProperties } from "../mock/propertyData"; // Our mock JSON data

export const PropertyContext = createContext({});

const PropertyProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Simulate API delay
  const fakeApi = (data, delay = 400) =>
    new Promise((resolve) => {
      setTimeout(() => resolve({ data }), delay);
    });

  // Fetch properties
  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fakeApi(mockProperties);
      const properties = res.data || [];

      // Normalize data
      const normalizedProperties = properties.map((property) => ({
        ...property,
        isActive: property.status === "active" || property.isActive === true,
        status: property.status || (property.isActive ? "active" : "inactive"),
      }));

      setData(normalizedProperties);
    } catch (err) {
      setError("Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Add new property
  const addProperty = async (propertyData) => {
    try {
      setError(null);
      const newProperty = {
        id: Date.now(),
        ...propertyData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setData((prev) => [...prev, newProperty]);
      return { success: true, data: newProperty };
    } catch {
      setError("Failed to add property");
      return { success: false, error: "Failed to add property" };
    }
  };

  // Update property
  const updateProperty = async (id, propertyData) => {
    try {
      setError(null);
      setData((prev) =>
        prev.map((prop) =>
          prop.id === id
            ? { ...prop, ...propertyData, updatedAt: new Date().toISOString() }
            : prop
        )
      );
      return { success: true };
    } catch {
      setError("Failed to update property");
      return { success: false, error: "Failed to update property" };
    }
  };

  // Delete property
  const deleteProperty = async (id) => {
    try {
      setError(null);
      setData((prev) => prev.filter((prop) => prop.id !== id));
      return { success: true };
    } catch {
      setError("Failed to delete property");
      return { success: false, error: "Failed to delete property" };
    }
  };

  // Get single property
  const getProperty = async (id) => {
    try {
      setError(null);
      const property = data.find((prop) => prop.id === id);
      if (!property) throw new Error("Property not found");

      const normalizedProperty = {
        ...property,
        isActive: property.status === "active" || property.isActive === true,
        status: property.status || (property.isActive ? "active" : "inactive"),
      };

      return { success: true, data: normalizedProperty };
    } catch (err) {
      setError(err.message || "Failed to fetch property");
      return { success: false, error: err.message };
    }
  };

  // Clear error
  const clearError = () => setError(null);

  // Retry fetching
  const retryFetch = async () => {
    await fetchProperties();
  };

  const values = {
    data,
    properties: data,
    loading,
    error,
    fetchProperties,
    retryFetch,
    addProperty,
    updateProperty,
    deleteProperty,
    getProperty,
    setLoading,
    setError,
    clearError,
  };

  return (
    <PropertyContext.Provider value={values}>
      {children}
    </PropertyContext.Provider>
  );
};

export const usePropertyContext = () => useContext(PropertyContext);

export default PropertyProvider;
