import api from "../api/axios";

export const getCart = async () => {
  try {
    const res = await api.get("/cart");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch cart";
  }
};

export const addToCart = async (productId, quantity = 1) => {
  try {
    const res = await api.post("/cart/add", { productId, quantity });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to add to cart";
  }
};

export const updateCartItem = async (productId, quantity) => {
  try {
    const res = await api.put(`/cart/update/${productId}`, { quantity });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to update cart";
  }
};

export const removeFromCart = async (productId) => {
  try {
    const res = await api.delete(`/cart/remove/${productId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to remove from cart";
  }
};

export const clearCart = async () => {
  try {
    const res = await api.delete("/cart/clear");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to clear cart";
  }
};

export const applyCoupon = async (couponCode) => {
  try {
    const res = await api.post("/cart/apply-coupon", { code: couponCode });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Invalid coupon code";
  }
};

export const placeOrder = async (orderData) => {
  try {
    const res = await api.post("/orders/place", orderData);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to place order";
  }
};

export const getOrders = async () => {
  try {
    const res = await api.get("/orders");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch orders";
  }
};

export const getOrderById = async (id) => {
  try {
    const res = await api.get(`/orders/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch order";
  }
};