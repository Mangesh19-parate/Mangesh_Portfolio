import { useCallback, useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import HeroCanvas from './components/HeroCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import SkillsAndEducation from './components/SkillsAndEducation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ContactWidget from './components/ContactWidget';
import ScrollToTop from './components/ScrollToTop';
import LiquidCursor from './components/LiquidCursor';

function PortfolioShell() {
  const { theme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(() => /\/resume\/?$/.test(window.location.pathname));

  const openResume = useCallback(() => {
    setResumeOpen(true);
    if (!/\/resume\/?$/.test(window.location.pathname)) {
      window.history.pushState({ resumeModal: true }, '', '/resume');
    }
  }, []);

  const closeResume = useCallback(() => {
    setResumeOpen(false);
    if (/\/resume\/?$/.test(window.location.pathname)) {
      window.history.replaceState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    const onPop = () => setResumeOpen(/\/resume\/?$/.test(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <div className={`App ${theme}`}>
      <HeroCanvas />
      <Navbar onOpenResume={openResume} />
      <main>
        <Hero onOpenResume={openResume} />
        <About onOpenResume={openResume} />
        <Experience />
        <Projects />
        <SkillsAndEducation />
        <div className="contact-slide">
          <Contact />
          <Footer />
        </div>
      </main>
      <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
      <ContactWidget />
      <ScrollToTop />
      <LiquidCursor />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}
