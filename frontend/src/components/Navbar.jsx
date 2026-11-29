
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");

      const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(totalItems);
    };

    updateCartCount();

    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, [location.pathname]);

  const activeTab = {
    "/": "HOME",
    "/about": "ABOUT",
    "/shop": "SHOP",
    "/contact": "CONTACT",
  }[location.pathname] || "";

  return (
    <header className="relative w-full z-20 h-24 flex items-center justify-between px-10 md:px-16 lg:px-22 bg-[#282828] border-b border-white/10">

      {/* Left Navigation */}
      <nav className="flex items-center gap-10 h-full">
        {["HOME", "ABOUT", "SHOP", "CONTACT"].map((tab) => (
          <Link
            key={tab}
            to={tab === "HOME" ? "/" : `/${tab.toLowerCase()}`}
            className={`relative flex items-center h-full text-[12px] tracking-[1.5px] uppercase transition-colors duration-300
              ${
                activeTab === tab
                  ? "text-[#D6C7AA] after:w-full"
                  : "text-white after:w-0 hover:text-[#D6C7AA] hover:after:w-full"
              }
              after:absolute after:bottom-8 after:left-0 after:h-[1px] after:bg-[#D6C7AA] after:transition-all after:duration-300
            `}
          >
            {tab}
          </Link>
        ))}
      </nav>

      {/* Center Logo */}
      <img
        src="/logo-transparent-cream.png"
        alt="Store Logo"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 sm:w-20 md:w-24 lg:w-38 h-auto object-contain"
      />

      {/* Right Actions */}
      <div className="flex items-center gap-5">

        {/* Order Now */}
        <Link
          to="/shop"
          className="border border-white/60 rounded-lg px-5 py-3 text-[11px] tracking-[1.5px] text-white uppercase transition-all duration-300 hover:bg-[#D6C7AA] hover:border-[#D6C7AA] hover:text-[#282828]"
        >
          ORDER NOW
        </Link>

        {/* WhatsApp */}
        <a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="text-[#D6C7AA] hover:text-white transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
            <path d="M12.04 2C6.52 2 2.03 6.48 2.03 12c0 1.77.46 3.5 1.33 5.03L2 22l5.11-1.34A9.94 9.94 0 0 0 12.04 22C17.56 22 22.05 17.52 22.05 12S17.56 2 12.04 2Zm0 18.3c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.03.8.81-2.95-.2-.32A8.25 8.25 0 1 1 12.04 20.3Zm4.53-6.18c-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.12-.57.12-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-.99-.74-.47-1.24-1.05-1.39-1.3-.15-.25-.02-.38.11-.51.11-.11.25-.3.37-.45.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12s.91 2.46 1.04 2.63c.12.17 1.79 2.73 4.34 3.83.61.26 1.09.42 1.47.54.62.2 1.18.17 1.63.1.5-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.48-.29Z"/>
          </svg>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/yourusername/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-[#D6C7AA] hover:text-white transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
          </svg>
        </a>

        {/* Shopping Bag with Cart Count */}
        <Link
          to="/cart"
          aria-label={`Shopping cart with ${cartCount} items`}
          className="relative text-[#D6C7AA] hover:text-white transition-colors duration-300"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D6C7AA] text-[#282828] text-[10px] font-semibold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

      </div>
    </header>
  );
}

export default Navbar;
