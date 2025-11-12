{/*
   import axios from "axios";

// in production, there's no localhost so we have to make this dynamic
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api";

const api = axios.create({
  baseURL: BASE_URL,
});

export default api;
*/}

// Create a new file: lib/mockApi.js
const mockApi = {
  get: async (url) => {
    // Return mock data for development
    return { data: [] };
  },
  post: async (url, data) => {
    // Simulate successful creation
    return { data: { ...data, _id: Date.now().toString() } };
  },
  put: async (url, data) => {
    return { data: { ...data } };
  },
  delete: async (url) => {
    return { data: { success: true } };
  },
  patch: async (url) => {
    return { data: { success: true } };
  }
};

export default mockApi;