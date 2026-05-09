import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function FloatingDock() {
  return (
    <div
      className="
      fixed
      bottom-24
      right-4
      md:left-6
      md:right-auto
      md:top-1/2
      md:bottom-auto
      md:-translate-y-1/2
      z-[99999]
      flex
      md:flex-col
      gap-3
      "
    >

      {/* GitHub */}
      <a
        href="https://github.com/attaransari29-ui"
        target="_blank"
        rel="noopener noreferrer"
        className="
        w-12
        h-12
        rounded-2xl
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        flex
        items-center
        justify-center
        text-white
        hover:border-cyan-400
        hover:text-cyan-400
        hover:-translate-y-1
        transition
        "
      >
        <FaGithub size={20} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com/in/attaransari"
        target="_blank"
        rel="noopener noreferrer"
        className="
        w-12
        h-12
        rounded-2xl
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        flex
        items-center
        justify-center
        text-white
        hover:border-cyan-400
        hover:text-cyan-400
        hover:-translate-y-1
        transition
        "
      >
        <FaLinkedinIn size={18} />
      </a>

    </div>
  );
}