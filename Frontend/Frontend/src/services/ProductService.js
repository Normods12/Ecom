import api from "../api/axios";

export const getProducts = async (params = {}) => {
  try {
    const res = await api.get("/products", { params });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch products";
  }
};

export const getProductById = async (id) => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch product";
  }
};

export const getCategories = async () => {
  try {
    const res = await api.get("/categories");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch categories";
  }
};

export const getBrands = async () => {
  try {
    const res = await api.get("/brands");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch brands";
  }
};