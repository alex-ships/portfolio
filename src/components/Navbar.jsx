import React, { useEffect, useState } from 'react';
import { profileData } from '../data/profile';

export const Navbar = ({ isMenuOpen, onToggleMenu, onCloseMenu, activeSection, onReplayIntro }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="container nav-container">
        <a href="#hero" className="brand-logo" aria-label={`${profileData.name} - Home`} onClick={onCloseMenu}>
          <span className="brand-pulse" aria-hidden="true" />
          <span className="brand-accent">[</span>
          <span className="brand-name">{profileData.shortName}</span>
          <span className="brand-accent">]</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          <ul className="nav-links">
            {profileData.navLinks.map(({ label, href, code }) => {
              const section = href.replace('#', '');
              const isActive = activeSection === section;
              return (
                <li key={section}>
                  <a
                    href={href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="nav-code">{code}</span>
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={profileData.contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-resume-link"
              >
                <span>RESUME.PDF</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={onReplayIntro}
            className="replay-intro-btn"
            title="Replay dot convergence intro"
          >
            <span className="replay-dot" aria-hidden="true" />
            <span>REPLAY</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={onToggleMenu}
            className="mobile-menu-btn"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            <span className={`hamburger-bar ${isMenuOpen ? 'open-1' : ''}`} />
            <span className={`hamburger-bar ${isMenuOpen ? 'open-2' : ''}`} />
            <span className={`hamburger-bar ${isMenuOpen ? 'open-3' : ''}`} />
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="nav-progress-track" aria-hidden="true">
        <div className="nav-progress-fill" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-nav-menu"
        className={`mobile-nav-drawer ${isMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-links">
            {profileData.navLinks.map(({ label, href, code }) => {
              const section = href.replace('#', '');
              return (
                <li key={section}>
                  <a
                    href={href}
                    className={`mobile-nav-link ${activeSection === section ? 'active' : ''}`}
                    onClick={onCloseMenu}
                  >
                    <span className="nav-code">{code}</span>
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={profileData.contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-link"
                onClick={onCloseMenu}
              >
                <span className="nav-code">06</span>
                <span>Resume</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
