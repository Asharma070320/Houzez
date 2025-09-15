import { createContext, useState, useEffect, useContext } from "react";
import { authApi } from "../api/axiosConfig";

export const UserSettingContext = createContext({});

const SettingContext = ({ children }) => {
  const [settingData, setSettingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [settingId, setSettingId] = useState(null);
  const [hasExistingData, setHasExistingData] = useState(false);

  // Default values for new fields
  const defaultWirSettings = {
    wir: null,
    training: null,
    goodPractice: null,
    learning: null,
    socmToNcrwirWeightage: null,
    wirWeightage: null,
    trainingWeightage: null,
    goodPracticeWeightage: null,
    learningWeightage: null,
  };

  // Fetch settings data
  const fetchSettingData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await authApi.get("setting/index");
      console.log("Settings response:", response);

      // Check if we have existing data
      if (response?.data && response?.data.length > 0) {
        const settingItem = response.data[0];

        // Merge with default values to ensure all fields exist
        const mergedData = {
          ...defaultWirSettings,
          ...settingItem,
        };

        setSettingData(mergedData);
        setSettingId(settingItem._id || settingItem.id);
        setHasExistingData(true);
      } else {
        // Set default values if no data exists
        setSettingData({
          targetDate: 3,
          socmToNcr: 7,
          ncrTrigger: 30,
          logo: null,
          allowBackDate: true,
          ...defaultWirSettings,
        });
        setSettingId(null);
        setHasExistingData(false);
      }

      setIsInitialized(true);
    } catch (err) {
      console.error("Error fetching settings:", err);
      setError(err.message);
      setHasExistingData(false);
      setIsInitialized(true);
    } finally {
      setLoading(false);
    }
  };

  console.log({ settingData, hasExistingData, settingId });

  // Create new settings
  const createSetting = async (data) => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        targetDate: data.targetDate,
        socmToNcr: data.socmToNcr,
        ncrTrigger: data.ncrTrigger,
        logo: data.logo,
        allowBackDate: data.allowBackDate,
        // New WIR fields
        wir: data.wir || 0,
        training: data.training || 0,
        goodPractice: data.goodPractice || 0,
        learning: data.learning || 0,
        socmToNcrwirWeightage: data.socmToNcrwirWeightage || 0,
        wirWeightage: data.wirWeightage || 0,
        trainingWeightage: data.trainingWeightage || 0,
        goodPracticeWeightage: data.goodPracticeWeightage || 0,
        learningWeightage: data.learningWeightage || 0,
      };

      const response = await authApi.post("setting/store", payload);
      console.log("Create setting response:", response);

      // Update local state with new data
      setSettingData(payload);
      setSettingId(response.data._id || response.data.id);
      setHasExistingData(true);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error creating settings:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update existing settings
  const updateSetting = async (id, data) => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        targetDate: data.targetDate,
        socmToNcr: data.socmToNcr,
        ncrTrigger: data.ncrTrigger,
        logo: data.logo,
        allowBackDate: data.allowBackDate,
        // New WIR fields
        wir: data.wir || 0,
        training: data.training || 0,
        goodPractice: data.goodPractice || 0,
        learning: data.learning || 0,
        socmToNcrwirWeightage: data.socmToNcrwirWeightage || 0,
        wirWeightage: data.wirWeightage || 0,
        trainingWeightage: data.trainingWeightage || 0,
        goodPracticeWeightage: data.goodPracticeWeightage || 0,
        learningWeightage: data.learningWeightage || 0,
      };

      const response = await authApi.put(`setting/update/${id}`, payload);
      console.log("Update setting response:", response);

      // Update local state with new data
      setSettingData(payload);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating settings:", err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Save settings (determines whether to create or update)
  const saveSetting = async (data) => {
    try {
      if (hasExistingData && settingId) {
        // Update existing setting
        return await updateSetting(settingId, data);
      } else {
        // Create new setting
        const result = await createSetting(data);
        return result;
      }
    } catch (err) {
      throw err;
    }
  };

  // Update local setting data without API call (for immediate UI updates)
  const updateLocalSetting = (field, value) => {
    setSettingData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reset settings to default
  const resetToDefaults = () => {
    setSettingData({
      targetDate: 3,
      socmToNcr: 7,
      ncrTrigger: 30,
      logo: null,
      allowBackDate: true,
      ...defaultWirSettings,
    });
  };

  // Load settings on component mount
  useEffect(() => {
    fetchSettingData();
  }, []);

  const value = {
    // Data
    settingData,
    loading,
    error,
    isInitialized,
    settingId,
    hasExistingData,

    // Methods
    fetchSettingData,
    createSetting,
    updateSetting,
    saveSetting,
    updateLocalSetting,
    resetToDefaults,

    // Direct state setters for advanced use cases
    setSettingData,
    setLoading,
    setError,
  };

  return (
    <UserSettingContext.Provider value={value}>
      {children}
    </UserSettingContext.Provider>
  );
};

export const useSettingContext = () => {
  const context = useContext(UserSettingContext);
  if (!context) {
    throw new Error("useSettingContext must be used within a SettingContext");
  }
  return context;
};

export default SettingContext;
