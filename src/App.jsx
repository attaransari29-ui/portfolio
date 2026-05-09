import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Stats from "./components/Stats";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingDock from "./components/FloatingDock";
import AIChatbot from "./components/AIChatbot";

import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import HireMePopup from "./components/common/HireMePopup";

import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">

      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-20 left-20 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/20 blur-[120px] rounded-full"></div>

      </div>

      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <Education />
      <Stats />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />

      {/* Floating Elements */}
      <FloatingDock />
      <FloatingWhatsApp />
      <HireMePopup />

      {/* AI Chatbot */}
      <AIChatbot />

    </div>
  );
}