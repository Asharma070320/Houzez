import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const PropertyContext = createContext({});

const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch properties
  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await authApi.get("properties/index"); // Adjust endpoint as needed
      setProperties(res.data || []);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError(err.message);

      // Mock data for development
      setProperties([
        {
          _id: "1",
          propertyName: "Duplex House",
          company: "Residential",
          locationCode: "DH001",
          timeZone: "GMT +05:30",
          fullAddress: "Malviya Nagar, Jaipur, Rajasthan, India",
          postcode: "302017",
          latitude: "26.8467",
          longitude: "75.8073",
          city: "Jaipur",
          state: "Rajasthan",
          country: "India",
          numberOfUsers: 1,
          isActive: true,
          createdAt: "2024-11-20T00:00:00.000Z",
          updatedAt: "2024-11-20T00:00:00.000Z",
        },
        {
          _id: "2",
          propertyName: "DLF Alameda",
          company: "Residential",
          locationCode: "DLF001",
          timeZone: "GMT +05:30",
          fullAddress: "Sector 73, Gurgaon, Haryana, India",
          postcode: "122001",
          latitude: "28.4089",
          longitude: "77.0320",
          city: "Gurgaon",
          state: "Haryana",
          country: "India",
          numberOfUsers: 116,
          isActive: true,
          createdAt: "2024-08-19T00:00:00.000Z",
          updatedAt: "2024-08-19T00:00:00.000Z",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Add property
  const addProperty = async (propertyData) => {
    try {
      setLoading(true);
      const formData = new FormData();

      // Append all form data
      Object.keys(propertyData).forEach((key) => {
        if (propertyData[key] !== null && propertyData[key] !== undefined) {
          formData.append(key, propertyData[key]);
        }
      });

      const res = await authApi.post("properties/store", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchProperties(); // Refresh after add
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error adding property:", err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update property
  const updateProperty = async (id, propertyData) => {
    try {
      setLoading(true);
      const formData = new FormData();

      // Append all form data
      Object.keys(propertyData).forEach((key) => {
        if (propertyData[key] !== null && propertyData[key] !== undefined) {
          formData.append(key, propertyData[key]);
        }
      });

      await authApi.put(`properties/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchProperties(); // Refresh after update
      return { success: true };
    } catch (err) {
      console.error("Error updating property:", err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Delete property
  const deleteProperty = async (id) => {
    try {
      await authApi.delete(`properties/delete/${id}`);
      await fetchProperties(); // Refresh after delete
      return { success: true };
    } catch (err) {
      console.error("Error deleting property:", err);
      return { success: false, error: err.message };
    }
  };

  // Toggle property status
  const togglePropertyStatus = async (id) => {
    try {
      const property = properties.find((p) => p._id === id);
      if (!property) return { success: false, error: "Property not found" };

      const updatedProperty = {
        ...property,
        isActive: !property.isActive,
      };

      const result = await updateProperty(id, updatedProperty);
      return result;
    } catch (err) {
      console.error("Error toggling property status:", err);
      return { success: false, error: err.message };
    }
  };

  // Get property by ID
  const getPropertyById = async (id) => {
    try {
      const res = await authApi.get(`properties/edit/${id}`);
      return { success: true, data: res.data };
    } catch (err) {
      console.error("Error fetching property:", err);
      return { success: false, error: err.message };
    }
  };

  const values = {
    // Data
    properties,
    loading,
    error,

    // Actions
    fetchProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    togglePropertyStatus,
    getPropertyById,

    // State setters
    setLoading,
    setError,
  };

  return (
    <PropertyContext.Provider value={values}>
      {children}
    </PropertyContext.Provider>
  );
};

export const usePropertyContext = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error(
      "usePropertyContext must be used within a PropertyProvider"
    );
  }
  return context;
};

export default PropertyProvider;
