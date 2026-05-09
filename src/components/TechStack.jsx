const techs = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "React.js",
  "Tailwind CSS",
  "Flask",
  "JWT Auth",
];

export default function TechStack() {
  return (
   <section
  id="stack"
  className="max-w-7xl mx-auto px-6 py-20"
>

      <h2 className="text-5xl font-black mb-14">

        Tech <span className="gradient-text">Stack</span>

      </h2>

      <div className="flex flex-wrap gap-5">

        {techs.map((tech, index) => (

          <div
            key={index}
            className="glass px-8 py-5 rounded-2xl hover:-translate-y-2 transition duration-300"
          >
            {tech}
          </div>

        ))}

      </div>

    </section>
  );
}