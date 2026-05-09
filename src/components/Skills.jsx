const skills = [
  "Node.js",
  "Express.js",
  "Python",
  "Flask",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "JWT Authentication",
  "Git & GitHub",
  "Postman",
  "VS Code",
  "Data Structures"
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-black gradient-text mb-16">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="glass rounded-3xl p-10 hover:-translate-y-3 transition duration-300"
          >
            <h3 className="text-2xl font-bold">{skill}</h3>
          </div>
        ))}

      </div>

    </section>
  );
}