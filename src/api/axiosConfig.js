// import axios from "axios";

// // Common configuration
// const commonConfig = {
//   baseURL: import.meta.env.VITE_API_URL,
// };

// // Instance for authenticated requests
// const authApi = axios.create(commonConfig);

// // Instance for non-authenticated requests
// const publicApi = axios.create(commonConfig);

// // Request interceptor only for authenticated instance
// authApi.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptors (can be shared or customized per instance)
// const responseInterceptor = {
//   success: (response) => response.data,
//   error: (error) => {
//     if (error.response?.status === 401) {
//       // Clear storage
//       localStorage.removeItem("token");
//       localStorage.removeItem("userData"); // remove other user info if you store it

//       // Redirect to login page
//       // window.location.href = "/signin"; // <-- adjust to your login route
//     }
//     return Promise.reject(error);
//   },
// };

// authApi.interceptors.response.use(
//   responseInterceptor.success,
//   responseInterceptor.error
// );
// publicApi.interceptors.response.use(
//   responseInterceptor.success,
//   responseInterceptor.error
// );

// export { authApi, publicApi };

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
  (error) => Promise.reject(error)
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
