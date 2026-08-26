import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  
  // Naye states discount aur appliedCode ke liye
  const [discount, setDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");

  const getUserId = () => {
    return Number(localStorage.getItem("userId"));
  };

  const fetchCart = async () => {
    const userId = getUserId();
    if (!userId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/cart/${userId}`
      );

      setCart(res.data || []);
    } catch (err) {
      console.log("Fetch Cart Error:", err);
    }
  };

  const addToCart = async (product) => {
    const userId = getUserId();

    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId,
        productId: product.id,
      });

      fetchCart();
    } catch (err) {
      console.log("Add Error:", err);
    }
  };

  const removeItem = async (productId) => {
    const userId = getUserId();

    try {
      await axios.delete(
        `http://localhost:5000/api/cart/delete/${userId}/${productId}`
      );

      fetchCart();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  // INCREMENT
  const increment = async (productId) => {
    const userId = getUserId();

    try {
      await axios.put("http://localhost:5000/api/cart/update", {
        userId,
        productId,
        type: "inc",
      });

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  // DECREMENT
  const decrement = async (productId) => {
    const userId = getUserId();

    try {
      await axios.put("http://localhost:5000/api/cart/update", {
        userId,
        productId,
        type: "dec",
      });

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  // SAVE FOR LATER
  const saveItem = async (productId) => {
    const userId = getUserId();

    try {
      await axios.post("http://localhost:5000/api/cart/save", {
        userId,
        productId,
      });

      fetchCart();
    } catch (err) {
      console.log("Save Error:", err);
    }
  };

  // CHECKOUT
  const checkout = async () => {
    const userId = getUserId();

    try {
      await axios.post("http://localhost:5000/api/cart/checkout", {
        userId,
      });

      alert("Order Placed Successfully 🎉");
      setCart([]);
      setDiscount(0);
      setAppliedCode("");
    } catch (err) {
      console.log("Checkout Error:", err);
    }
  };
// LOAD CART
  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        discount,
        setDiscount,
        appliedCode,
        setAppliedCode,
        addToCart,
        removeItem,
        increment,
        decrement,
        saveItem,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;