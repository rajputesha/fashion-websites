
// import React, { useContext, useState } from "react";
// import { FaTrash, FaArrowRight, FaHeart } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { CartContext } from "../context/CartContext";
// import "./CartPage.css";

// const CartPage = () => {
//   const { cart, increment, decrement, removeItem } =
//     useContext(CartContext);

//   const [promo, setPromo] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [deliveryFee, setDeliveryFee] = useState(15);
//   const [wishlist, setWishlist] = useState([]);

//   //  USER GET (IMPORTANT)
//   const user = JSON.parse(localStorage.getItem("user"));
//   const navigate = useNavigate();
//   //  IMPORTANT: backend se aane wale data ko use karo
//   const mergedCart = cart.map((item) => ({
//     product_id: item.product_id,
//     title: item.title,
//     price: item.price,
//     img: item.image
//       ? `http://localhost:5000/uploads/${item.image}`
//       : "https://via.placeholder.com/100",
//     quantity: item.quantity,
//   }));

//   const totalPrice = mergedCart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   //  PROMO API CALL
//   const applyPromo = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/promo", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           code: promo,
//           total: totalPrice,
//         }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setDiscount(data.discountAmount);
//       } else {
//         alert("Invalid Code ");
//       }

//       if (totalPrice > 1000) {
//         setDeliveryFee(0);
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const finalTotal = totalPrice - discount + deliveryFee;

//   const placeOrder = async () => {
//     if (!user) {
//       alert("Please login first ");
//       return;
//     }

//     if (mergedCart.length === 0) {
//       alert("Cart is empty ");
//       return;
//     }

//     try {
//       const orderData = {
//         user_id: user._id,
//         products: mergedCart,
//         total_price: finalTotal,
//         address: "Punjab, India",
//       };

//       const res = await fetch("http://localhost:5000/orders", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(orderData),
//       });

//       const data = await res.json();

//       if (data.success) {
//         alert(" Order placed successfully!");

//         //  optional: cart clear (agar tumne function banaya ho)
//         // clearCart();

//       } else {
//         alert("Something went wrong ");
//       }
//     } catch (err) {
//       console.log(err);
//       alert("Server error ");
//     }
//   };

//   const toggleWishlist = (id) => {
//     setWishlist((prev) =>
//       prev.includes(id)
//         ? prev.filter((i) => i !== id)
//         : [...prev, id]
//     );
//   };

//   return (
//     <div className="cart-page">

//       {mergedCart.length === 0 && (
//         <div className="empty-cart">
//           Your cart is empty
//         </div>
//       )}

//       {/* LEFT */}
//       <div className="cart-left">
//         <h2>Shopping Cart</h2>

//         {mergedCart.map((item) => (
//           <div className="cart-item fade-in" key={item.product_id}>

//             <div className="image-box">
//               <img src={item.img} alt={item.title} />

//               {discount > 0 && (
//                 <span className="discount-badge">
//                   -{Math.round((discount / totalPrice) * 100)}%
//                 </span>
//               )}
//             </div>

//             <div className="item-details">
//               <h4>{item.title}</h4>
//               <p className="stock">In stock</p>

//               <div className="qty-box">
//                 <button onClick={() => decrement(item.product_id)}>-</button>
//                 <span>{item.quantity}</span>
//                 <button onClick={() => increment(item.product_id)}>+</button>
//               </div>

//               <div className="actions">
//                 <button
//                   className="delete-btn"
//                   onClick={() => removeItem(item.product_id)}
//                 >
//                   <FaTrash />
//                 </button>

//                 <button
//                   className={`wishlist-btn ${wishlist.includes(item.product_id)
//                       ? "active"
//                       : ""
//                     }`}
//                   onClick={() =>
//                     toggleWishlist(item.product_id)
//                   }
//                 >
//                   <FaHeart />
//                 </button>
//               </div>
//             </div>

//             <div className="item-price">₹{item.price}</div>
//           </div>
//         ))}
//       </div>

//       {/* RIGHT */}
//       <div className="cart-right">
//         <h3>Order Summary</h3>

//         <div className="summary-row">
//           <span>Subtotal</span>
//           <span>₹{totalPrice}</span>
//         </div>

//         <div className="summary-row discount">
//           <span>Discount</span>
//           <span>-₹{discount}</span>
//         </div>

//         <div className="summary-row">
//           <span>Delivery Fee</span>
//           <span>₹{deliveryFee}</span>
//         </div>

//         <hr />

//         <div className="summary-row total">
//           <span>Total</span>
//           <span>₹{finalTotal}</span>
//         </div>

//         {discount > 0 && (
//           <p className="saved-text">
//             You saved ₹{discount}
//           </p>
//         )}

