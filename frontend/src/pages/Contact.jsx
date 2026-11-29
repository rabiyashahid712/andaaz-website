
import React from "react";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* CONTACT HERO SECTION */}
      <section
        className="relative w-full h-[350px] md:h-[420px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/about-bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center">
          {/* <p className="text-[#D6C7AA] text-xs tracking-[4px] mb-5">
            WE WOULD LOVE TO HEAR FROM YOU
          </p> */}

          <h1 className="text-white text-5xl md:text-6xl font-light">
            Contact Us
          </h1>
        </div>
      </section>

      
{/* CONTACT CONTENT */}
<section className="w-full bg-white py-20 md:py-28">
<div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">
<div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16">
      {/* LEFT SIDE */}
      <div className="flex flex-col justify-start pt-0">

        <p className="text-[#A17B37] text-xs tracking-[4px] uppercase mb-5">
          CONTACT US
        </p>

        <h2 className="text-4xl md:text[42] font-light text-[#282828] leading-tight">
          Get in <span className="font-['Cormorant_Garamond'] italic">touch</span>
        </h2>

        <div className="w-16 h-[1px] bg-[#B58A24] my-8"></div>

        <p className="text-[#666666] text-sm md:text-base leading-8 max-w-[450px]">
          Have a question about our collection, your order, or need help
          choosing the perfect fit? We'd love to hear from you.
          Send us a message and our team will get back to you soon.
        </p>

        {/* SOCIAL ICONS */}
        <div className="mt-10">
          <p className="text-[#282828] text-xs tracking-[2px] uppercase mb-5">
            FOLLOW US
          </p>

          <div className="flex items-center gap-5">

            {/* INSTAGRAM */}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 border border-[#D6C7AA] rounded-full flex items-center justify-center text-[#282828] hover:bg-[#282828] hover:text-white transition duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="0.8" fill="currentColor" />
              </svg>
            </a>

            {/* FACEBOOK */}
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 border border-[#D6C7AA] rounded-full flex items-center justify-center text-[#282828] hover:bg-[#282828] hover:text-white transition duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.7v8h3.3Z" />
              </svg>
            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-11 h-11 border border-[#D6C7AA] rounded-full flex items-center justify-center text-[#282828] hover:bg-[#282828] hover:text-white transition duration-300"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
                <path d="M9 8.5c.3-.5.6-.5.9-.5l.7 1.7-.7.8c.6 1.2 1.4 2 2.6 2.6l.8-.7 1.7.7c.1.3 0 .7-.5 1-1 .6-2.5-.1-3.9-1.2-1.3-1.1-2.2-2.7-1.6-4.4Z" />
              </svg>
            </a>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE - CONTACT FORM */}
      

{/* RIGHT SIDE - CONTACT FORM */}
<div className="bg-[#F6F6F6] p-7 md:p-10">

  <h3 className="text-2xl md:text-[22px] text-[#282828] font-normal mb-3">
    Send Us a Message
  </h3>

  <p className="text-[13px] text-[#666666] mb-7">
    Fill out the form below and we'll get back to you.
  </p>

  <form className="flex flex-col gap-5">

    {/* NAME + EMAIL */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <div>
        <label className="block text-[13px] font-medium text-[#282828] mb-2">
          Full Name <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="Enter your name"
          className="w-full bg-white border border-[#D5D5D5] rounded-sm px-4 py-3 text-xs text-[#282828] placeholder:text-[#999999] outline-none focus:border-[#A17B37] transition"
        />
      </div>

      <div>
        <label className="block text-[13px] font-medium text-[#282828] mb-2">
          Email Address <span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="Enter your email"
          className="w-full bg-white border border-[#D5D5D5] rounded-sm px-4 py-3 text-xs text-[#282828] placeholder:text-[#999999] outline-none focus:border-[#A17B37] transition"
        />
      </div>

    </div>

    {/* PHONE + SUBJECT */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <div>
        <label className="block text-[13px] font-medium text-[#282828] mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter phone number"
          className="w-full bg-white border border-[#D5D5D5] rounded-sm px-4 py-3 text-xs text-[#282828] placeholder:text-[#999999] outline-none focus:border-[#A17B37] transition"
        />
      </div>

      
<div>
  <label className="block text-[13px] font-medium text-[#282828] mb-2">
    Subject <span className="text-red-600">*</span>
  </label>

  <div className="relative">
    <select
      name="subject"
      required
      defaultValue=""
      className="w-full appearance-none bg-white border border-[#D5D5D5] rounded-sm pl-4 pr-12 py-3 text-xs text-[#666666] outline-none focus:border-[#A17B37] transition cursor-pointer"
    >
      <option value="" disabled>Select a subject</option>
      <option value="Order Inquiry">Order Inquiry</option>
      <option value="Product Information">Product Information</option>
      <option value="Shipping & Delivery">Shipping & Delivery</option>
      <option value="Return & Exchange">Return & Exchange</option>
      <option value="Other">Other</option>
    </select>

    {/* CUSTOM DROPDOWN ARROW */}
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#666666]">
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  </div>
</div>


    </div>

    {/* MESSAGE */}
    <div>
      <label className="block text-[13px] font-medium text-[#282828] mb-2">
        Your Message <span className="text-red-600">*</span>
      </label>
      <textarea
        name="message"
        required
        rows="4"
        placeholder="Write your message here..."
        className="w-full bg-white border border-[#D5D5D5] rounded-sm px-4 py-3 text-xs text-[#282828] placeholder:text-[#999999] outline-none resize-none focus:border-[#A17B37] transition"
      ></textarea>
    </div>

    {/* SUBMIT BUTTON */}
    <button
      type="submit"
      className="w-full bg-[#D6C7AA] text-[#282828] py-4 text-sm tracking-[2px] uppercase hover:bg-[#282828] hover:text-white transition duration-300"
    >
      Send Message
    </button>

  </form>
</div>


    </div>
  </div>
</section>


      <Footer />
    </>
  );
};

export default Contact;
