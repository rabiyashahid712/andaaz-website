
import React, { useState } from "react";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";


const products = [
  {
    id: 1,
    name: "Classic Tailored Trouser",
    price: 1500,
    image: "/Product-1.png",
    newArrival: true,
    sizes: ["28", "30", "32", "34"],
    colors: ["Black", "Beige"],
  },
  {
    id: 2,
    name: "Premium Formal Trouser",
    price: 1800,
    image: "/Product-2.png",
    sizes: ["32", "34", "36", "38"],
    colors: ["Black", "Navy Blue"],
  },
  {
    id: 3,
    name: "Modern Slim Fit Trouser",
    price: 1600,
    image: "/Product-3.png",
    sizes: ["28", "30", "32", "36"],
    colors: ["Grey", "Black"],
  },
  {
    id: 4,
    name: "Everyday Casual Trouser",
    price: 1700,
    image: "/Product-4.png",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Beige", "Brown"],
  },
  {
    id: 5,
    name: "Essential Classic Trouser",
    price: 1500,
    image: "/Product-5.png",
    sizes: ["28", "30", "32", "34", "36", "38", "40"],
    colors: ["Black", "Navy Blue", "Grey"],
  },
];


const availableSizes = ["28", "30", "32", "34", "36", "38", "40"];

const availableColors = [
  { name: "Black", color: "#171717" },
  { name: "Navy Blue", color: "#202B45" },
  { name: "Grey", color: "#999999" },
  { name: "Beige", color: "#D6C7AA" },
  { name: "Brown", color: "#795548" },
];

