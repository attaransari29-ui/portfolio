import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function FloatingDock() {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-5">

      <a
        href="#"
        className="glass w-14 h-14 rounded-2xl flex items-center justify-center hover:text-cyan-400 hover:-translate-y-1 transition"
      >
        <FaGithub />
      </a>

      <a
        href="#"
        className="glass w-14 h-14 rounded-2xl flex items-center justify-center hover:text-cyan-400 hover:-translate-y-1 transition"
      >
        <FaLinkedin />
      </a>

      <a
        href="#"
        className="glass w-14 h-14 rounded-2xl flex items-center justify-center hover:text-cyan-400 hover:-translate-y-1 transition"
      >
        <FaInstagram />
      </a>

    </div>
  );
}