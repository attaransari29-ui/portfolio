import React, { useEffect, useState } from "react";
import { trackEvent } from "../../utils/analytics";

const HireMePopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768 && window.scrollY > 500) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-24 right-6 z-40 hidden md:block">
      <div className="bg-black/80 backdrop-blur-md border border-white/10 text-white p-4 rounded-xl shadow-lg">

        <p className="text-sm mb-3">
          Looking for a Backend Developer?
        </p>

        <a
          href="https://wa.me/918779599257?text=Hi%20Attar,%20I%20want%20to%20hire%20you"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("hire_popup_click", {
              source: "scroll_popup",
            })
          }
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg text-sm"
        >
          Hire Me
        </a>

      </div>
    </div>
  );
};

export default HireMePopup;