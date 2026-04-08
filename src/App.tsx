import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useScrollAnimation, useActiveSection } from "./hooks/useScrollAnimation";

const BackToTop: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-8 right-6 z-50 w-10 h-10 bg-primary text-dark rounded-xl flex items-center justify-center font-bold shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-110 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
};

const App: React.FC = () => {
  useScrollAnimation();
  useActiveSection();

  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (bar) bar.style.width = `${progress}%`;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark text-text font-body">
      <div className="fixed top-0 left-0 right-0 z-[100] h-0.5 bg-dark">
        <div
          id="scroll-progress"
          className="h-full bg-gradient-to-r from-primary via-blue-400 to-purple-500 transition-all duration-100"
          style={{ width: "0%" }}
        />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default App;
