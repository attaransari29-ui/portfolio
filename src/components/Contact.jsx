import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import {
  Mail,
  Phone,
  Send,
  Download,
  MessageCircle,
} from "lucide-react";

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
        toast.success("Message Sent Successfully 🚀");
        form.current.reset();
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed To Send Message ❌");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 overflow-hidden"
    >

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Contact
          </p>

          <h2 className="text-4xl sm:text-6xl font-black mt-4">
            LET'S WORK
            <span className="gradient-text"> TOGETHER</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Looking for a backend developer for scalable systems,
            secure APIs and modern web applications? Let’s connect.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT INFO */}
          <div className="space-y-6">

            <div className="glass border border-white/10 rounded-3xl p-6 sm:p-8">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-cyan-400/20 flex items-center justify-center text-cyan-400">
                  <Mail />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <a
                    href="mailto:ansariattar213@gmail.com"
                    className="text-lg font-semibold hover:text-cyan-400 transition"
                  >
                    ansariattar213@gmail.com
                  </a>
                </div>

              </div>

            </div>

            <div className="glass border border-white/10 rounded-3xl p-6 sm:p-8">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-400">
                  <Phone />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    WhatsApp
                  </p>

                  <a
                    href="https://wa.me/918779599257"
                    target="_blank"
                    className="text-lg font-semibold hover:text-green-400 transition"
                  >
                    +91 87795 99257
                  </a>
                </div>

              </div>

            </div>

            <a
              href="/Attar_Backend_Developer_Resume.pdf"
              download
              className="glass border border-white/10 rounded-3xl p-6 sm:p-8 flex items-center justify-between hover:border-cyan-400 transition group"
            >

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Download />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Resume
                  </p>

                  <p className="text-lg font-semibold">
                    Download CV
                  </p>
                </div>

              </div>

              <Download className="group-hover:translate-y-1 transition" />

            </a>

          </div>

          {/* RIGHT FORM */}
          <div className="glass border border-white/10 rounded-[35px] p-6 sm:p-10 relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5"></div>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="relative z-10 space-y-6"
            >

              <div>

                <label className="text-sm text-gray-400 mb-2 block">
                  Your Name
                </label>

                <input
                  type="text"
                  name="from_name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition text-white placeholder:text-gray-500"
                />

              </div>

              <div>

                <label className="text-sm text-gray-400 mb-2 block">
                  Your Email
                </label>

                <input
                  type="email"
                  name="from_email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition text-white placeholder:text-gray-500"
                />

              </div>

              <div>

                <label className="text-sm text-gray-400 mb-2 block">
                  Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition text-white placeholder:text-gray-500 resize-none"
                ></textarea>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-400 text-black font-bold py-4 rounded-2xl hover:scale-[1.02] transition flex items-center justify-center gap-3 shadow-2xl shadow-cyan-500/20"
              >

                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}

              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;