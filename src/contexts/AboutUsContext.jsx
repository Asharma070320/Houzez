import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const UserAboutUsContext = createContext({});

const AboutUsContext = ({ children }) => {
  const [data, setData] = useState({
    image: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch about us data
  const fetchAboutUs = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await authApi.get("about/index");

      if (res.data) {
        setData({
          image: res.data.image || "",
          description: res.data.description || "",
        });
      }
    } catch (err) {
      console.error("Error fetching about us data:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch about us data";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Store about us data
  const storeAboutUs = async (aboutUsData) => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        image: aboutUsData.image || "",
        description: aboutUsData.description || "",
      };

      const response = await authApi.post("about/store", payload);

      console.log("About us data saved successfully:", response.data);

      // Update local state with the saved data
      setData(payload);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error saving about us data:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to save about us data";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Update about us data (same as store since it's the same endpoint)
  const updateAboutUs = async (aboutUsData) => {
    return await storeAboutUs(aboutUsData);
  };

  // Clear error function
  const clearError = () => setError(null);

  // Retry function
  const retryFetch = async () => {
    await fetchAboutUs();
  };

  // Load data on mount
  useEffect(() => {
    fetchAboutUs();
  }, []);

  const values = {
    // Data
    data,
    aboutUs: data, // Alias for consistency

    // State
    loading,
    error,

    // Functions
    fetchAboutUs,
    storeAboutUs,
    updateAboutUs,
    retryFetch,

    // State setters
    setData,
    setLoading,
    setError,
    clearError,
  };

  return (
    <UserAboutUsContext.Provider value={values}>
      {children}
    </UserAboutUsContext.Provider>
  );
};

export const GetAboutUsCtx = () => useContext(UserAboutUsContext);

export default AboutUsContext;
