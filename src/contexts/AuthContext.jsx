import { createContext, useContext, useState, useEffect } from "react";
import { authApi, publicApi } from "../api/axiosConfig";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch user profile - define before useEffect
  const fetchUserProfile = async () => {
    try {
      // console.log("Fetching user profile...");

      const response = await authApi.get("/user/profile");

      // console.log("Profile response:", response);

      if (response && response.success === true) {
        const profileData = response.data;

        // Create comprehensive user object
        const userData = {
          _id: profileData?._id,
          userId: profileData?._id, // Keep both for compatibility
          email: profileData?.email,
          firstName: profileData?.firstName,
          lastName: profileData?.lastName,
          shortName: profileData?.shortName,
          phone: profileData?.phone,
          jobTitle: profileData?.jobTitle,
          role: profileData.role,
          status: profileData?.status,
          profileImage: profileData?.profile_image,
          timeZone: profileData?.timeZone,
          companyId: profileData?.companyId,
          companyName: profileData?.companyId?.companyName,
          contractorId: profileData?.contractorId,
          location: profileData?.location,
          isEmailVerify: profileData?.isEmailVerify,
          welcomeEmail: profileData?.welcomeEmail,
          deleteAuditReports: profileData?.deleteAuditReports,
        };
        console.log("user data", userData);
        // Update localStorage and state
        localStorage.setItem("userData", JSON.stringify(userData));
        setUser(userData);

        return { success: true, data: userData };
      } else {
        console.error("Profile fetch failed:", response);
        return {
          success: false,
          error: response?.message || "Failed to fetch user profile",
        };
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      console.error("Error response:", error.response);

      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to fetch user profile",
      };
    }
  };

  // Load user & token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("userData");
    // console.log("token", token);

    if (token && userData) {
      // Set the token in axios defaults first
      authApi.defaults.headers.Authorization = `Bearer ${token}`;

      // Try to fetch fresh user profile
      fetchUserProfile().then((result) => {
        if (result.success) {
          setIsAuthenticated(true);
        } else {
          // Fallback to stored data if profile fetch fails
          setUser(JSON.parse(userData));
          setIsAuthenticated(true);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  // Send OTP
  const sendOTP = async (email) => {
    try {
      console.log("Sending OTP to:", email);

      const response = await publicApi.post("/user/login", {
        email,
      });

      console.log("Send OTP response:", response);

      if (response && response.success === true) {
        return {
          success: true,
          userId: response.data?.userId,
        };
      } else {
        console.log("Send OTP failed:", response);
        return {
          success: false,
          error: response?.message || response?.error || "Failed to send OTP",
        };
      }
    } catch (error) {
      console.error("Send OTP error:", error);
      console.error("Error response:", error.response);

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
      console.log("Verifying OTP with:", { email, otp });

      const response = await publicApi.post("/user/login/otp", {
        email,
        otp,
      });

      console.log("OTP verification response:", response);

      if (response && response.success === true) {
        const { token, userId } = response.data;

        console.log("Login successful, token:", token);

        // Store token first
        localStorage.setItem("token", token);
        authApi.defaults.headers.Authorization = `Bearer ${token}`;

        // Fetch complete user profile after successful login
        const profileResult = await fetchUserProfile();

        if (profileResult.success) {
          setIsAuthenticated(true);
          return { success: true };
        } else {
          // Fallback: create basic user object if profile fetch fails
          const userData = {
            userId,
            email,
          };

          localStorage.setItem("userData", JSON.stringify(userData));
          setUser(userData);
          setIsAuthenticated(true);
          return { success: true };
        }
      } else {
        console.log(
          "API returned success: false or invalid response:",
          response
        );
        return {
          success: false,
          error:
            response?.message || response?.error || "OTP verification failed",
        };
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      console.error("Error response:", error.response);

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

  // Fetch user profile
  // const fetchUserProfile = async () => {
  //   try {
  //     console.log("Fetching user profile...");

  //     const response = await authApi.get("/user/profile");

  //     console.log("Profile response:", response);

  //     if (response && response.success === true) {
  //       const profileData = response.data;

  //       // Create comprehensive user object
  //       const userData = {
  //         _id: profileData._id,
  //         userId: profileData._id, // Keep both for compatibility
  //         email: profileData.email,
  //         firstName: profileData.firstName,
  //         lastName: profileData.lastName,
  //         shortName: profileData.shortName,
  //         phone: profileData.phone,
  //         jobTitle: profileData.jobTitle,
  //         role: profileData.role,
  //         status: profileData.status,
  //         profileImage: profileData.profile_image,
  //         timeZone: profileData.timeZone,
  //         companyId: profileData.companyId,
  //         contractorId: profileData.contractorId,
  //         location: profileData.location,
  //         isEmailVerify: profileData.isEmailVerify,
  //         welcomeEmail: profileData.welcomeEmail,
  //         deleteAuditReports: profileData.deleteAuditReports,
  //       };

  //       // Update localStorage and state
  //       localStorage.setItem("userData", JSON.stringify(userData));
  //       setUser(userData);

  //       return { success: true, data: userData };
  //     } else {
  //       console.error("Profile fetch failed:", response);
  //       return {
  //         success: false,
  //         error: response?.message || "Failed to fetch user profile",
  //       };
  //     }
  //   } catch (error) {
  //     console.error("Profile fetch error:", error);
  //     console.error("Error response:", error.response);

  //     return {
  //       success: false,
  //       error:
  //         error.response?.data?.message ||
  //         error.response?.data?.error ||
  //         error.message ||
  //         "Failed to fetch user profile",
  //     };
  //   }
  // };

  // Update user profile (optional method for future use)
  const updateUserProfile = async (profileData) => {
    try {
      const response = await authApi.put("/user/profile", profileData);

      if (response && response.success === true) {
        // Refresh user profile after update
        const fetchResult = await fetchUserProfile();
        return fetchResult;
      } else {
        return {
          success: false,
          error: response?.message || "Failed to update profile",
        };
      }
    } catch (error) {
      console.error("Profile update error:", error);
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to update profile",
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

  // Check if user has specific role
  const hasRole = (requiredRole) => {
    if (!user || !user.role) return false;

    // Handle array of roles
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(user.role);
    }

    // Handle single role
    return user.role === requiredRole;
  };

  // Check if user has any of the admin roles
  const isAdmin = () => {
    return hasRole(["admin", "superadmin"]);
  };

  // Check if user is super admin
  const isSuperAdmin = () => {
    return hasRole("superadmin");
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    sendOTP,
    verifyOTP,
    logout,
    fetchUserProfile,
    hasRole,
    isAdmin,
    isSuperAdmin,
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
