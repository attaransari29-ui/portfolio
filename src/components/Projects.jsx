const projects = [
  {
    title: "Smart Ledger",
    desc: "Finance and quotation management system with authentication and backend APIs.",
  },
  {
    title: "Binance Trading Bot",
    desc: "Automated crypto futures trading bot with backend logic and API integration.",
  },
  {
    title: "Task Manager API",
    desc: "REST API task management backend with JWT authentication.",
  },
];

export default function Projects() {
  return (
    <section
  id="projects"
  className="max-w-7xl mx-auto px-6 py-24"
>

      <h2 className="text-5xl font-black mb-16">

        Featured <span className="gradient-text">Projects</span>

      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="glass rounded-[35px] p-8 hover:-translate-y-3 transition duration-300"
          >

            <div className="w-16 h-16 rounded-2xl bg-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl mb-8">

              0{index + 1}

            </div>

            <h3 className="text-3xl font-bold mb-5">
              {project.title}
            </h3>

            <p className="text-gray-400 leading-8">
              {project.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}