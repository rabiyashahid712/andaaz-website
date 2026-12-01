
import { useState, useEffect } from "react";

function AnnouncementBar() {
  const announcements = [
    {
      text: "FREE SHIPPING ON ORDERS ABOVE Rs. 3,000",
      icon: "truck",
    },
    {
      text: "FLAT 10% OFF ON YOUR FIRST ORDER",
      icon: "tag",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-10 bg-[#6196aa] text-[#282828] flex items-center justify-center px-3">
      <div
        key={currentIndex}
        className="flex items-center gap-2 animate-slide"
      >
        <svg
          className="w-[17px] h-[17px] text-[#282828] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {currentIndex === 0 ? (
            <>
              <path d="M3 6h12v12H3z" />
              <path d="M15 10h4l3 4v4h-7z" />
              <circle cx="7.5" cy="18" r="2" />
              <circle cx="18.5" cy="18" r="2" />
            </>
          ) : (
            <>
              <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
              <circle cx="7.5" cy="7.5" r="1" />
            </>
          )}
        </svg>

        <p className="text-[11px] font-semibold tracking-[1.5px] text-center">
          {announcements[currentIndex].text}
        </p>
      </div>
    </div>
  );
}

export default AnnouncementBar;
