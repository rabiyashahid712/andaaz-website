
import React, { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "Classic Tailored Trouser",
    price: 1500,
    image: "/Product-1.png",
    description:
      "A timeless essential designed for effortless everyday style. Combining a clean silhouette with comfortable wear, this trouser is perfect for both casual and smart occasions.",
  },
  {
    id: 2,
    name: "Premium Formal Trouser",
    price: 1800,
    image: "/Product-2.png",
    description:
      "A refined formal trouser created for a polished and sophisticated look. An ideal choice for office wear and special occasions.",
  },
  {
    id: 3,
    name: "Modern Slim Fit Trouser",
    price: 1600,
    image: "/Product-3.png",
    description:
      "A modern slim fit design that brings together contemporary style and everyday comfort.",
  },
  {
    id: 4,
    name: "Everyday Casual Trouser",
    price: 1700,
    image: "/Product-4.png",
    description:
      "Your everyday wardrobe essential. Designed for relaxed styling and effortless comfort.",
  },
  {
    id: 5,
    name: "Essential Classic Trouser",
    price: 1500,
    image: "/Product-5.png",
    description:
      "A versatile classic trouser made for simple styling, timeless appeal, and everyday outfits.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const relatedProducts = products.filter(
    (item) => item.id !== Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("Black");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const sizes = ["28", "30", "32", "34", "36", "38", "40"];

  const colors = [
    { name: "Black", value: "#171717" },
    { name: "Navy Blue", value: "#202B45" },
    { name: "Grey", value: "#999999" },
    { name: "Beige", value: "#D6C7AA" },
    { name: "Brown", value: "#795548" },
  ];

  if (!product) {
    return (
      <>
        <AnnouncementBar />
        <Navbar />
        <div className="min-h-[400px] flex flex-col items-center justify-center">
          <h2 className="text-3xl text-[#282828] mb-5">
            Product Not Found
          </h2>
          <Link to="/shop" className="bg-[#D6C7AA] px-8 py-3">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
  if (!selectedSize) {
    alert("Please select your size first.");
    return;
  }

  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    size: selectedSize,
    color: selectedColor,
    quantity: quantity,
  };

  const existingCart = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const existingItem = existingCart.find(
    (item) =>
      item.id === cartItem.id &&
      item.size === cartItem.size &&
      item.color === cartItem.color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    existingCart.push(cartItem);
  }

  localStorage.setItem("cart", JSON.stringify(existingCart));
  window.dispatchEvent(new Event("storage"));

  alert("Product added to cart successfully!");
  navigate("/cart");
};
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* PRODUCT DETAILS SECTION */}
      <section className="bg-white pt-32 md:pt-15 pb-20">

        <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">

          {/* BREADCRUMB */}
          <div className="text-xs text-[#777777] mb-10 tracking-wide">
            <Link to="/" className="hover:text-[#A17B37]">
              Home
            </Link>
            <span className="mx-3">/</span>
            <Link to="/shop" className="hover:text-[#A17B37]">
              Shop
            </Link>
            <span className="mx-3">/</span>
            <span className="text-[#282828]">
              {product.name}
            </span>
          </div>

          {/* MAIN PRODUCT LAYOUT */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 max-w-[1150px] mx-auto">
            {/* LEFT - PRODUCT IMAGE */}
            <div>
              <div className="relative overflow-hidden bg-[#F5F5F5] aspect-[4/5] max-h-[650px] group cursor-zoom-in">
  <img
    src={product.image}
    alt={product.name}
    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-125"
  />

                {product.id === 1 && (
                  <span className="absolute top-5 left-5 bg-[#D6C7AA] text-[#282828] text-[10px] tracking-wider px-4 py-3 uppercase">
                    New Arrival
                  </span>
                )}
              </div>
            </div>

            {/* RIGHT - PRODUCT INFORMATION */}
            <div className="flex flex-col">

              <p className="text-[#A17B37] text-xs tracking-[3px] uppercase mb-5">
                TIMELESS COLLECTION
              </p>

              <h1 className="text-3xl md:text-4xl lg:text-[35px] font-light text-[#282828] leading-tight">
                {product.name}
              </h1>

              <p className="text-xl text-[#282828] mt-6">
                Rs. {product.price.toLocaleString("en-PK")}
              </p>

              <p className="text-xs text-[#777777] mt-2">
                Inclusive of all applicable taxes
              </p>

              <div className="w-full h-px bg-[#E5E5E5] my-7"></div>

              {/* PRODUCT BRIEF */}
              <div>
                <h3 className="text-sm uppercase tracking-[1.5px] text-[#282828] font-medium mb-3">
                  Product Brief
                </h3>

                <p className="text-sm text-[#777777] leading-8">
                  {product.description}
                </p>
              </div>

              {/* COLOR SELECTION */}
              <div className="mt-5">

                <div className="flex items-center gap-2 mb-5">
                  <h3 className="text-sm uppercase tracking-wider text-[#282828] font-medium">
                    Color:
                  </h3>
                  <span className="text-sm text-[#777777]">
                    {selectedColor}
                  </span>
                </div>

                <div className="flex gap-4">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      title={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-5 h-5 rounded-full border-2 transition ${
                        selectedColor === color.name
                          ? "border-[#A17B37] ring-2 ring-[#A17B37] ring-offset-2"
                          : "border-[#D5D5D5]"
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>

              {/* SIZE SELECTION */}
              <div className="mt-5">

                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-sm uppercase tracking-wider text-[#282828] font-medium">
                    Select Size
                  </h3>

                  <button
  onClick={() => setShowSizeGuide(true)}
  className="text-xs underline text-[#D6C7AA] hover:text-[#282828] cursor-pointer"
>
  Size Guide
</button>
                </div>

                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-9 h-9 border text-xs transition ${
                        selectedSize === size
                          ? "bg-[#282828] text-white border-[#282828]"
                          : "border-[#D5D5D5] text-[#555555] hover:border-[#A17B37]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY */}
              <div className="mt-5">

                <h3 className="text-sm uppercase tracking-wider text-[#282828] font-medium mb-5">
                  Quantity
                </h3>

                <div className="flex items-center border border-[#D5D5D5] w-fit">

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    className="w-8 h-8 text-xl hover:bg-[#F5F5F5]"
                  >
                    -
                  </button>

<span className="w-8 text-center text-xs">                    
    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => prev + 1)
                    }
                    className="w-8 h-8 text-sm hover:bg-[#F5F5F5]"
                  >
                    +
                  </button>

                </div>
              </div>

              {/* PURCHASE BUTTONS */}
              <div className="mt-10 flex flex-col gap-4">

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full bg-[#D6C7AA] text-[#282828] py-5 text-xs tracking-[2px] uppercase hover:bg-[#282828] hover:text-white transition duration-300"
                >
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!selectedSize) {
                      alert("Please select your size first.");
                      return;
                    }
                    alert("Buy Now checkout will be connected later.");
                  }}
                  className="w-full border border-[#282828] text-[#282828] py-5 text-xs tracking-[2px] uppercase hover:bg-[#282828] hover:text-white transition duration-300"
                >
                  Buy Now
                </button>

              </div>

              {/* SHOPPING INFORMATION */}
              <div className="mt-8 space-y-4 border-t border-[#E5E5E5] pt-6">

                <div className="flex items-center gap-3 text-sm text-[#666666]">
                  <span>✓</span>
                  <p>Cash on Delivery Available</p>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#666666]">
                  <span>✓</span>
                  <p>Delivery Across Pakistan</p>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#666666]">
                  <span>✓</span>
                  <p>Contact Us for Order Assistance</p>
                </div>

              </div>

            </div>
          </div>

          {/* PRODUCT INFORMATION ACCORDIONS */}
          <div className="mt-24 max-w-[1000px] mx-auto">

            <h2 className="text-3xl md:text-4xl font-light text-center text-[#282828] mb-12">
              Product <span className="font-['Cormorant_Garamond'] italic">Information</span>
            </h2>

            {[
              {
                title: "Product Details",
                content:
                  "A timeless trouser designed to complement your everyday wardrobe. Pair it with your favourite shirts and footwear for a polished look.",
              },
              {
                title: "Fabric & Material",
                content:
                  "Please check the individual product label for exact fabric composition and material details.",
              },
              {
                title: "Size & Fit",
                content:
                  "Available waist sizes: 28, 30, 32, 34, 36, 38 and 40. Please select your preferred size before placing your order.",
              },
              {
                title: "Care Instructions",
                content:
                  "Follow the garment care label for washing, drying and ironing instructions.",
              },
              {
                title: "Shipping & Returns",
                content:
                  "Delivery and return arrangements can be confirmed with our customer support team before placing your order.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group border-b border-[#E5E5E5]"
              >
                <summary className="flex justify-between items-center py-6 cursor-pointer list-none text-sm md:text-base text-[#282828]">
                  {item.title}

                  <span className="text-xl text-[#A17B37] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>

                <p className="text-sm text-[#777777] leading-8 pb-6 max-w-[850px]">
                  {item.content}
                </p>
              </details>
            ))}

          </div>

        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="bg-[#F6F6F6] py-20 md:py-28">

        <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">

          <div className="text-center mb-14">
            <p className="text-xs tracking-[4px] text-[#A17B37] uppercase mb-4">
              COMPLETE YOUR LOOK
            </p>

            <h2 className="text-4xl md:text-5xl font-light text-[#282828]">
              You May Also <span className="font-['Cormorant_Garamond'] italic">Like</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-7">

            {relatedProducts.slice(0, 3).map((item) => (
              <div key={item.id} className="group">

                <Link
                  to={`/product/${item.id}`}
                  className="block"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-white">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="pt-4">
                    <h3 className="text-xs md:text-base text-[#282828] group-hover:text-[#A17B37] transition">
                      {item.name}
                    </h3>

                    <p className="text-xs md:text-sm text-[#777777] mt-2">
                      Rs. {item.price.toLocaleString("en-PK")}
                    </p>
                  </div>
                </Link>

              </div>
            ))}

          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-block border border-[#282828] px-10 py-4 text-xs tracking-[2px] uppercase text-[#282828] hover:bg-[#282828] hover:text-white transition"
            >
              Explore All Products
            </Link>
          </div>

        </div>
      </section>

      <Footer />

{/* SIZE GUIDE POPUP */}
{showSizeGuide && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">

    <div className="relative bg-[#F6F6F6] w-full max-w-lg p-6 md:p-8">

      <button
        onClick={() => setShowSizeGuide(false)}
        className="absolute top-4 right-5 text-2xl text-[#282828] cursor-pointer"
      >
        &times;
      </button>

      <p className="text-xs tracking-[3px] text-[#282828] mb-2">
        FIND YOUR FIT
      </p>

      <h2 className="text-3xl font-['Cormorant_Garamond'] italic text-[#282828] mb-3">
        Trouser Size Guide
      </h2>

      <p className="text-xs text-gray-500 mb-6">
        Choose your size according to your waist measurement.
      </p>

      <table className="w-full text-center text-sm">
        <thead>
          <tr className="bg-[#282828] text-white">
            <th className="py-3">Size</th>
            <th className="py-3">Waist (inches)</th>
          </tr>
        </thead>

        <tbody>
          {["28", "30", "32", "34", "36", "38", "40"].map((size) => (
            <tr key={size} className="border-b border-gray-300 text-[#282828]">
              <td className="py-3">{size}</td>
              <td className="py-3">{size}"</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-[11px] text-gray-500 mt-5 leading-5">
        Measurements are a general sizing guide. Actual fit may vary
        depending on the trouser design and fabric.
      </p>

      <button
        onClick={() => setShowSizeGuide(false)}
        className="w-full mt-6 bg-[#D6C7AA] text-[#282828] py-3 text-xs tracking-[2px] uppercase hover:bg-[#282828] hover:text-white transition cursor-pointer"
      >
        Close
      </button>

    </div>
  </div>
)}

    </>
  );
};

export default ProductDetails;
