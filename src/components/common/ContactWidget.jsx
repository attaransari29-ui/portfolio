import React from "react";
import { trackEvent } from "../../utils/analytics";

const ContactWidget = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">

      <a
        href="https://wa.me/918779599257?text=Hi%20Attar,%20I%20want%20to%20connect"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("contact_widget_whatsapp", {
            source: "contact_widget",
          })
        }
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full shadow-lg"
      >
        WhatsApp
      </a>

      <a
        href="mailto:ansariattar213@gmail.com"
        onClick={() =>
          trackEvent("contact_widget_email", {
            source: "contact_widget",
          })
        }
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg"
      >
        Email
      </a>
    </div>
  );
};

export default ContactWidget;