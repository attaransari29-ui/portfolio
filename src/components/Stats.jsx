export default function Stats() {
  return (
    <section
      id="stats"
      className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-8"
    >

      <div className="glass p-10 rounded-[35px] text-center">

        <h2 className="text-4xl font-black gradient-text">
          Backend
        </h2>

        <p className="text-gray-400 mt-4">
          API Development
        </p>

      </div>

      <div className="glass p-10 rounded-[35px] text-center">

        <h2 className="text-4xl font-black gradient-text">
          Secure
        </h2>

        <p className="text-gray-400 mt-4">
          JWT Authentication
        </p>

      </div>

      <div className="glass p-10 rounded-[35px] text-center">

        <h2 className="text-4xl font-black gradient-text">
          Modern
        </h2>

        <p className="text-gray-400 mt-4">
          Full Stack Systems
        </p>

      </div>

    </section>
  );
}