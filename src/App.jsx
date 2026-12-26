import React, { useState, useEffect, useCallback } from 'react';
import AmbientParticles from './components/AmbientParticles';
import IntroSequence from './components/IntroSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Background from './components/Background';
import ArchitectureLayers from './components/ArchitectureLayers';
import Projects from './components/Projects';
import SystemsMatrix from './components/SystemsMatrix';
import ClosingCTA from './components/ClosingCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const App = () => {
  const [introActive, setIntroActive] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [openingIntroComplete, setOpeningIntroComplete] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.className = 'dark-theme';
  }, []);

  useEffect(() => {
    const handleOpeningIntroComplete = () => {
      setOpeningIntroComplete(true);
      setIntroActive(true);
    };
    window.addEventListener('opening-intro-complete', handleOpeningIntroComplete);

    if (!document.getElementById('opening-intro')) handleOpeningIntroComplete();

    return () => window.removeEventListener('opening-intro-complete', handleOpeningIntroComplete);
  }, []);

  useEffect(() => {
    if (!introActive && openingIntroComplete) setHeroReady(true);
  }, [introActive, openingIntroComplete]);

  // Active section scroll spy
  useEffect(() => {
    const sections = ['hero', 'background', 'architecture', 'deployments', 'matrix', 'contact'];

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 140;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHeroReady(false);
    setIntroActive(true);
  }, []);

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="portfolio-app">
      <AmbientParticles />

      <IntroSequence isActive={introActive} onComplete={handleIntroComplete} />

      <Navbar
        isMenuOpen={isMenuOpen}
        onToggleMenu={handleToggleMenu}
        onCloseMenu={handleCloseMenu}
        activeSection={activeSection}
        onReplayIntro={handleReplayIntro}
      />

      <main id="main-content" className="app-main-content">
        <Hero heroReady={heroReady} />
        <Background />
        <ArchitectureLayers />
        <Projects />
        <SystemsMatrix />
        <ClosingCTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
