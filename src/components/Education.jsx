export default function Education() {
  return (
    <section
      id="education"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <h2 className="text-5xl font-black mb-16">

        Education{" "}

        <span className="gradient-text">
          Journey
        </span>

      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* DIPLOMA */}

        <div className="glass p-10 rounded-[35px] hover:-translate-y-2 transition duration-300">

          <p className="text-cyan-400 text-sm mb-4">
            Diploma In Information Technology
          </p>

          <h3 className="text-3xl font-bold">
            Muchhala Polytechnic
          </h3>

          <p className="text-gray-400 mt-5 leading-8">
            Completed Diploma in Information Technology
            with strong focus on backend development,
            APIs, databases and software engineering.
          </p>

          <div className="mt-8 inline-block px-6 py-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
            CGPA / Percentage : 73.69%
          </div>

        </div>

        {/* SSC */}

        <div className="glass p-10 rounded-[35px] hover:-translate-y-2 transition duration-300">

          <p className="text-cyan-400 text-sm mb-4">
            Secondary School Certificate
          </p>

          <h3 className="text-3xl font-bold">
            Fatima English High School
          </h3>

          <p className="text-gray-400 mt-5 leading-8">
            Successfully completed SSC education
            with excellent academic performance
            and strong technical interest.
          </p>

          <div className="mt-8 inline-block px-6 py-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
            Percentage : 75.40%
          </div>

        </div>

      </div>

    </section>
  );
}