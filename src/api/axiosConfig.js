import axios from "axios";

// Common configuration
const commonConfig = {
  baseURL: import.meta.env.VITE_API_URL,
  // headers: {
  //   'Content-Type': 'application/json',
  // },
};

// Instance for authenticated requests
const authApi = axios.create(commonConfig);

// Instance for non-authenticated requests
const publicApi = axios.create(commonConfig);

// Request interceptor only for authenticated instance
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401 || status === 404) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }
);

// Response interceptors (can be shared or customized per instance)
const responseInterceptor = {
  success: (response) => response.data,
  error: (error) => Promise.reject(error),
};

authApi.interceptors.response.use(
  responseInterceptor.success,
  responseInterceptor.error
);
publicApi.interceptors.response.use(
  responseInterceptor.success,
  responseInterceptor.error
);

export { authApi, publicApi };
