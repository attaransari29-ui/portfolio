import { useState } from "react";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";

export default function AIChatbot() {

  const [open, setOpen] = useState(false);

  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi 👋 I'm Attar's AI Assistant. Ask me anything about skills, projects, backend development, education or internships.",
    },
  ]);

  const handleSend = () => {

    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const question = input.toLowerCase();

let reply = "";

/* NAME */

if (
  question.includes("name") ||
  question.includes("who are you")
) {

  reply =
    "His full name is Attar Reyaz Ansari.";

}

/* ROLE */

else if (
  question.includes("role") ||
  question.includes("profession") ||
  question.includes("developer")
) {

  reply =
    "Attar is a Backend Developer focused on scalable backend systems and REST API development.";

}

/* SKILLS */

else if (
  question.includes("skill") ||
  question.includes("technology") ||
  question.includes("stack") ||
  question.includes("tech")
) {

  reply =
    "Attar is skilled in Node.js, Express.js, Python Flask, MongoDB, MySQL, REST APIs, JWT Authentication, GitHub, Tailwind CSS and backend architecture.";

}

/* FRONTEND */

else if (
  question.includes("frontend") ||
  question.includes("react")
) {

  reply =
    "Attar also works with React.js, Tailwind CSS and modern frontend UI development.";

}

/* BACKEND */

else if (
  question.includes("backend") ||
  question.includes("server")
) {

  reply =
    "Attar specializes in backend development using Node.js, Express.js, Flask and scalable REST API architecture.";

}

/* DATABASE */

else if (
  question.includes("database") ||
  question.includes("mongodb") ||
  question.includes("mysql")
) {

  reply =
    "Attar works with MongoDB and MySQL databases for backend applications and scalable data management.";

}

/* PROJECTS */

else if (
  question.includes("project") ||
  question.includes("portfolio")
) {

  reply =
    "Attar has built projects like Binance Futures Trading Bot, Finance Backend System, Smart Ledger, REST API Task Manager and Student Record Management System.";

}

/* EXPERIENCE */

else if (
  question.includes("experience") ||
  question.includes("worked")
) {

  reply =
    "Attar has experience in REST APIs, authentication systems, backend architecture, database management and full stack projects.";

}

/* EDUCATION */

else if (
  question.includes("education") ||
  question.includes("college") ||
  question.includes("study") ||
  question.includes("diploma")
) {

  reply =
    "Attar completed Diploma in Information Technology from Muchhala Polytechnic with 73.69%.";

}

/* SCHOOL */

else if (
  question.includes("school") ||
  question.includes("ssc")
) {

  reply =
    "Attar completed SSC from Fatima English High School with 75.40%.";

}

/* LOCATION */

else if (
  question.includes("location") ||
  question.includes("city") ||
  question.includes("from") ||
  question.includes("where")
) {

  reply =
    "Attar is based in Mumbai, India.";

}

/* INTERNSHIP */

else if (
  question.includes("internship") ||
  question.includes("job") ||
  question.includes("hire") ||
  question.includes("opportunity")
) {

  reply =
    "Attar is currently looking for Backend Developer and Full Stack internship opportunities.";

}

/* GOAL */

else if (
  question.includes("goal") ||
  question.includes("future") ||
  question.includes("dream")
) {

  reply =
    "Attar aims to become a strong Backend Engineer and build scalable modern backend systems.";

}

/* GITHUB */

else if (
  question.includes("github")
) {

  reply =
    "Attar uses GitHub for project management, version control and showcasing development work.";

}

/* API */

else if (
  question.includes("api") ||
  question.includes("rest api")
) {

  reply =
    "Attar has strong knowledge of REST API development, routing, middleware, authentication and API integration.";

}

/* AUTHENTICATION */

else if (
  question.includes("jwt") ||
  question.includes("authentication") ||
  question.includes("auth")
) {

  reply =
    "Attar works with JWT Authentication, login systems and secure backend authorization.";

}

/* TOOLS */

else if (
  question.includes("tool") ||
  question.includes("software") ||
  question.includes("vscode") ||
  question.includes("postman")
) {

  reply =
    "Attar commonly uses VS Code, Postman, GitHub and modern developer tools.";

}

/* AI */

else if (
  question.includes("ai") ||
  question.includes("chatbot")
) {

  reply =
    "This portfolio includes a custom AI-style chatbot built using React.js.";

}

/* CONTACT */

else if (
  question.includes("contact") ||
  question.includes("email") ||
  question.includes("reach")
) {

  reply =
    "You can contact Attar through the contact section available in this portfolio website.";

}

/* STRENGTH */

else if (
  question.includes("strength") ||
  question.includes("best at")
) {

  reply =
    "Attar's strengths include backend logic, API development, problem solving and scalable application architecture.";

}

/* WEAKNESS */

else if (
  question.includes("weakness")
) {

  reply =
    "Attar continuously focuses on improving advanced system design and production-level scalability.";

}

/* FREELANCE */

else if (
  question.includes("freelance")
) {

  reply =
    "Attar is open to freelance backend and full stack development opportunities.";

}

/* AVAILABILITY */

else if (
  question.includes("available")
) {

  reply =
    "Yes, Attar is available for internships, freelance work and backend development opportunities.";

}

/* DEFAULT */

else {

  reply =
    "I can answer questions about Attar's skills, projects, backend development, frontend development, education, internships, experience, goals, APIs, databases and technologies.";

}
    const botMessage = {
      sender: "bot",
      text: reply,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      botMessage,
    ]);

    setInput("");

  };

  return (
    <>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-[9999] w-16 h-16 rounded-full bg-cyan-400 text-black text-2xl flex items-center justify-center shadow-lg shadow-cyan-500/40 hover:scale-110 transition duration-300"
      >

        {open ? <FaTimes /> : <FaRobot />}

      </button>

      {/* Chat Window */}
      {open && (

        <div className="fixed bottom-28 right-8 z-[9999] w-[380px] h-[550px] max-w-[90vw] glass rounded-[30px] border border-white/10 overflow-hidden flex flex-col">

          {/* Header */}
          <div className="p-5 border-b border-white/10 bg-black/20">

            <h2 className="text-xl font-bold gradient-text">
              AI Portfolio Assistant
            </h2>

            <p className="text-sm text-gray-400 mt-1">
              Ask anything about Attar
            </p>

          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-7 ${
                  msg.sender === "user"
                    ? "bg-cyan-400 text-black ml-auto"
                    : "bg-white/10 text-white"
                }`}
              >

                {msg.text}

              </div>

            ))}

          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 flex gap-3">

            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleSend()
              }
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 outline-none text-white"
            />

            <button
              onClick={handleSend}
              className="w-12 h-12 rounded-xl bg-cyan-400 text-black flex items-center justify-center hover:scale-105 transition duration-300"
            >

              <FaPaperPlane />

            </button>

          </div>

        </div>

      )}

    </>
  );
}