const Shop = () => {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortBy, setSortBy] = useState("featured");

  // ADD TO CART
  const handleAddToCart = (product) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      size: "32",
      color: "Black",
      quantity: 1,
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
      existingItem.quantity += 1;
    } else {
      existingCart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("storage"));
  };

  // SIZE FILTER
  const handleSizeChange = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size)
        ? prev.filter((item) => item !== size)
        : [...prev, size]
    );
  };

  // COLOR FILTER
  const handleColorChange = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color)
        ? prev.filter((item) => item !== color)
        : [...prev, color]
    );
  };

  // CLEAR ALL FILTERS
  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy("featured");
  };

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    const matchesSize =
      selectedSizes.length === 0 ||
      selectedSizes.some((size) => product.sizes.includes(size));

    const matchesColor =
      selectedColors.length === 0 ||
      selectedColors.some((color) => product.colors.includes(color));

    return (
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesSize &&
      matchesColor
    );
  });

  // SORT PRODUCTS
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "low-high") {
      return a.price - b.price;
    }

    if (sortBy === "high-low") {
      return b.price - a.price;
    }

    if (sortBy === "newest") {
      return Number(b.newArrival) - Number(a.newArrival);
    }

    return a.id - b.id;
  });

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* SHOP HERO */}
      <section
        className="relative w-full h-[350px] md:h-[420px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/about-bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center">
          <h1 className="text-white text-5xl md:text-6xl font-light">
            Our Collection
          </h1>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="w-full bg-white py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">

          {/* SECTION HEADING */}
          <div className="text-center mb-14">
            <p className="text-[#D6C7AA] text-xs tracking-[4px] uppercase mb-4">
              TIMELESS STYLE
            </p>

            <h2 className="text-4xl md:text-5xl text-[#282828] font-light">
              Our{" "}
              <span className="font-['Cormorant_Garamond'] italic">
                Collection
              </span>
            </h2>

            <p className="text-[#777777] text-sm mt-5 max-w-[550px] mx-auto leading-7">
              Discover our collection of timeless trousers, designed for
              effortless style, everyday comfort, and the perfect fit.
            </p>
          </div>

          {/* SHOP LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-10">

            {/* LEFT SIDE - FILTER SIDEBAR */}
            <aside className="w-full">

              <h3 className="text-xl text-[#282828] font-medium mb-6">
                Filter Products
              </h3>

              {/* PRICE FILTER */}
              <div className="border-b border-[#E5E5E5] pb-7 mb-7">
                <h4 className="text-sm font-medium text-[#282828] mb-5">
                  Price
                </h4>

                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-1/2 min-w-0 border border-[#D5D5D5] px-3 py-2 text-sm outline-none focus:border-[#D6C7AA]"
                  />

                  <span className="text-[#777777]">-</span>

                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-1/2 min-w-0 border border-[#D5D5D5] px-3 py-2 text-sm outline-none focus:border-[#D6C7AA]"
                  />
                </div>
              </div>

              {/* SIZE FILTER */}
              <div className="border-b border-[#E5E5E5] pb-7 mb-7">
                <h4 className="text-sm font-medium text-[#282828] mb-5">
                  Size
                </h4>

                <div className="flex flex-wrap gap-3">
                  {availableSizes.map((size) => (
                    <label key={size} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSizes.includes(size)}
                        onChange={() => handleSizeChange(size)}
                        className="peer hidden"
                      />

                      <span className="border border-[#D5D5D5] px-4 py-2 text-sm text-[#555555] inline-block peer-checked:bg-[#D6C7AA] peer-checked:border-[#D6C7AA] peer-checked:text-[#282828] hover:border-[#D6C7AA] transition">
                        {size}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* COLOR FILTER */}
              <div className="border-b border-[#E5E5E5] pb-7 mb-7">
                <h4 className="text-sm font-medium text-[#282828] mb-5">
                  Color
                </h4>

                <div className="flex flex-col gap-4">
                  {availableColors.map((item) => (
                    <label
                      key={item.name}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(item.name)}
                        onChange={() => handleColorChange(item.name)}
                        className="accent-[#D6C7AA] w-4 h-4"
                      />

                      <span
                        className="w-5 h-5 rounded-full border border-[#D5D5D5]"
                        style={{ backgroundColor: item.color }}
                      ></span>

                      <span className="text-sm text-[#555555]">
                        {item.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* CLEAR FILTERS */}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs tracking-[1.5px] uppercase text-[#282828] border-b border-[#D6C7AA] pb-1 hover:text-[#777777] transition cursor-pointer"
              >
                Clear Filters
              </button>
            </aside>

            {/* RIGHT SIDE - PRODUCTS */}
            <div>

              {/* PRODUCT COUNT AND SORT */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 border-b border-[#E5E5E5] pb-5 mb-8">

                <p className="text-sm text-[#666666]">
                  Showing{" "}
                  <span className="text-[#282828] font-medium">
                    {sortedProducts.length}
                  </span>{" "}
                  of {products.length} products
                </p>

                <div className="flex items-center gap-3">
                  <label
                    className="text-sm text-[#666666]"
                    htmlFor="sort-products"
                  >
                    Sort by:
                  </label>

                  <select
                    id="sort-products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-[#D5D5D5] px-4 py-2 text-sm text-[#282828] outline-none focus:border-[#D6C7AA]"
                  >
                    <option value="featured">Featured</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>

              {/* PRODUCT GRID */}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 md:gap-x-7 gap-y-12">

                  {sortedProducts.map((product) => (
                    <div key={product.id} className="group">

                      <Link to={`/product/${product.id}`} className="block">
                        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F5F5F5]">

                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />

                          {product.newArrival && (
                            <span className="absolute top-3 left-3 bg-[#D6C7AA] text-[#282828] text-[10px] tracking-wider px-3 py-2 uppercase">
                              New Arrival
                            </span>
                          )}
                        </div>

                        <div className="pt-4">
                          <h3 className="text-sm md:text-base text-[#282828] group-hover:text-[#D6C7AA] transition">
                            {product.name}
                          </h3>

                          <p className="text-sm text-[#777777] mt-2">
                            Rs. {product.price.toLocaleString("en-PK")}
                          </p>
                        </div>
                      </Link>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full mt-4 bg-[#D6C7AA] text-[#282828] py-3 text-xs tracking-[1.5px] uppercase hover:bg-[#282828] hover:text-white transition duration-300 cursor-pointer"
                      >
                        Add to Cart
                      </button>

                    </div>
                  ))}

                </div>
              ) : (
                <div className="py-20 text-center">
                  <h3 className="text-xl text-[#282828] mb-3">
                    No Products Found
                  </h3>

                  <p className="text-sm text-[#777777] mb-6">
                    Try changing your filters to see more products.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="bg-[#282828] text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-[#D6C7AA] hover:text-[#282828] transition cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Shop;