//         <div className="promo-box">
//           <input
//             type="text"
//             placeholder="Add promo code"
//             value={promo}
//             onChange={(e) => setPromo(e.target.value)}
//           />
//           <button className="apply-btn" onClick={applyPromo}>
//             Apply
//           </button>
//         </div>

//         {discount > 0 && (
//           <p className="promo-success">
//             Promo Applied
//           </p>
//         )}

//         <button
//           className="checkout-btn"
//           onClick={() => navigate("/place-order")}
//         >
//           Place Order <FaArrowRight />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CartPage;

// import React, { useContext, useState } from "react";
// import { FaTrash, FaArrowRight, FaHeart, FaShieldAlt, FaTruck, FaUndo } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { CartContext } from "../context/CartContext";
// import "./CartPage.css";

// const CartPage = () => {
//   const { cart, increment, decrement, removeItem } = useContext(CartContext);

//   const [promo, setPromo] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [deliveryFee, setDeliveryFee] = useState(15);
//   const [wishlist, setWishlist] = useState([]);

//   // USER GET (IMPORTANT)
//   const user = JSON.parse(localStorage.getItem("user"));
//   const navigate = useNavigate();

//   // IMPORTANT: backend se aane wale data ko use karo
//   const mergedCart = cart.map((item) => ({
//     product_id: item.product_id,
//     title: item.title,
//     price: item.price,
//     img: item.image
//       ? `http://localhost:5000/uploads/${item.image}`
//       : "https://via.placeholder.com/100",
//     quantity: item.quantity,
//   }));

//   const totalPrice = mergedCart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   // PROMO API CALL
//   const applyPromo = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/promo", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           code: promo,
//           total: totalPrice,
//         }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setDiscount(data.discountAmount);
//       } else {
//         alert("Invalid Code ");
//       }

//       if (totalPrice > 1000) {
//         setDeliveryFee(0);
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const finalTotal = totalPrice - discount + deliveryFee;

//   const placeOrder = async () => {
//     if (!user) {
//       alert("Please login first ");
//       return;
//     }

//     if (mergedCart.length === 0) {
//       alert("Cart is empty ");
//       return;
//     }

//     try {
//       const orderData = {
//         user_id: user._id,
//         products: mergedCart,
//         total_price: finalTotal,
//         address: "Punjab, India",
//       };

//       const res = await fetch("http://localhost:5000/orders", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(orderData),
//       });

//       const data = await res.json();

//       if (data.success) {
//         alert(" Order placed successfully!");
//         // optional: cart clear (agar tumne function banaya ho)
//         // clearCart();
//       } else {
//         alert("Something went wrong ");
//       }
//     } catch (err) {
//       console.log(err);
//       alert("Server error ");
//     }
//   };

//   const toggleWishlist = (id) => {
//     setWishlist((prev) =>
//       prev.includes(id)
//         ? prev.filter((i) => i !== id)
//         : [...prev, id]
//     );
//   };

//   return (
//     <div className="cart-wrapper">
//       <div className="cart-header">
//         <h1>Shopping Cart</h1>
//       </div>

//       {mergedCart.length === 0 ? (
//         <div className="empty-cart-card">
//           <h3>Your cart is empty</h3>
//           <p>Add items to your cart to see them here.</p>
//         </div>
//       ) : (
//         <div className="cart-page">
//           {/* LEFT SECTION */}
//           <div className="cart-left">
//             {mergedCart.map((item) => (
//               <div className="cart-item fade-in" key={item.product_id}>
//                 <div className="image-box">
//                   <img src={item.img} alt={item.title} />
//                   {discount > 0 && (
//                     <span className="discount-badge">
//                       -{Math.round((discount / totalPrice) * 100)}%
//                     </span>
//                   )}
//                 </div>

//                 <div className="item-details">
//                   <div className="item-title-row">
//                     <h4>{item.title}</h4>
//                     <button
//                       className="delete-btn"
//                       onClick={() => removeItem(item.product_id)}
//                       title="Remove item"
//                     >
//                       <FaTrash />
//                     </button>
//                   </div>
//                   <p className="stock">In stock</p>

//                   <div className="item-bottom-row">
//                     <div className="qty-box">
//                       <button onClick={() => decrement(item.product_id)}>-</button>
//                       <span>{item.quantity}</span>
//                       <button onClick={() => increment(item.product_id)}>+</button>
//                     </div>

//                     <div className="actions">
//                       <button
//                         className={`wishlist-btn ${
//                           wishlist.includes(item.product_id) ? "active" : ""
//                         }`}
//                         onClick={() => toggleWishlist(item.product_id)}
//                         title="Add to Wishlist"
//                       >
//                         <FaHeart />
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="item-price">
//                   ₹{(item.price * item.quantity).toLocaleString()}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* RIGHT SECTION - ORDER SUMMARY */}
//           <div className="cart-right">
//             <h3>Order Summary</h3>

