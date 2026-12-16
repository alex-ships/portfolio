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
                <div className="portrait-photo-frame">
                  <img
                    src="/profile.jpg"
                    alt={profileData.name}
                    className="portrait-photo"
                  />
                  <span className="portrait-photo-tag" aria-hidden="true">
                    <span className="portrait-tag-dot" />
                    <span>IMG // AN-01</span>
                  </span>
                </div>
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
