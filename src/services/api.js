import axios from "axios";

const BASE_URL = "http://localhost:8088";

// Create Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});



// ✅ Request Interceptor → Attach Token ONLY for Protected APIs
api.interceptors.request.use(
  (config) => {
    // Allow token only for writeBlog API
    if (config.url === "/blog" && config.method === "post") {
      // Get user object from localStorage
      const userData = localStorage.getItem("user");

      if (userData) {
        const parsedUser = JSON.parse(userData); // Parse JSON
        const accessToken = parsedUser?.accessToken;

        if (accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// ✅ Response Interceptor → Handle Token Expiration Automatically
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If token expired & request was for writeBlog
    if (
      error.response &&
      error.response.status === 403 &&
      !originalRequest._retry &&
      originalRequest.url === "/blog" &&
      originalRequest.method === "post"
    ) {
      originalRequest._retry = true;

      try {
        // Get refresh token from local storage
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) {
          window.location.href = "/login";
          return Promise.reject(error);
        }

        // Call refresh token API
        const res = await axios.post(`${BASE_URL}/api/auth/refresh`, {
          refreshToken,
        });

        if (res.status === 200) {
          const newAccessToken = res.data.accessToken;

          // Save new token
          localStorage.setItem("accessToken", newAccessToken);

          // Retry original request with new token
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch (err) {
        console.error("Refresh token expired. Please login again.");
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

/* -----------------------------
   AUTHENTICATION APIs (NO TOKEN)
----------------------------- */
export const loginUser = (email, password) => {
  return api.post("/api/auth/login", { email, password });
};

export const signUpUser = (userName, email, password) => {
  return api.post("/api/auth/signup", { userName, email, password });
};

/* -----------------------------
   BLOG APIs
----------------------------- */
export const getAllBlogs = () => {
  return api.get("/blog"); // ✅ No token needed
};


export const writeBlog = (formData) => {
  return api.post("/blog", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export const logoutUser = (refreshToken) => {
  return axios.post("http://localhost:8088/api/auth/logout", { refreshToken });
};


export const getUserById = (userId) => api.get(`/user/${userId}`);

export default api;