//             <div className="summary-row">
//               <span>Subtotal</span>
//               <span>₹{totalPrice.toLocaleString()}</span>
//             </div>

//             <div className="summary-row discount">
//               <span>Discount</span>
//               <span>-₹{discount.toLocaleString()}</span>
//             </div>

//             <div className="summary-row">
//               <span>Shipping</span>
//               <span className={deliveryFee === 0 ? "free-text" : ""}>
//                 {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
//               </span>
//             </div>

//             <hr className="divider" />

//             <div className="summary-row total">
//               <span>Total</span>
//               <span>₹{finalTotal.toLocaleString()}</span>
//             </div>

//             {discount > 0 && (
//               <p className="saved-text">You saved ₹{discount}!</p>
//             )}

//             {/* PROMO CODE SECTION */}
//             <div className="promo-container">
//               <label className="promo-label">PROMO CODE</label>
//               <div className="promo-box">
//                 <input
//                   type="text"
//                   placeholder="Enter code"
//                   value={promo}
//                   onChange={(e) => setPromo(e.target.value)}
//                 />
//                 <button className="apply-btn" onClick={applyPromo}>
//                   Apply
//                 </button>
//               </div>
//               {discount > 0 && (
//                 <p className="promo-success">Promo Applied Successfully</p>
//               )}
//             </div>
// <div className="available-coupons" style={{ marginTop: "10px", fontSize: "13px", color: "#666" }}>
//   <p style={{ margin: "0 0 5px 0", fontWeight: "600" }}>Available Coupons:</p>
//   <span 
//     onClick={() => setPromo("SAVE20")} 
//     style={{ background: "#e0e7ff", color: "#1d4ed8", padding: "2px 8px", borderRadius: "4px", cursor: "pointer", marginRight: "8px", display: "inline-block" }}
//   >
//     SAVE20 (20% Off)
//   </span>
//   <span 
//     onClick={() => setPromo("FLAT100")} 
//     style={{ background: "#d1fae5", color: "#065f46", padding: "2px 8px", borderRadius: "4px", cursor: "pointer", display: "inline-block" }}
//   >
//     FLAT100 (₹100 Off)
//   </span>
// </div>
//             <button
//               className="checkout-btn"
//               onClick={() => {
//                 placeOrder();
//                 navigate("/place-order");
//               }}
//             >
//               Proceed to Checkout <FaArrowRight />
//             </button>

//             <p className="terms-text">
//               By proceeding to checkout, you agree to our Terms of Service and Privacy Policy. All taxes are calculated at final step.
//             </p>

//             <div className="trust-badges">
//               <div title="Secure Payment"><FaShieldAlt /></div>
//               <div title="Fast Delivery"><FaTruck /></div>
//               <div title="Easy Return"><FaUndo /></div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;


import React, { useContext, useState } from "react";
import { FaTrash, FaArrowRight, FaHeart, FaShieldAlt, FaTruck, FaUndo } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./CartPage.css";

