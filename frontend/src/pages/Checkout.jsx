
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Checkout = () => {
  const navigate = useNavigate();

  const [cart] = useState(() =>
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    postalCode: "",
    notes: "",
  });

  const getPrice = (price) => {
    return Number(String(price ?? "").replace(/[^0-9.]/g, "")) || 0;
  };

  const subtotal = cart.reduce(
    (total, item) => total + getPrice(item.price) * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/shop");
      return;
    }

    const order = {
      orderId: Date.now(),
      customer: formData,
      products: cart,
      subtotal,
      paymentMethod,
      orderDate: new Date().toISOString(),
      status: "Pending",
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    existingOrders.push(order);

    localStorage.setItem("orders", JSON.stringify(existingOrders));
    localStorage.removeItem("cart");

    window.dispatchEvent(new Event("storage"));

    alert("Your demo order has been placed successfully!");

    navigate("/");
  };

  const inputStyle =
    "w-full border border-[#D5D5D5] px-4 py-3 text-sm text-[#282828] outline-none focus:border-[#D6C7AA] transition";

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* CHECKOUT HERO */}
      <section className="bg-[#282828] py-16 text-center">
        <p className="text-[#D6C7AA] text-xs tracking-[4px] uppercase mb-4">
          ALMOST YOURS
        </p>

        <h1 className="text-white text-4xl md:text-5xl font-light">
          Checkout
        </h1>
      </section>

      {/* CHECKOUT CONTENT */}
      <section className="bg-[#F6F6F6] py-16 md:py-24">
        <div className="max-w-[1250px] mx-auto px-6 md:px-12">

          {cart.length === 0 ? (
            <div className="bg-white p-12 text-center">
              <h2 className="text-2xl text-[#282828] mb-4">
                Your Cart is Empty
              </h2>

              <button
                onClick={() => navigate("/shop")}
                className="bg-[#282828] text-white px-8 py-3 text-xs tracking-widest uppercase cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder}>
              <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10">

                {/* LEFT SIDE */}
                <div className="space-y-8">

                  {/* CUSTOMER INFORMATION */}
                  <div className="bg-white p-6 md:p-9">
                    <h2 className="text-2xl text-[#282828] mb-7">
                      Customer Information
                    </h2>

                    <div className="space-y-5">

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={inputStyle}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={inputStyle}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Phone Number *
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="03XXXXXXXXX"
                          className={inputStyle}
                          required
                        />
                      </div>

                    </div>
                  </div>

                  {/* SHIPPING ADDRESS */}
                  <div className="bg-white p-6 md:p-9">
                    <h2 className="text-2xl text-[#282828] mb-7">
                      Shipping Address
                    </h2>

                    <div className="space-y-5">

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          City *
                        </label>

                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Your city"
                          className={inputStyle}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Complete Address *
                        </label>

                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="House number, street, area..."
                          rows="4"
                          className={inputStyle}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Postal Code
                        </label>

                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleChange}
                          placeholder="Postal code"
                          className={inputStyle}
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[#555555] mb-2">
                          Order Notes (Optional)
                        </label>

                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          placeholder="Any special delivery instructions?"
                          rows="3"
                          className={inputStyle}
                        />
                      </div>

                    </div>
                  </div>

                  {/* PAYMENT METHOD */}
                  <div className="bg-white p-6 md:p-9">
                    <h2 className="text-2xl text-[#282828] mb-7">
                      Payment Method
                    </h2>

                    <div className="space-y-4">

                      {[
                        {
                          value: "COD",
                          title: "Cash on Delivery",
                          description: "Pay when your order arrives.",
                        },
                        {
                          value: "JazzCash / Easypaisa",
                          title: "JazzCash / Easypaisa",
                          description: "Payment instructions will be shared after order confirmation.",
                        },
                        {
                          value: "Bank Transfer",
                          title: "Bank Transfer",
                          description: "Bank transfer instructions will be shared after order confirmation.",
                        },
                      ].map((method) => (
                        <label
                          key={method.value}
                          className={`flex items-start gap-4 border p-4 cursor-pointer transition ${
                            paymentMethod === method.value
                              ? "border-[#D6C7AA] bg-[#F6F6F6]"
                              : "border-[#E5E5E5]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.value}
                            checked={paymentMethod === method.value}
                            onChange={(e) =>
                              setPaymentMethod(e.target.value)
                            }
                            className="mt-1 accent-[#282828]"
                          />

                          <div>
                            <p className="text-sm text-[#282828] font-medium">
                              {method.title}
                            </p>

                            <p className="text-xs text-[#777777] mt-1">
                              {method.description}
                            </p>
                          </div>
                        </label>
                      ))}

                    </div>
                  </div>

                </div>

                {/* RIGHT SIDE - ORDER SUMMARY */}
                <div>
                  <div className="bg-white p-6 md:p-8 lg:sticky lg:top-8">

                    <h2 className="text-2xl text-[#282828] mb-7">
                      Your Order
                    </h2>

                    <div className="space-y-5 mb-7">

                      {cart.map((item, index) => (
                        <div
                          key={`${item.id}-${item.size}-${item.color}-${index}`}
                          className="flex gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-24 object-cover bg-[#F6F6F6]"
                          />

                          <div className="flex-1">
                            <h3 className="text-sm text-[#282828]">
                              {item.name}
                            </h3>

                            <p className="text-xs text-[#777777] mt-2">
                              Size: {item.size} | Color: {item.color}
                            </p>

                            <p className="text-xs text-[#777777] mt-1">
                              Quantity: {item.quantity}
                            </p>

                            <p className="text-sm text-[#282828] mt-2">
                              Rs. {(getPrice(item.price) * item.quantity).toLocaleString("en-PK")}
                            </p>
                          </div>
                        </div>
                      ))}

                    </div>

                    <div className="border-t border-[#E5E5E5] pt-5 space-y-4">

                      <div className="flex justify-between text-sm">
                        <span className="text-[#777777]">Subtotal</span>
                        <span className="text-[#282828]">
                          Rs. {subtotal.toLocaleString("en-PK")}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-[#777777]">Shipping</span>
                        <span className="text-[#282828]">
                          {subtotal >= 3000
                            ? "Free"
                            : "To be confirmed"}
                        </span>
                      </div>

                      <div className="border-t border-[#E5E5E5] pt-4 flex justify-between">
                        <span className="text-base font-medium text-[#282828]">
                          Total
                        </span>

                        <span className="text-lg font-medium text-[#282828]">
                          Rs. {subtotal.toLocaleString("en-PK")}
                        </span>
                      </div>

                      <p className="text-xs text-[#777777] leading-5">
                        Orders above Rs. 3,000 qualify for free shipping.
                        Delivery charges for other orders will be confirmed.
                      </p>

                    </div>

                    <button
                      type="submit"
                      className="w-full mt-8 bg-[#282828] text-white py-4 text-xs tracking-[2px] uppercase hover:bg-[#D6C7AA] hover:text-[#282828] transition duration-300 cursor-pointer"
                    >
                      Place Order
                    </button>

                    <p className="text-[11px] text-center text-[#999999] mt-4 leading-5">
                      By placing your order, you agree to our store policies.
                    </p>

                  </div>
                </div>

              </div>
            </form>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Checkout;
