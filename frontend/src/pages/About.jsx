
import React from "react";
import AnnouncementBar from "../components/Announcementbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* ABOUT HERO SECTION */}
      <section
        className="relative w-full h-[550px] md:h-[420px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/about-bg.png')",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* HEADING */}
        <div className="relative z-10 text-center">
          <h1 className="text-white text-4xl md:text-6xl font-light">
            Our Story
          </h1>
        </div>
      </section>

      {/* THREE COLUMN CTA SECTION */}
      <section className="w-full bg-[#EFEFEF] border-y border-[#BDBDBD]">

        <div className="grid grid-cols-1 md:grid-cols-3">

          {/* COLUMN 1 */}
          <div className="min-h-[200px] md:min-h-[220px] flex flex-col items-center justify-center text-center px-6 py-8 border-b md:border-b-0 md:border-r border-[#BDBDBD]">

            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-[35px] leading-tight text-[#171717] font-light">
              let's get<br />
              connected
            </h2>

            <a
              href="/contact"
              className="mt-6 flex items-center gap-4 text-[#B58A24] text-sm tracking-[1.5px] hover:gap-6 transition-all duration-300"
            >
              CONTACT
              <span className="text-2xl font-light">⟶</span>
            </a>

          </div>

          {/* COLUMN 2 */}
          <div className="min-h-[200px] md:min-h-[220px] flex flex-col items-center justify-center text-center px-6 py-8 border-b md:border-b-0 md:border-r border-[#BDBDBD]">

            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-[35px] leading-tight text-[#171717] font-light">
              shop our<br />
              favourites
            </h2>

            <a
              href="/shop"
              className="mt-6 flex items-center gap-4 text-[#B58A24] text-sm tracking-[1.5px] hover:gap-6 transition-all duration-300"
            >
              SHOP NOW
              <span className="text-2xl font-light">⟶</span>
            </a>

          </div>

          {/* COLUMN 3 */}
          <div className="min-h-[200px] md:min-h-[220px] flex flex-col items-center justify-center text-center px-6 py-8">

            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-[35px] leading-tight text-[#171717] font-light">
              view all<br />
              collections
            </h2>

            <a
              href="/shop"
              className="mt-6 flex items-center gap-4 text-[#B58A24] text-sm tracking-[1.5px] hover:gap-6 transition-all duration-300"
            >
              SHOP NOW
              <span className="text-2xl font-light">⟶</span>
            </a>

          </div>

        </div>
      </section>

      {/* ABOUT US SECTION */}
<section className="w-full bg-white py-20 md:py-28">
        
<div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-22">

  <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-10 md:gap-16">

    {/* LEFT IMAGE */}
    <div className="w-full min-h-[450px] md:min-h-[550px] overflow-hidden">
      <img
        src="https://cdn.shopify.com/s/files/1/0791/3524/4611/files/midjourney-editor-1746054728974_1.webp?v=1746059721"
        alt="Luxury men's tailored fashion"
        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="flex flex-col items-start justify-center py-10 md:py-12 md:pl-8">

      <p className="text-[#A17B37] text-xs tracking-[3px] uppercase mb-6">
        ABOUT OUR BRAND
      </p>

      <h2 className="text-4xl md:text-[42px] leading-tight text-[#282828] font-normal">
        Style That Speaks.
        <br />
        Comfort That Lasts.
      </h2>

      <div className="w-16 h-[1px] bg-[#B58A24] my-8"></div>

      <p className="text-[#555555] text-sm md:text-base leading-7 tracking-wide">
        We believe that great style begins with the perfect fit.
        Our collection is designed for the modern man who values
        timeless fashion, everyday comfort, and attention to detail.
      </p>

      <p className="text-[#555555] text-sm md:text-base leading-7 tracking-wide mt-5">
        From everyday essentials to refined classics, we bring
        together quality and simplicity to create pieces that
        make you feel confident every day.
      </p>

      <a
        href="/shop"
        className="mt-9 border border-[#282828] px-8 py-4 text-xs tracking-[2px] uppercase text-[#282828] hover:bg-[#282828] hover:text-white transition-all duration-300"
      >
        EXPLORE COLLECTION
      </a>

    </div>

  </div>
</div>

      </section>

      <Footer />
    </>
  );
};

export default About;
