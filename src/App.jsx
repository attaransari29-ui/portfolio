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
import "react-toastify/dist/ReactToastify.css";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import HireMePopup from "./components/common/HireMePopup";
import ContactWidget from "./components/common/ContactWidget";


export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">

        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 blur-[150px] rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 blur-[150px] rounded-full"></div>

         <>
      {/* your existing routes / sections */}

      <FloatingWhatsApp />
    </>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* EDUCATION */}
      <Education />

      {/* STATS */}
      <Stats />

      {/* TECH STACK */}
      <TechStack />

      {/* PROJECTS */}
      <Projects />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <Footer />

      {/* FLOATING SOCIAL */}
      <FloatingDock />

      {/* AI CHATBOT */}
      <AIChatbot />
       <HireMePopup />
      <ContactWidget />
      

    </div>
  );
}