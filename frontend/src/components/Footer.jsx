function Footer() {
  return (
    <footer className="w-full footer-pattern text-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 pt-14 pb-8 sm:pt-14 md:pt-10 md:pb-10 flex flex-col items-center">

        {/* LOGO */}
        <a href="/" className="block">
          <img
            src="/logo-transparent-cream.png"
            alt="Brand Logo"
            className="w-48 sm:w-52 md:w-[230px] h-auto object-contain"
          />
        </a>

        {/* NAVIGATION TABS */}
        <nav className="grid grid-cols-6 md:flex md:flex-wrap md:justify-center justify-items-center items-center gap-x-2 md:gap-x-4 gap-y-5 mt-8 md:mt-6 w-full max-w-[400px] md:max-w-none">

          <a href="/" className="col-span-2 text-[14px] md:text-[15px] tracking-[1px] md:tracking-[1.5px] hover:text-[#D6C7AA] transition-colors duration-300">
            HOME
          </a>

          <a href="/about" className="col-span-2 text-[14px] md:text-[15px] tracking-[1px] md:tracking-[1.5px] hover:text-[#D6C7AA] transition-colors duration-300">
            ABOUT
          </a>

          <a href="/shop" className="col-span-2 text-[14px] md:text-[15px] tracking-[1px] md:tracking-[1.5px] hover:text-[#D6C7AA] transition-colors duration-300">
            SHOP
          </a>

          <a href="/collections" className="col-span-3 text-[14px] md:text-[15px] tracking-[1px] md:tracking-[1.5px] hover:text-[#D6C7AA] transition-colors duration-300">
            COLLECTIONS
          </a>

          <a href="/contact" className="col-span-3 text-[14px] md:text-[15px] tracking-[1px] md:tracking-[1.5px] hover:text-[#D6C7AA] transition-colors duration-300">
            CONTACT
          </a>

        </nav>

        {/* SOCIAL MEDIA ICONS */}
        <div className="flex items-center justify-center gap-7 sm:gap-8 md:gap-9 mt-8 md:mt-10">

          {/* Facebook */}
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-[#D6C7AA] hover:text-white transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9" fill="currentColor">
              <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-[#D6C7AA] hover:text-white transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="text-[#D6C7AA] hover:text-white transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9" fill="currentColor">
              <path d="M12.04 2C6.53 2 2.05 6.48 2.05 11.99c0 1.76.46 3.48 1.34 4.99L2 22l5.17-1.36a9.96 9.96 0 0 0 4.87 1.27h.01c5.51 0 9.99-4.48 9.99-9.99A9.94 9.94 0 0 0 19.1 4.85 9.93 9.93 0 0 0 12.04 2Zm0 18.22h-.01a8.28 8.28 0 0 1-4.22-1.15l-.3-.18-3.07.81.82-2.99-.2-.31a8.27 8.27 0 1 1 6.98 3.82Zm4.54-6.2c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.11-.52.12-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.11s.91 2.45 1.04 2.62c.13.17 1.79 2.73 4.34 3.83.61.26 1.08.42 1.45.53.61.19 1.17.16 1.61.1.49-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.49-.3Z" />
            </svg>
          </a>

        </div>

        {/* COPYRIGHT */}
        <div className="w-full border-t border-white/20 mt-9 sm:mt-11 md:mt-12 pt-5 text-center">
          <p className="text-white/60 text-[10px] sm:text-[11px] md:text-xs tracking-wide leading-5">
            © {new Date().getFullYear()} All Rights Reserved. Designed with Style.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;