import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_rfbjjk2",
        "template_42t1sbc",
        form.current,
        "Tvihf_bCNKae2HQxJ"
      )
      .then(() => {
        toast.success("Message sent successfully 🚀");
        form.current.reset();
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to send message ❌");
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="py-16 bg-gray-950 text-white">
      <div className="max-w-3xl mx-auto px-4">

        {/* Title (same text) */}
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

        {/* Form Card (ONLY UI UPGRADE) */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg">

          <form ref={form} onSubmit={sendEmail} className="space-y-4">

            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              className="w-full p-3 rounded bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-blue-500"
              required
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              className="w-full p-3 rounded bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-blue-500"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              className="w-full p-3 rounded bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-blue-500"
              rows="5"
              required
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>

          </form>
        </div>

        {/* Extra Add-ons (SAME LINKS KE SAATH) */}
        <div className="mt-6 flex flex-col gap-2">

          {/* WhatsApp */}
         <a
  href="https://wa.me/918779599257?text=Hi%20Attar%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20connect%20with%20you."
  target="_blank"
  rel="noopener noreferrer"
  className="text-green-400 hover:text-green-300 transition"
>
  Chat on WhatsApp
</a>

          {/* Email */}
          <a
            href="mailto:ansariattar213@gmail.com"
            className="text-blue-400 hover:text-blue-300 transition"
          >
            ansariattar213@gmail.com
          </a>

          {/* Resume */}
          <a
            href="/Attar_Backend_Developer_Resume.pdf"
            download
            className="text-purple-400 hover:text-purple-300 transition"
          >
            Download Resume
          </a>

        </div>

      </div>

      {/* Toast */}
      <ToastContainer position="top-right" autoClose={3000} />
    </section>
  );
};

export default Contact;