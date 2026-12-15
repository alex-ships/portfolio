import React, { useEffect, useState } from 'react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';

export const Hero = ({ heroReady }) => {
  const [nairobiTime, setNairobiTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Nairobi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setNairobiTime(`${formatted} EAT`);
      } catch {
        setNairobiTime('EAT +03:00');
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const liveDeploymentsCount = projectsData.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <section
      id="hero"
      className={`hero-section ${heroReady ? 'is-ready' : ''}`}
      aria-label="Introduction"
    >
      <div className="container">
        {/* Terminal Status Ribbon */}
        <div className="hero-terminal-bar hero-fade-up delay-1">
          <span className="terminal-prompt">
            <span className="prompt-symbol">$</span> whoami --architect
          </span>
          <span className="terminal-telemetry">
            <span className="telemetry-live-dot" aria-hidden="true" />
            <span>SYS.ONLINE</span>
            <span className="telemetry-sep">/</span>
            <span>{nairobiTime}</span>
          </span>
        </div>

        {/* Oversized PORTFOLIO Wipe Title */}
        <div className="hero-title-wrap">
          <h1 className="hero-oversized-title" aria-label="Portfolio">
            <span className="title-wipe-inner">PORTFOLIO</span>
          </h1>
        </div>

        {/* Asymmetric Grid: Name Tag + Bio/CTAs on Left, Portrait Block on Right */}
        <div className="hero-asymmetric-grid">
          <div className="hero-left-col">
            {/* Name Tag (Fades up after title) */}
            <div className="hero-name-tag hero-fade-up delay-2">
              <div className="name-tag-meta">
                <span className="name-tag-code">ID // AN-254</span>
                <span className="name-tag-badge">{profileData.availability}</span>
              </div>
              <h2 className="hero-person-name">{profileData.name}</h2>
              <p className="hero-person-role">
                <span className="role-accent">&gt;_</span> {profileData.role}
              </p>
            </div>

            <p className="hero-subtitle hero-fade-up delay-3">
              Engineering resilient frontend interfaces, full-stack NestJS &amp; PostgreSQL systems,
              and offline-first tools built for real-world communities from Nairobi, Kenya.
            </p>

            {/* Hero Actions */}
            <div className="hero-actions hero-fade-up delay-4">
              <a href="#deployments" className="btn btn-primary">
                <span>Explore Deployments</span>
                <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Initiate Contact</span>
              </a>
              <a
                href={profileData.contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <span>Resume ↗</span>
              </a>
            </div>

            {/* Dynamic Telemetry Strip */}
            <div className="hero-telemetry-grid hero-fade-up delay-4">
              <div className="telemetry-stat-card">
                <span className="telemetry-stat-value">{projectsData.length}</span>
                <span className="telemetry-stat-label">Systems Shipped</span>
              </div>
              <div className="telemetry-stat-card">
                <span className="telemetry-stat-value">{liveDeploymentsCount}</span>
                <span className="telemetry-stat-label">Live Endpoints</span>
              </div>
              <div className="telemetry-stat-card">
                <span className="telemetry-stat-value">4</span>
                <span className="telemetry-stat-label">Arch Layers</span>
              </div>
              <div className="telemetry-stat-card">
                <span className="telemetry-stat-value">DeKUT</span>
                <span className="telemetry-stat-label">BSc CS Track</span>
              </div>
            </div>
          </div>

          {/* Portrait Block (Fades up after title & name tag) */}
          <div className="hero-portrait-block hero-fade-up delay-3">
            <div className="portrait-card">
              <span className="corner-tick tl" aria-hidden="true" />
              <span className="corner-tick tr" aria-hidden="true" />
              <span className="corner-tick bl" aria-hidden="true" />
              <span className="corner-tick br" aria-hidden="true" />

              <div className="portrait-header">
                <span className="portrait-label">SUBJECT // PORTRAIT</span>
                <span className="portrait-coords">{profileData.coordinates}</span>
              </div>

              <div className="portrait-visual">
                <svg
                  className="portrait-svg"
                  viewBox="0 0 240 240"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Alex Mumina Ndolo architectural portrait monogram"
                >
                  <defs>
                    <linearGradient id="portraitGridGrad" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ff2e4c" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.18" />
                    </linearGradient>
                  </defs>
                  {/* Technical Radar / Grid Rings */}
                  <rect x="8" y="8" width="224" height="224" rx="4" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <circle cx="120" cy="120" r="94" stroke="url(#portraitGridGrad)" strokeWidth="1.2" strokeDasharray="4 4" />
                  <circle cx="120" cy="120" r="74" stroke="rgba(255, 46, 76, 0.35)" strokeWidth="1" />
                  {/* Crosshair axes */}
                  <line x1="120" y1="14" x2="120" y2="34" stroke="#ff2e4c" strokeWidth="1.5" />
                  <line x1="120" y1="206" x2="120" y2="226" stroke="#ff2e4c" strokeWidth="1.5" />
                  <line x1="14" y1="120" x2="34" y2="120" stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1="206" y1="120" x2="226" y2="120" stroke="#38bdf8" strokeWidth="1.5" />
                  {/* Stylized Silhouette + AN Monogram */}
                  <circle cx="120" cy="92" r="34" fill="#12121a" stroke="#ff2e4c" strokeWidth="2" />
                  <path
                    d="M58 194C58 156 85.7 132 120 132C154.3 132 182 156 182 194"
                    fill="#12121a"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="2"
                  />
                  <text
                    x="120"
                    y="101"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="26"
                    fontWeight="700"
                    fontFamily="'Space Grotesk', sans-serif"
                    letterSpacing="2"
                  >
                    AN
                  </text>
                  <circle cx="152" cy="64" r="4" fill="#38bdf8" />
                </svg>
              </div>

              <div className="portrait-footer">
                <div className="portrait-meta-row">
                  <span className="meta-k">LOC</span>
                  <span className="meta-v">{profileData.location}</span>
                </div>
                <div className="portrait-meta-row">
                  <span className="meta-k">INST</span>
                  <span className="meta-v">DeKUT // BSc CS</span>
                </div>
                <div className="portrait-stack-pills">
                  <span>React</span>
                  <span>Vite</span>
                  <span>NestJS</span>
                  <span>PostgreSQL</span>
                  <span>n8n</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
