import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import MyNavbar from "./components/MyNavbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import CaseStudy from "./components/CaseStudy";
import Projects from "./components/Projects";
import LiveSites from "./components/LiveSites";
import Process from "./components/Process";
import About from "./components/About";
import Skills from "./components/Skills";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";

// Cards with the "spot" class get a soft light that follows the pointer.
function usePointerSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function App() {
  usePointerSpotlight();

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ScrollProgress />
        <MyNavbar />
        <main>
          <Hero />
          <Services />
          <CaseStudy />
          <LiveSites />
          <Projects />
          <Process />
          <About />
          <Skills />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
