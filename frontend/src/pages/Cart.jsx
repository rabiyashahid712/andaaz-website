
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Cart = () => {
    const navigate = useNavigate();
    const getPrice = (price) => {
  const value = Number(
    String(price ?? "").replace(/[^0-9.]/g, "")
  );

  return Number.isFinite(value) ? value : 0;
};
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
  setCart(updatedCart);
  localStorage.setItem("cart", JSON.stringify(updatedCart));

  window.dispatchEvent(new Event("storage"));
};

  const changeQuantity = (index, amount) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = Math.max(
      1,
      updatedCart[index].quantity + amount
    );
    updateCart(updatedCart);
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    updateCart(updatedCart);
  };

  const subtotal = cart.reduce(
  (total, item) => total + getPrice(item.price) * item.quantity,
  0
);

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <section className="min-h-[60vh] bg-white pt-15 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">

          <h1 className="text-3xl md:text-[30] font-normal text-[#282828]">
            Your Shopping Cart
          </h1>

          <p className="text-gray-500 mt-3">
            Review your selected items before checkout.
          </p>

          {cart.length === 0 ? (
            <div className="border-t border-gray-200 mt-10 pt-10 text-center">
              <h2 className="text-xl text-[#282828]">
                Your cart is currently empty.
              </h2>

              <Link
                to="/shop"
                className="inline-block mt-7 bg-[#D6C7AA] text-[#282828] px-8 py-3 text-sm hover:bg-black hover:text-white transition"
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          ) : (
            <div className="mt-10">
              <div className="space-y-6">

                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="flex flex-col sm:flex-row gap-5 border-b border-gray-200 pb-6"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-36 object-cover"
                    />

                    <div className="flex-1">
                      <h2 className="text-lg text-[#282828]">
                        {item.name}
                      </h2>

                      <p className="text-sm text-gray-500 mt-2">
                        Color: {item.color}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        Size: {item.size}
                      </p>

                      <p className="text-sm text-[#282828] mt-2">
                        Rs. {getPrice(item.price).toLocaleString("en-PK")}
                      </p>

                      <div className="flex items-center gap-3 mt-4">
                        <button
                          onClick={() => changeQuantity(index, -1)}
                          className="w-8 h-8 border border-gray-300"
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => changeQuantity(index, 1)}
                          className="w-8 h-8 border border-gray-300"
                        >
                          +
                        </button>

                        <button
                          onClick={() => removeItem(index)}
                          className="text-xs text-red-600 ml-4 underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <p className="font-medium text-[#282828]">
                      Rs. {(getPrice(item.price) * item.quantity).toLocaleString("en-PK")}
                    </p>
                  </div>
                ))}

              </div>

              <div className="max-w-sm ml-auto mt-10 border-t border-gray-200 pt-6">
                <div className="flex justify-between text-lg">
                  <span>Subtotal</span>
                  <span className="font-semibold">
                    Rs. {subtotal.toLocaleString("en-PK")}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mt-3 mb-5">
                  Shipping charges will be calculated at checkout.
                </p>

                <button
  onClick={() => navigate("/checkout")}
  className="w-full bg-[#282828] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#D6C7AA] hover:text-[#282828] transition cursor-pointer"
>
  Proceed to Checkout
</button>

                <Link
                  to="/shop"
                  className="block text-center mt-5 text-sm underline text-gray-600"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Cart;
