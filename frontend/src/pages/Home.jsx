
import AnnouncementBar from "../components/Announcementbar";
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Truck,
  RefreshCcw,
  ShieldCheck,
  Gem
} from "lucide-react";

function Home() {
  const [slideIndex, setSlideIndex] = useState(0);

  // PRODUCTS
  const products = [
    {
      id: 1,
      name: "Classic Tailored Trouser",
      price: "Rs. 1500",
      amount: 1500,
      image: "/Product-1.png",
    },
    {
      id: 2,
      name: "Premium Formal Trouser",
      price: "Rs. 1800",
      amount: 1800,
      image: "/Product-2.png",
    },
    {
      id: 3,
      name: "Modern Slim Fit Trouser",
      price: "Rs. 1600",
      amount: 1600,
      image: "/Product-3.png",
    },
    {
      id: 4,
      name: "Everyday Casual Trouser",
      price: "Rs. 1700",
      amount: 1700,
      image: "/Product-4.png",
    },
    {
      id: 5,
      name: "Essential Classic Trouser",
      price: "Rs. 1500",
      amount: 1500,
      image: "/Product-5.png",
    },
  ];

  // ADD TO CART FUNCTION
  const handleAddToCart = (product) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.amount,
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

    // UPDATE NAVBAR CART COUNT
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <>
      <AnnouncementBar />

      {/* HERO SECTION */}
      <section className="relative w-full h-[400px] md:h-[700px] bg-black overflow-hidden">

        <img
          src="/hero-image-5.png"
          alt="Men's trousers collection"
          className="hero-image absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* HERO CONTENT */}
        <div className="absolute inset-0 z-[5] flex flex-col items-start justify-center text-left px-10 md:px-16 lg:px-22 pt-24 md:pt-26">

          <p className="text-white text-[11px] md:text-[12px] tracking-[4px] uppercase mb-5">
            MEN'S TROUSER COLLECTION
          </p>

          <h1 className="hero-heading text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-wide leading-tight mb-5">
            The perfect fit.{" "}<br />
            <span className="font-['Cormorant_Garamond'] italic text-[#D6C7AA] text-5xl sm:text-6xl md:text-7xl">
              everyday
            </span>{" "}
            style.
          </h1>

          <p className="text-white/85 text-xs sm:text-sm md:text-base max-w-xl leading-7 mb-9">
            Discover men's trousers crafted for effortless comfort,
            refined <br /> style and a perfect fit for every occasion.
          </p>

          <div className="flex flex-wrap items-center gap-4">

            <Link
              to="/shop"
              className="bg-[#D6C7AA] border border-[#D6C7AA] text-[#282828] px-7 py-4 rounded-lg text-[12px] tracking-[1.5px] uppercase transition-all duration-300 hover:bg-transparent hover:text-white hover:border-white"
            >
              SHOP TROUSERS
            </Link>

            <Link
              to="/shop"
              className="border border-white/70 text-white px-7 py-4 rounded-lg text-[12px] tracking-[1.5px] uppercase transition-all duration-300 hover:bg-[#D6C7AA] hover:border-[#D6C7AA] hover:text-[#282828]"
            >
              EXPLORE COLLECTION
            </Link>

          </div>
        </div>

        <Navbar />
      </section>

      {/* JUST ARRIVED SECTION */}
      <section className="bg-white py-20 px-10 md:px-16 lg:px-22 overflow-hidden">

        <div className="flex items-center justify-between mb-10">

          <h2 className="hero-heading text-[#282828] text-3xl md:text-[45px] font-normal tracking-tight">
            Just arrived
          </h2>

          <div className="flex items-center gap-3">

            <Link
              to="/shop"
              className="flex items-center gap-2 text-[11px] tracking-[1.5px] font-medium text-[#282828] border-b border-black pb-1 hover:text-[#D6C7AA] hover:border-[#D6C7AA] transition-all duration-300"
            >
              VIEW ALL
            </Link>

            {/* PREVIOUS ARROW */}
            <button
              onClick={() => setSlideIndex(0)}
              disabled={slideIndex === 0}
              className="text-[#282828] hover:text-[#D6C7AA] disabled:opacity-30 transition-all duration-300 cursor-pointer"
              aria-label="Previous products"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* NEXT ARROW */}
            <button
              onClick={() => setSlideIndex(1)}
              disabled={slideIndex === 1}
              className="text-[#282828] hover:text-[#D6C7AA] disabled:opacity-30 transition-all duration-300 cursor-pointer"
              aria-label="Next products"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </button>

          </div>
        </div>

        {/* PRODUCT CAROUSEL */}
        <div className="overflow-hidden -mx-3">

          <div
            className="flex w-[125%] transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${slideIndex * 20}%)`,
            }}
          >

            {products.map((product) => (
              <div
                key={product.id}
                className="w-1/5 shrink-0 px-3"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F5F5F5] group">

                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* QUICK ADD PLUS BUTTON */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    aria-label={`Add ${product.name} to cart`}
                    title="Add to Cart"
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-lg bg-[#282828] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D6C7AA] hover:text-[#282828] cursor-pointer"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>

                </div>

                {/* PRODUCT DETAILS */}
                <div className="pt-4">

                  <Link
                    to={`/product/${product.id}`}
                    className="text-[12px] font-semibold uppercase text-[#282828] tracking-wide hover:text-[#D6C7AA] transition-colors"
                  >
                    {product.name}
                  </Link>

                  <p className="text-[14px] text-[#666666] mt-2">
                    {product.price}
                  </p>

                  <p className="text-[11px] text-[#888888] font-normal mt-5 tracking-wide">
                    Available in Color & Size
                  </p>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* THIRD SECTION - ZOOM BANNERS */}
      <section className="w-full pt-5 pb-0">

        <div className="grid grid-cols-1 md:grid-cols-2 w-full">

          {/* LEFT BANNER */}
          <div className="relative h-[400px] md:h-[550px] overflow-hidden group">

            <img
              src="/left-side-image.jpeg"
              alt="Men's fashion collection"
              className="w-full h-full object-cover object-top transition-transform duration-[1500ms] ease-out group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="absolute inset-0 flex flex-col justify-center items-center px-8 md:px-12 lg:px-16">

              <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-normal leading-tight mb-6 text-center">
                Timeless
                <span className="cormorant-italic font-normal mx-4 text-[60px]">
                  classics
                </span>
              </h2>

              <Link
                to="/shop"
                className="bg-white text-[#282828] px-9 py-4 text-[12px] rounded-lg font-normal tracking-[1.5px] uppercase transition-all duration-300 hover:bg-[#D6C7AA]"
              >
                EXPLORE
              </Link>

            </div>
          </div>

          {/* RIGHT BANNER */}
          <div className="relative h-[400px] md:h-[550px] overflow-hidden group">

            <img
              src="/right-side.jpeg"
              alt="Men's trouser collection"
              className="w-full h-full object-cover object-bottom transition-transform duration-[1500ms] ease-out group-hover:scale-110"
            />

          </div>

        </div>
      </section>

      {/* CREAM ANNOUNCEMENT SLIDER */}
      <section className="w-full bg-[#D6C7AA] py-8 overflow-hidden mt-0">

        <div className="flex whitespace-nowrap animate-marquee">

          {[1, 2, 3, 4].map((item) => (
            <p
              key={item}
              className="text-[#282828] text-sm md:text-base font-medium tracking-[2px] uppercase mx-10"
            >
              EXCLUSIVE STYLES <span className="mx-8">✦</span>
              UNLIMITED STOCK AVAILABLE
              <span className="mx-10">✦</span>
            </p>
          ))}

        </div>
      </section>

      {/* FOURTH SECTION - OUR COLLECTION */}
      <section className="w-full px-6 md:px-10 lg:px-20 py-16 md:py-22 bg-white">

        <div className="flex items-center justify-between mb-10">

          <h2 className="text-[#282828] text-3xl md:text-[45px] font-normal tracking-tight">
            Our
            <span className="cormorant-italic font-normal mx-2 text-[50px]">
              special
            </span>
            collections
          </h2>

          <Link
            to="/shop"
            className="flex items-center gap-2 text-[11px] tracking-[1.5px] font-medium text-[#282828] border-b border-black pb-1 hover:text-[#D6C7AA] hover:border-[#D6C7AA] transition-all duration-300"
          >
            EXPLORE ALL
          </Link>

        </div>

        {/* COLLECTION IMAGES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

          {/* MEN'S */}
          <Link to="/shop" className="group block">
            <div className="w-full aspect-[4/5] overflow-hidden bg-[#F5F5F5]">
              <img
                src="/c1.png"
                alt="Men's Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="text-[#282828] text-xs md:text-[32px] text-center tracking-tight font-normal mt-5">
              Men's
            </h3>
          </Link>

          {/* WOMEN'S */}
          <Link to="/shop" className="group block">
            <div className="w-full aspect-[4/5] overflow-hidden bg-[#F5F5F5]">
              <img
                src="/c2.png"
                alt="Women's Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="text-[#282828] text-xs md:text-[32px] text-center tracking-tight font-normal mt-5">
              Women's
            </h3>
          </Link>

          {/* BOTTOMS */}
          <Link to="/shop" className="group block">
            <div className="w-full aspect-[4/5] overflow-hidden bg-[#F5F5F5]">
              <img
                src="/c3.png"
                alt="Bottoms Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="text-[#282828] text-xs md:text-[32px] text-center tracking-tight font-normal mt-5">
              Bottoms
            </h3>
          </Link>

        </div>
      </section>

      {/* FIFTH SECTION - SHOPPING BENEFITS */}
      <section className="w-full fifth-pattern pt-20 pb-32 md:pt-25 md:pb-25 px-6 text-center">

        <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">

          <div className="text-center mb-12">

            <p className="text-xs tracking-[3px] text-[#282828] uppercase mb-3">
              A Better Shopping Experience
            </p>

            <h2 className="text-3xl md:text-[50px] text-[#282828]">
              The details that{" "}
              <span className="font-['Cormorant_Garamond'] italic text-[38px] md:text-[60px]">
                matter
              </span>
            </h2>

          </div>

          {/* BENEFITS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="flex flex-col items-center text-center">
              <div className="text-3xl text-[#282828] mb-4">
                <Truck size={32} strokeWidth={1.4} />
              </div>
              <h3 className="text-sm font-medium tracking-wide text-[#282828] mb-2">
                Free Shipping
              </h3>
              <p className="text-xs text-gray-500 leading-6">
                On orders above Rs. 3,000
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="text-3xl text-[#282828] mb-4">
                <RefreshCcw size={32} strokeWidth={1.4} />
              </div>
              <h3 className="text-sm font-medium tracking-wide text-[#282828] mb-2">
                Easy Returns
              </h3>
              <p className="text-xs text-gray-500 leading-6">
                Hassle-free return process
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="text-3xl text-[#282828] mb-4">
                <ShieldCheck size={32} strokeWidth={1.4} />
              </div>
              <h3 className="text-sm font-medium tracking-wide text-[#282828] mb-2">
                Secure Payments
              </h3>
              <p className="text-xs text-gray-500 leading-6">
                Safe payment experience
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="text-3xl text-[#282828] mb-4">
                <Gem size={32} strokeWidth={1.4} />
              </div>
              <h3 className="text-sm font-medium tracking-wide text-[#282828] mb-2">
                Premium Quality
              </h3>
              <p className="text-xs text-gray-500 leading-6">
                Made for everyday comfort
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default Home;
