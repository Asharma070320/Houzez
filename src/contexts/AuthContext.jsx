import { createContext, useContext, useState, useEffect } from "react";
import { authApi, publicApi } from "../api/axiosConfig";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load user & token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("userData");
    console.log("token", token);

    if (token && userData) {
      setUser(JSON.parse(userData));
      setIsAuthenticated(true);
      authApi.defaults.headers.Authorization = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  // Send OTP
  const sendOTP = async (email) => {
    try {
      console.log("Sending OTP to:", email); // Debug log

      const response = await publicApi.post("/user/login", {
        email,
      });

      console.log("Send OTP response:", response); // Debug log

      if (response && response.success === true) {
        return {
          success: true,
          userId: response.data?.userId,
        };
      } else {
        console.log("Send OTP failed:", response); // Debug log
        return {
          success: false,
          error: response?.message || response?.error || "Failed to send OTP",
        };
      }
    } catch (error) {
      console.error("Send OTP error:", error); // Debug log
      console.error("Error response:", error.response); // Debug log

      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to send OTP",
      };
    }
  };

  // Verify OTP and Login
  const verifyOTP = async (email, otp) => {
    try {
      console.log("Verifying OTP with:", { email, otp }); // Debug log

      const response = await publicApi.post("/user/login/otp", {
        email,
        otp,
      });

      console.log("OTP verification response:", response); // Debug log

      // Check if response has success property and it's true
      if (response && response.success === true) {
        const { token, userId } = response.data;

        console.log("Login successful, token:", token); // Debug log

        // Create user object with available data
        const userData = {
          userId,
          email,
          // You might want to add more user details here if available from another endpoint
        };

        // Store token and user data
        localStorage.setItem("token", token);
        localStorage.setItem("userData", JSON.stringify(userData));

        // Set authorization header for future requests
        authApi.defaults.headers.Authorization = `Bearer ${token}`;

        // Update state
        setUser(userData);
        setIsAuthenticated(true);

        return { success: true };
      } else {
        console.log(
          "API returned success: false or invalid response:",
          response
        ); // Debug log
        return {
          success: false,
          error:
            response?.message || response?.error || "OTP verification failed",
        };
      }
    } catch (error) {
      console.error("OTP verification error:", error); // Debug log
      console.error("Error response:", error.response); // Debug log

      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "OTP verification failed",
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    delete authApi.defaults.headers.Authorization;
    setIsAuthenticated(false);
    setUser(null);
  };

  // Optional: Add a method to fetch user profile if needed
  const fetchUserProfile = async () => {
    try {
      // This would be called if you have a user profile endpoint
      // const response = await authApi.get("/user/profile");
      // if (response.success) {
      //   const updatedUser = { ...user, ...response.data };
      //   setUser(updatedUser);
      //   localStorage.setItem("userData", JSON.stringify(updatedUser));
      // }
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to fetch user profile",
      };
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    sendOTP,
    verifyOTP,
    logout,
    fetchUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
