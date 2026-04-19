import api from "../api/axios";

export const loginUser = async (credentials) => {
  try {
    const res = await api.post("/login", credentials);
    const data = res.data;
    if (data.token) {
      return data.token;
    }
    throw new Error(data.message || "Login failed");
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Login failed";
    throw new Error(message);
  }
};

export const registerUser = async (userData) => {
  try {
    const res = await api.post("/register", userData);
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.response?.data || "Registration failed";
    throw new Error(message);
  }
};

export const getCurrentUser = async () => {
  try {
    const res = await api.get("/auth/me");
    return res.data;
  } catch (error) {
    throw error;
  }
};
