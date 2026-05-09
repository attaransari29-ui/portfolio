import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl sm:text-2xl font-black tracking-wider gradient-text">
          ATTAR
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm text-gray-300">

          <a href="#hero" className="hover:text-cyan-400 transition">
            Home
          </a>

          <a href="#education" className="hover:text-cyan-400 transition">
            Education
          </a>

          <a href="#stack" className="hover:text-cyan-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 flex flex-col gap-6 text-gray-300 text-lg">

          <a
            href="#hero"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Home
          </a>

          <a
            href="#education"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Education
          </a>

          <a
            href="#stack"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Skills
          </a>

          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>

        </div>
      )}

    </nav>
  );
}