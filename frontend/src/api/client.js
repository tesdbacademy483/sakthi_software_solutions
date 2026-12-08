import axios from "axios";

const ACCESS = "sakthi_access";
const REFRESH = "sakthi_refresh";

export const tokens = {
  get access() {
    return localStorage.getItem(ACCESS);
  },
  get refresh() {
    return localStorage.getItem(REFRESH);
  },
  set(access, refresh) {
    localStorage.setItem(ACCESS, access);
    if (refresh) localStorage.setItem(REFRESH, refresh);
  },
  clear() {
    localStorage.removeItem(ACCESS);
    localStorage.removeItem(REFRESH);
  },
};

// export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000/api"
).replace(/\/+$/, "");

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  if (tokens.access) config.headers.Authorization = `Bearer ${tokens.access}`;
  return config;
});

// When the access token expires, try the refresh token once and repeat the request.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const expired = error.response?.status === 401 && !original?._retried && tokens.refresh;
    if (expired && !original.url.includes("/auth/")) {
      original._retried = true;
      try {
        const { data } = await axios.post(`${API_URL}/auth/refresh/`, { refresh: tokens.refresh });
        tokens.set(data.access, data.refresh);
        original.headers.Authorization = `Bearer ${data.access}`;
        return api(original);
      } catch {
        tokens.clear();
        window.location.assign("/admin-login");
      }
    }
    return Promise.reject(error);
  }
);

export function errorText(error) {
  const data = error.response?.data;
  if (!data) return "Cannot reach the server. Check your connection.";
  if (typeof data === "string") return "Something went wrong on the server.";
  if (data.detail) return data.detail;
  return Object.entries(data)
    .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(" ") : value}`)
    .join(" | ");
}

export function mediaUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return API_URL.replace(/\/api\/?$/, "") + path;
}

export default api;
