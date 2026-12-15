import React from 'react';
import { profileData } from '../data/profile';
import { timelineData } from '../data/timeline';
import { useInView } from '../hooks/useInView';

export const Background = () => {
  const [sectionRef, isInView] = useInView({ threshold: 0.08 });

  return (
    <section
      id="background"
      ref={sectionRef}
      className={`section background-section reveal-section ${isInView ? 'is-visible' : ''}`}
      aria-labelledby="background-heading"
    >
      <div className="container">
        <div className="section-header-asymmetric">
          <div>
            <span className="section-tag">[01] // BACKGROUND</span>
            <h2 id="background-heading" className="section-title">
              Background &amp; Dossier
            </h2>
          </div>
          <p className="section-subtitle">
            Academic foundations in Computer Science, hands-on software engineering training, and practical full-stack execution.
          </p>
        </div>

        <div className="background-asymmetric-grid">
          {/* Left: Terminal Bio & Dynamic Data Points */}
          <div className="bio-dossier-col">
            <article
              className="terminal-card reveal-card"
              style={{ '--stagger-delay': '60ms' }}
            >
              <div className="terminal-chrome">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="dot red" />
                  <span className="dot amber" />
                  <span className="dot green" />
                </div>
                <span className="terminal-filename">dossier://alex_ndolo.md</span>
                <span className="terminal-perm">READ-ONLY</span>
              </div>

              <div className="terminal-body">
                <div className="terminal-cmd-line">
                  <span className="prompt-symbol">$</span>
                  <span>cat ./bio --summary</span>
                </div>

                <div className="about-bio">
                  {profileData.bioSentences.map((sentence, idx) => (
                    <p key={idx} className="bio-paragraph">
                      {sentence}
                    </p>
                  ))}
                </div>
              </div>
            </article>

            {/* Quick Fact Telemetry Grid */}
            <div className="about-meta-grid">
              {[
                { label: 'Base Location', value: profileData.location, code: 'GEO' },
                { label: 'Degree Track', value: 'BSc CS @ DeKUT', code: 'EDU' },
                { label: 'Engineering Focus', value: 'Frontend & Full Stack', code: 'SPEC' },
                { label: 'Availability', value: profileData.availability, code: 'STAT', accent: true },
              ].map((item, idx) => (
                <div
                  key={item.code}
                  className="meta-card reveal-card"
                  style={{ '--stagger-delay': `${140 + idx * 70}ms` }}
                >
                  <div className="meta-card-top">
                    <span className="meta-label">{item.label}</span>
                    <span className="meta-code">{item.code}</span>
                  </div>
                  <span className={`meta-value ${item.accent ? 'text-accent' : ''}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education, Training & Certifications Sequential Timeline */}
          <div className="timeline-col">
            <div className="timeline-header-bar">
              <span className="timeline-header-label">CHRONOLOGY // MILESTONES</span>
              <span className="timeline-header-count">{timelineData.length} ENTRIES</span>
            </div>

            <div className="timeline-items">
              {timelineData.map((item, idx) => (
                <article
                  key={item.id}
                  className="timeline-card reveal-card"
                  style={{ '--stagger-delay': `${120 + idx * 90}ms` }}
                >
                  <div className="timeline-card-header">
                    <div className="timeline-badges">
                      <span className="timeline-type-pill">{item.type}</span>
                      {item.status && <span className="timeline-status-pill">{item.status}</span>}
                    </div>
                    {item.period && <span className="timeline-period">{item.period}</span>}
                  </div>

                  <h3 className="timeline-item-title">{item.title}</h3>
                  <div className="timeline-institution-line">
                    <span className="timeline-institution">{item.institution}</span>
                    {item.location && (
                      <>
                        <span className="timeline-separator">/</span>
                        <span className="timeline-location">{item.location}</span>
                      </>
                    )}
                  </div>

                  <p className="timeline-description">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Background;
