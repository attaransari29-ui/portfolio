import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
  id="hero"
  className="min-h-screen flex items-center px-6 pt-28"
>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center w-full">

        {/* LEFT */}
        <div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-sm"
          >
            ● Available For Internship
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl lg:text-8xl font-black mt-8 leading-tight"
          >
            BUILDING
            <br />

            <span className="gradient-text">
              BACKEND
            </span>

            <br />

            SYSTEMS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg mt-8 leading-9 max-w-2xl"
          >
            Backend Developer focused on scalable APIs,
            authentication systems, database architecture
            and modern full stack applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-5 mt-10 flex-wrap"
          >

            <a
  href="#contact"
  className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition shadow-2xl shadow-cyan-500/30 inline-block"
>
  Hire Me
</a>

            <a
              href="/Attar_Backend_Developer_Resume.pdf"
              download
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 transition"
            >
              Download Resume
            </a>

          </motion.div>

        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >

          <div className="glass rounded-[40px] p-10 border border-white/10 relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"></div>

            <div className="relative z-10">

              <div className="flex items-center justify-between mb-10">

                <div>

                  <p className="text-gray-400">
                    Backend Developer
                  </p>

                  <h2 className="text-4xl font-black mt-2">
                    Ansari Attar
                  </h2>

                </div>

                <div className="w-20 h-20 rounded-full bg-cyan-400 text-black flex items-center justify-center text-3xl font-black">
                  AR
                </div>

              </div>

              <div className="space-y-8">

                <div className="glass p-6 rounded-3xl">

                  <p className="text-gray-400 text-sm">
                    Primary Stack
                  </p>

                  <h3 className="text-2xl font-bold mt-2 leading-10">
                    Node.js • Express • Flask • MongoDB
                  </h3>

                </div>

                <div className="glass p-6 rounded-3xl">

                  <p className="text-gray-400 text-sm">
                    Specialization
                  </p>

                  <h3 className="text-2xl font-bold mt-2 leading-10">
                    REST APIs • JWT Auth • Backend Systems
                  </h3>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}