
// import React, { useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "./PlaceOrder.css";
// import Swal from "sweetalert2";
// const PlaceOrder = () => {
//   const { cart } = useContext(CartContext);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     payment: "COD",
//     coupon: "",
//     notes: "",
//     saveAddress: false,
//     terms: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setForm({
//       ...form,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };

//   const subtotal = cart.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   const shipping = subtotal > 1000 ? 0 : 50;
//   const discount = form.coupon === "DISCOUNT10" ? subtotal * 0.1 : 0;

//   const total = subtotal + shipping - discount;

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("http://localhost:5000/api/orders", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_id: 1,
//         name: form.name,
//         email: form.email,
//         phone: form.phone,
//         address: form.address,
//         city: form.city,
//         state: form.state,
//         pincode: form.pincode,
//         payment: form.payment,
//         notes: form.notes,
//         products: cart,
//         total_price: total
//       })
//     });

//     const data = await res.json();
//     console.log("FULL RESPONSE ", data);

//     if (data.success) {
//       Swal.fire({
//         title: "Order Placed Successfully!",
//         text: "Your order has been confirmed.",
//         icon: "success",
//         confirmButtonText: "OK",
//         confirmButtonColor: "#ff9900",
//       });
//     } else {
//       Swal.fire({
//         title: "Order Failed",
//         text: "Something went wrong.",
//         icon: "error",
//         confirmButtonText: "Try Again",
//       });
//     }

//   } catch (err) {
//     console.log(err);
//     Swal.fire({
//       title: "Server Error",
//       text: "Please try again later.",
//       icon: "error"
//     });
//   }
// };

//   return (
//   <div className="amazon-checkout">

//     <div className="checkout-left">
//       <h2>Checkout</h2>

//       <form onSubmit={handleSubmit} className="amazon-form">

//         <div className="section">
//           <h3>Your Details</h3>
//           <input name="name" placeholder="Full Name" onChange={handleChange} required />
//           <input name="email" placeholder="Email Address" onChange={handleChange} required />
//           <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
//         </div>

//         <div className="section">
//           <h3>Delivery Address</h3>
//           <textarea name="address" placeholder="Full Address" onChange={handleChange} required />

//           <div className="row">
//             <input name="city" placeholder="City" onChange={handleChange} required />
//             <input name="state" placeholder="State" onChange={handleChange} required />
//           </div>

//           <input name="pincode" placeholder="Pincode" onChange={handleChange} required />
//         </div>

//         <div className="section">
//           <h3>Payment</h3>
//           <select name="payment" onChange={handleChange}>
//             <option value="COD">Cash on Delivery</option>
//             <option value="Online">Online Payment</option>
//           </select>
//         </div>

//         <div className="section">
//           <h3>Coupon</h3>
//           <input name="coupon" placeholder="Enter coupon (DISCOUNT10)" onChange={handleChange} />
//         </div>

//         <div className="section">
//           <label>
//             <input type="checkbox" name="terms" onChange={handleChange} />
//             I agree to Terms & Conditions
//           </label>
//         </div>

//         <button type="submit" className="amazon-btn">
//           Place Order
//         </button>

//       </form>
//     </div>

//     {/* RIGHT SIDE - ORDER SUMMARY */}
//     <div className="checkout-right">
//       <h3>Order Summary</h3>

//       {cart.map((item) => (
//         <div key={item.product_id} className="item">
//           <span>{item.title} × {item.quantity}</span>
//           <span>₹{item.price * item.quantity}</span>
//         </div>
//       ))}

//       <hr />

//       <p>Subtotal: ₹{subtotal}</p>
//       <p>Shipping: ₹{shipping}</p>
//       <p>Discount: ₹{discount}</p>

//       <h2>Total: ₹{total}</h2>
//     </div>

//   </div>
// );
// };

// export default PlaceOrder;

import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./PlaceOrder.css";
import Swal from "sweetalert2";

const PlaceOrder = () => {
  // Context se discount aur appliedCode bhi nikal liya
  const { cart, discount, appliedCode, setDiscount, setAppliedCode } = useContext(CartContext);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "COD",
    coupon: appliedCode || "", // Agar pehle se applied hai toh dikhega
    notes: "",
    saveAddress: false,
    terms: false,
  });

  const [promoMessage, setPromoMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 1000 ? 0 : 15;

  // --- CHECKOUT PAGE PAR BHI COUPON APPLY KARNE KA LOGIC ---
  const applyPromo = async () => {
    if (!form.coupon.trim()) {
      Swal.fire("Error", "Please enter a promo code", "warning");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: form.coupon,
          total: subtotal,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setDiscount(data.discountAmount);
        setAppliedCode(form.coupon.toUpperCase());
        setPromoMessage(data.message || "Promo applied successfully!");
      } else {
        setDiscount(0);
        setAppliedCode("");
        setPromoMessage(data.message || "Invalid Code");
      }
    } catch (err) {
      console.log(err);
      Swal.fire("Error", "Server error while applying promo.", "error");
    }
  };

  const finalAmountWithoutCod = subtotal + shipping - discount;

  // --- COD VALIDATION LOGIC ---
  const MIN_COD_VALUE = 100;
  const MAX_COD_VALUE = 2000;
  const COD_EXTRA_FEE = 49;

  const isBlockedForCod = user && user.is_cod_blocked === true;

  let codError = "";
  if (form.payment === "COD") {
    if (isBlockedForCod) {
      codError = "COD is disabled for your account due to frequent cancellations. Please choose Online Payment.";
    } else if (finalAmountWithoutCod < MIN_COD_VALUE) {
      codError = `Minimum order value for COD is ₹${MIN_COD_VALUE}. Please use Online Payment.`;
    } else if (finalAmountWithoutCod > MAX_COD_VALUE) {
      codError = `COD is not available for orders above ₹${MAX_COD_VALUE}. Please use Online Payment.`;
    }
  }

  const codFee = (form.payment === "COD" && !codError) ? COD_EXTRA_FEE : 0;
  const total = finalAmountWithoutCod + codFee;

  // --- SAVE ORDER TO DATABASE ---
  const saveOrderToDatabase = async (paymentDetails = {}) => {
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user ? user._id : 1,
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          payment: form.payment,
          notes: form.notes,
          products: cart,
          total_price: total,
          discount_applied: discount,
          cod_fee: codFee,
          payment_details: paymentDetails,
          cancellable_until_delivery: true,
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Order success hone par discount reset kar sakte hain
        setDiscount(0);
        setAppliedCode("");
        
        Swal.fire({
          title: "Order Placed Successfully!",
          text: "Your order has been confirmed.",
          icon: "success",
          confirmButtonText: "View Orders",
          confirmButtonColor: "#2563eb",
        }).then(() => {
          navigate("/orders");
        });
      } else {
        Swal.fire({
          title: "Order Failed",
          text: data.message || "Something went wrong.",
          icon: "error",
          confirmButtonText: "Try Again",
        });
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        title: "Server Error",
        text: "Please try again later.",
        icon: "error",
      });
    }
  };

  const handleOnlinePayment = () => {
    const RAZORPAY_KEY = "YOUR_RAZORPAY_KEY_ID"; 

    if (!RAZORPAY_KEY || RAZORPAY_KEY === "YOUR_RAZORPAY_KEY_ID") {
      Swal.fire({
        title: "Online Payment",
        text: `Amount to Pay: ₹${total}.`,
        icon: "info",
        showCancelButton: true,
        confirmButtonText: "Pay Now",
        cancelButtonText: "Cancel Payment",
        confirmButtonColor: "#2563eb",
      }).then(async (result) => {
        if (result.isConfirmed) {
          const fakePaymentId = "pay_demo_" + Math.random().toString(36).substr(2, 9);
          await saveOrderToDatabase({
            payment_id: fakePaymentId,
            status: "Paid (Demo)",
          });
        }
      });
      return;
    }

    const options = {
      key: RAZORPAY_KEY,
      amount: total * 100,
      currency: "INR",
      name: "SkyGarden",
      description: "Secure Online Payment",
      handler: async function (response) {
        await saveOrderToDatabase({
          payment_id: response.razorpay_payment_id,
          status: "Paid",
        });
      },
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: { color: "#2563eb" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.payment === "COD" && codError) {
      Swal.fire({
        title: "COD Not Available",
        text: codError,
        icon: "warning",
        confirmButtonColor: "#d9534f",
      });
      return;
    }

    if (form.payment === "Online") {
      handleOnlinePayment();
    } else {
      saveOrderToDatabase({ status: "Pending (COD)" });
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-wrapper">
        
        {/* LEFT SECTION: FORM */}
        <div className="checkout-left">
          <div className="checkout-header-title">
            <h2>Secure Checkout</h2>
            <p>Complete your shipping and payment details</p>
          </div>

          <form id="checkout-form-id" onSubmit={handleSubmit} className="checkout-form">
            
            {/* SECTION 1: PERSONAL DETAILS */}
            <div className="form-card">
              <h3>1. Personal Details</h3>
              <div className="form-group">
                <input name="name" placeholder="Full Name" onChange={handleChange} required />
              </div>
              <div className="form-row">
                <input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
                <input name="phone" type="tel" placeholder="Phone Number" onChange={handleChange} required />
              </div>
            </div>

            {/* SECTION 2: SHIPPING ADDRESS */}
            <div className="form-card">
              <h3>2. Shipping Address</h3>
              <div className="form-group">
                <textarea name="address" placeholder="Street Address / House No / Apartment" onChange={handleChange} required rows="2" />
              </div>
              <div className="form-row">
                <input name="city" placeholder="City" onChange={handleChange} required />
                <input name="state" placeholder="State" onChange={handleChange} required />
              </div>
              <div className="form-group" style={{ marginTop: "12px" }}>
                <input name="pincode" placeholder="Postal Code / Pincode" onChange={handleChange} required />
              </div>
            </div>

            {/* SECTION 3: PAYMENT METHOD */}
            <div className="form-card">
              <h3>3. Select Payment Method</h3>
              
              <div className="payment-options-grid">
                <label className={`payment-option-card ${form.payment === "COD" ? "active" : ""}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="COD" 
                    checked={form.payment === "COD"} 
                    onChange={handleChange} 
                  />
                  <div>
                    <strong>Cash on Delivery (COD)</strong>
                    <p>Pay when your order arrives</p>
                  </div>
                </label>

                <label className={`payment-option-card ${form.payment === "Online" ? "active" : ""}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="Online" 
                    checked={form.payment === "Online"} 
                    onChange={handleChange} 
                  />
                  <div>
                    <strong>Online Payment</strong>
                    <p>UPI, Cards, NetBanking</p>
                  </div>
                </label>
              </div>

              {codError && (
                <div className="cod-error-box">
                  <span>⚠️ {codError}</span>
                </div>
              )}
            </div>

            {/* SECTION 4: COUPON & NOTES */}
            <div className="form-card">
              <h3>4. Offers & Instructions</h3>
              <div className="form-row" style={{ alignItems: "center" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input 
                    name="coupon" 
                    placeholder="Discount Coupon (e.g. SAVE20)" 
                    value={form.coupon}
                    onChange={handleChange} 
                  />
                  <button type="button" className="apply-promo-btn" onClick={applyPromo} style={{ padding: "0 15px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
                    Apply
                  </button>
                </div>
                <input name="notes" placeholder="Order Notes (Optional)" onChange={handleChange} />
              </div>
              {promoMessage && (
                <p style={{ fontSize: "12px", marginTop: "5px", color: discount > 0 ? "green" : "red" }}>
                  {promoMessage}
                </p>
              )}
            </div>

            <div className="terms-group">
              <label>
                <input type="checkbox" name="terms" onChange={handleChange} required />
                I agree to the <span className="highlight-link">Terms & Conditions</span> & cancellation policy.
              </label>
            </div>
          </form>
        </div>

        {/* RIGHT SECTION: ORDER SUMMARY & BUTTON INSIDE IT */}
        <div className="checkout-right">
          <div className="summary-card">
            <h3>Order Summary</h3>
            
            <div className="summary-items-list">
              {cart.map((item) => (
                <div key={item.product_id} className="summary-item">
                  <span className="item-name">{item.title} <small>× {item.quantity}</small></span>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-calc-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-calc-row">
              <span>Shipping Fee</span>
              <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            <div className="summary-calc-row">
              <span>Discount {appliedCode ? `(${appliedCode})` : ""}</span>
              <span className="discount-text">-₹{discount}</span>
            </div>
            {form.payment === "COD" && !codError && (
              <div className="summary-calc-row">
                <span>COD Handling Fee</span>
                <span>₹{COD_EXTRA_FEE}</span>
              </div>
            )}

            <div className="summary-divider"></div>

            <div className="summary-total-row">
              <span>Total Amount</span>
              <span className="grand-total">₹{total}</span>
            </div>

            <button 
              type="submit" 
              form="checkout-form-id"
              className={`place-order-btn ${form.payment === "COD" && Boolean(codError) ? "disabled-btn" : ""}`}
              disabled={form.payment === "COD" && Boolean(codError)}
            >
              {form.payment === "COD" && codError 
                ? "Switch to Online Payment" 
                : form.payment === "Online" 
                  ? `Pay ₹${total} & Place Order` 
                  : `Place Order (₹${total})`}
            </button>

            <div className="secure-badge-box">
              🔒 100% Safe and Secure Checkout
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PlaceOrder;