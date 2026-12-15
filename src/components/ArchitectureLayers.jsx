import React, { useState } from 'react';
import { profileData } from '../data/profile';
import { useInView } from '../hooks/useInView';

export const ArchitectureLayers = () => {
  const [sectionRef, isInView] = useInView({ threshold: 0.1 });
  const [activeLayerId, setActiveLayerId] = useState(profileData.architectureLayers[0].id);

  const activeLayer =
    profileData.architectureLayers.find((layer) => layer.id === activeLayerId) ||
    profileData.architectureLayers[0];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className={`section architecture-section reveal-section ${isInView ? 'is-visible' : ''}`}
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="section-header-asymmetric">
          <div>
            <span className="section-tag">[02] // ARCHITECTURE LAYERS</span>
            <h2 id="architecture-heading" className="section-title">
              Key Architecture Layers
            </h2>
          </div>
          <p className="section-subtitle">
            Full-stack system design organized from offline-capable React interfaces down to relational storage and automated pipelines.
          </p>
        </div>

        <div className="architecture-asymmetric-layout">
          {/* Interactive Stack Inspector Sidebar */}
          <aside
            className="arch-inspector-panel reveal-card"
            style={{ '--stagger-delay': '60ms' }}
            aria-live="polite"
          >
            <div className="inspector-header">
              <span className="inspector-badge">ACTIVE LAYER TELEMETRY</span>
              <span className="inspector-code">{activeLayer.code}</span>
            </div>

            <h3 className="inspector-title">{activeLayer.name}</h3>
            <p className="inspector-summary">{activeLayer.summary}</p>

            <div className="inspector-pattern-box">
              <span className="pattern-label">ARCHITECTURAL PATTERN</span>
              <p className="pattern-value">{activeLayer.pattern}</p>
            </div>

            <div className="inspector-metrics-row">
              <div className="inspector-metric">
                <span className="metric-k">PROFILE</span>
                <span className="metric-v">{activeLayer.latency}</span>
              </div>
              <div className="inspector-metric">
                <span className="metric-k">{activeLayer.metricLabel.toUpperCase()}</span>
                <span className="metric-v text-blue">{activeLayer.metricValue}%</span>
              </div>
            </div>

            <div className="blue-progress-track">
              <div
                className="blue-progress-fill"
                style={{ width: isInView ? `${activeLayer.metricValue}%` : '0%' }}
              />
            </div>

            <div className="inspector-stack">
              {activeLayer.stack.map((tech) => (
                <span key={tech} className="arch-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </aside>

          {/* 4-Layer Asymmetric Cards Grid */}
          <div className="arch-layers-grid">
            {profileData.architectureLayers.map((layer, idx) => {
              const isSelected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  onMouseEnter={() => setActiveLayerId(layer.id)}
                  className={`arch-layer-card reveal-card ${isSelected ? 'is-selected' : ''}`}
                  style={{ '--stagger-delay': `${100 + idx * 80}ms` }}
                  aria-pressed={isSelected}
                >
                  <div className="arch-card-top">
                    <span className="arch-code">{layer.code}</span>
                    <span className="arch-latency">{layer.latency}</span>
                  </div>

                  <h3 className="arch-card-title">{layer.name}</h3>
                  <p className="arch-card-desc">{layer.summary}</p>

                  <div className="arch-card-footer">
                    <div className="arch-progress-meta">
                      <span>{layer.metricLabel}</span>
                      <span className="arch-progress-pct">{layer.metricValue}%</span>
                    </div>
                    <div className="blue-progress-track">
                      <div
                        className="blue-progress-fill"
                        style={{ width: isInView ? `${layer.metricValue}%` : '0%' }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureLayers;
