import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";
import api from "../api/axios";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [coupon, setCoupon] = useState(null);
  const { isAuthenticated } = useContext(AuthContext);

  const fetchCart = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.get("/cart");
      const data = res.data;
      const items = data.items || data || [];
      setCartItems(items);
      setCartCount(items.length || 0);
      
      const total = items.reduce((sum, item) => {
        const price = item.product?.price || item.price || 0;
        const qty = item.quantity || 1;
        return sum + (price * qty);
      }, 0);
      setCartTotal(total);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      window.location.href = "/login";
      return;
    }
    try {
      await api.post("/cart/add", { productId, quantity });
      await fetchCart();
      return true;
    } catch (error) {
      console.error("Error adding to cart:", error);
      return false;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await api.delete(`/cart/remove/${productId}`);
      await fetchCart();
      return true;
    } catch (error) {
      console.error("Error removing from cart:", error);
      return false;
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await api.put(`/cart/update/${productId}`, { quantity });
      await fetchCart();
      return true;
    } catch (error) {
      console.error("Error updating cart:", error);
      return false;
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart/clear");
      setCartItems([]);
      setCartCount(0);
      setCartTotal(0);
      setDiscount(0);
      setCoupon(null);
      return true;
    } catch (error) {
      console.error("Error clearing cart:", error);
      return false;
    }
  };

  const applyCoupon = async (couponCode) => {
    try {
      const res = await api.post("/cart/apply-coupon", { code: couponCode });
      setDiscount(res.data.discount || 0);
      setCoupon(res.data.coupon || couponCode);
      return res.data;
    } catch (error) {
      throw error.response?.data || "Invalid coupon";
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        discount,
        coupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        fetchCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
