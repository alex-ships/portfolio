import React from 'react';
import { useInView } from '../hooks/useInView';

export const ClosingCTA = () => {
  const [sectionRef, isInView] = useInView({ threshold: 0.15 });

  const dotCount = 24;
  const radius = 112;
  const cx = 130;
  const cy = 130;

  const dots = Array.from({ length: dotCount }, (_, i) => {
    const angle = (i / dotCount) * Math.PI * 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    const isHighlight = i % 4 === 0;
    const isBlue = i % 8 === 2;
    return { x, y, isHighlight, isBlue, idx: i };
  });

  const handleCtaClick = () => {
    const input = document.getElementById('contact-name');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (input) {
      window.setTimeout(() => input.focus({ preventScroll: true }), 450);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`section closing-cta-section reveal-section ${isInView ? 'is-visible' : ''}`}
      aria-labelledby="closing-cta-heading"
    >
      <div className="container">
        <div className="closing-cta-panel">
          <span className="corner-tick tl" aria-hidden="true" />
          <span className="corner-tick tr" aria-hidden="true" />
          <span className="corner-tick bl" aria-hidden="true" />
          <span className="corner-tick br" aria-hidden="true" />

          <span className="section-tag">[READY // HANDSHAKE]</span>
          <h2 id="closing-cta-heading" className="closing-cta-title">
            Let&apos;s Architect Something Extraordinary.
          </h2>
          <p className="closing-cta-subtitle">
            Open to frontend engineering roles, full-stack builds, and practical community-driven software collaborations.
          </p>

          {/* Red Button with a Ring of Dots Orbiting It */}
          <div className="orbit-cta-stage">
            <svg
              className="orbit-dots-svg"
              viewBox="0 0 260 260"
              aria-hidden="true"
            >
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="rgba(255, 46, 76, 0.14)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              {dots.map((d) => (
                <circle
                  key={d.idx}
                  cx={d.x}
                  cy={d.y}
                  r={d.isHighlight ? 3.1 : 1.9}
                  fill={d.isBlue ? '#38bdf8' : d.isHighlight ? '#ff2e4c' : 'rgba(241, 245, 249, 0.55)'}
                />
              ))}
            </svg>

            <button
              type="button"
              onClick={handleCtaClick}
              className="orbit-red-cta-btn"
            >
              <span>Initiate Build</span>
              <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingCTA;