const CartPage = () => {
  // const { cart, increment, decrement, removeItem } = useContext(CartContext);
// const { cart, increment, decrement, removeItem, discount, setDiscount, appliedCode, setAppliedCode } = useContext(CartContext);
//   const [promo, setPromo] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [deliveryFee, setDeliveryFee] = useState(15);
//   const [wishlist, setWishlist] = useState([]);
//   const [promoMessage, setPromoMessage] = useState(""); // Backend ke messages dikhane ke liye
//   const [appliedCode, setAppliedCode] = useState("");   // Successfully applied coupon name

//   const user = JSON.parse(localStorage.getItem("user"));
//   const navigate = useNavigate();
const { cart, increment, decrement, removeItem, discount, setDiscount, appliedCode, setAppliedCode } = useContext(CartContext);

  const [promo, setPromo] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(15);
  const [wishlist, setWishlist] = useState([]);
  const [promoMessage, setPromoMessage] = useState(""); 

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const mergedCart = cart.map((item) => ({
    product_id: item.product_id,
    title: item.title,
    price: item.price,
    img: item.image
      ? `http://localhost:5000/uploads/${item.image}`
      : "https://via.placeholder.com/100",
    quantity: item.quantity,
  }));

  const totalPrice = mergedCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ADVANCED PROMO API CALL
  const applyPromo = async () => {
    if (!promo.trim()) {
      alert("Please enter a promo code");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/promo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: promo,
          total: totalPrice,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setDiscount(data.discountAmount);
        setAppliedCode(promo.toUpperCase());
        setPromoMessage(data.message || "Promo applied successfully!");
      } else {
        setDiscount(0);
        setAppliedCode("");
        setPromoMessage(data.message || "Invalid Code");
        alert(data.message || "Invalid Code");
      }

      // Delivery Fee Logic (Agar total 1000 se upar hai toh free)
      if (totalPrice > 1000) {
        setDeliveryFee(0);
      }
    } catch (err) {
      console.log(err);
      alert("Server error while applying promo.");
    }
  };

  const finalTotal = totalPrice - discount + deliveryFee;

  const placeOrder = async () => {
    if (!user) {
      alert("Please login first ");
      navigate("/login");
      return;
    }

    if (mergedCart.length === 0) {
      alert("Cart is empty ");
      return;
    }

    try {
      const orderData = {
        user_id: user._id,
        products: mergedCart,
        total_price: finalTotal,
        discount_applied: discount,
        address: "Punjab, India",
      };

      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Order placed successfully!");
        navigate("/order-success"); // Ya apna desired route
      } else {
        alert(data.message || "Something went wrong ");
      }
    } catch (err) {
      console.log(err);
      alert("Server error ");
    }
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="cart-wrapper">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
      </div>

      {mergedCart.length === 0 ? (
        <div className="empty-cart-card">
          <h3>Your cart is empty</h3>
          <p>Add items to your cart to see them here.</p>
        </div>
      ) : (
        <div className="cart-page">
          {/* LEFT SECTION */}
          <div className="cart-left">
            {mergedCart.map((item) => (
              <div className="cart-item fade-in" key={item.product_id}>
                <div className="image-box">
                  <img src={item.img} alt={item.title} />
                  {discount > 0 && (
                    <span className="discount-badge">
                      -{Math.round((discount / totalPrice) * 100)}%
                    </span>
                  )}
                </div>

                <div className="item-details">
                  <div className="item-title-row">
                    <h4>{item.title}</h4>
                    <button
                      className="delete-btn"
                      onClick={() => removeItem(item.product_id)}
                      title="Remove item"
                    >
                      <FaTrash />
                    </button>
                  </div>
                  <p className="stock">In stock</p>

                  <div className="item-bottom-row">
                    <div className="qty-box">
                      <button onClick={() => decrement(item.product_id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increment(item.product_id)}>+</button>
                    </div>

                    <div className="actions">
                      <button
                        className={`wishlist-btn ${
                          wishlist.includes(item.product_id) ? "active" : ""
                        }`}
                        onClick={() => toggleWishlist(item.product_id)}
                        title="Add to Wishlist"
                      >
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="item-price">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SECTION - ORDER SUMMARY */}
          <div className="cart-right">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>

            <div className="summary-row discount">
              <span>Discount {appliedCode ? `(${appliedCode})` : ""}</span>
              <span>-₹{discount.toLocaleString()}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className={deliveryFee === 0 ? "free-text" : ""}>
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </span>
            </div>

            <hr className="divider" />

            <div className="summary-row total">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString()}</span>
            </div>

            {discount > 0 && (
              <p className="saved-text">You saved ₹{discount}!</p>
            )}

            {/* PROMO CODE SECTION */}
            <div className="promo-container">
              <label className="promo-label">PROMO CODE</label>
              <div className="promo-box">
                <input
                  type="text"
                  placeholder="Enter code (e.g. SAVE20)"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <button className="apply-btn" onClick={applyPromo}>
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className={discount > 0 ? "promo-success" : "promo-error"} style={{ fontSize: "12px", marginTop: "5px", color: discount > 0 ? "green" : "red" }}>
                  {promoMessage}
                </p>
              )}
            </div>

            {/* AVAILABLE COUPONS HINT */}
            <div className="available-coupons" style={{ marginTop: "12px", fontSize: "13px", color: "#666" }}>
              <p style={{ margin: "0 0 5px 0", fontWeight: "600" }}>Recommended Coupons:</p>
              <span 
                onClick={() => setPromo("SAVE20")} 
                style={{ background: "#e0e7ff", color: "#1d4ed8", padding: "3px 8px", borderRadius: "4px", cursor: "pointer", marginRight: "8px", display: "inline-block", fontWeight: "500" }}
              >
                SAVE20 (20% Off, Min ₹1000)
              </span>
            </div>

            {/* <button
              className="checkout-btn"
              onClick={placeOrder}
            >
              Proceed to Checkout <FaArrowRight />
            </button> */}
  <button
              className="checkout-btn"
              onClick={() => {
                placeOrder();
                navigate("/place-order");
              }}
            >
              Proceed to Checkout <FaArrowRight />
            </button>
            

          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;