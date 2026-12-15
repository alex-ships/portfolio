import React, { useMemo, useState } from 'react';
import { matrixCategories, matrixData } from '../data/skills';
import { useInView } from '../hooks/useInView';

const MatrixCard = ({ item, index }) => {
  const [cardRef, isCardVisible] = useInView({ threshold: 0.15 });

  return (
    <article
      ref={cardRef}
      className={`matrix-card reveal-card ${isCardVisible ? 'is-visible' : ''}`}
      style={{ '--stagger-delay': `${Math.min(index, 8) * 65}ms` }}
    >
      <div className="matrix-card-top">
        <span className="matrix-code">{item.code}</span>
        <span className="matrix-status">{item.status}</span>
      </div>

      <div className="matrix-card-title-row">
        <h3 className="matrix-name">{item.name}</h3>
        <span className="matrix-category-chip">{item.category}</span>
      </div>

      <p className="matrix-context">{item.context}</p>

      <div className="matrix-telemetry-block">
        <div className="matrix-progress-header">
          <span className="matrix-readiness-label">READINESS INDEX</span>
          <span className="matrix-readiness-val">{item.level}%</span>
        </div>
        {/* Thin blue progress bar filling to its value when the card appears */}
        <div className="blue-progress-track" aria-label={`${item.name} proficiency ${item.level}%`}>
          <div
            className="blue-progress-fill"
            style={{ width: isCardVisible ? `${item.level}%` : '0%' }}
          />
        </div>
        <div className="matrix-card-foot">
          <span>DEPLOYMENTS: {item.deployments}</span>
          <span>DOMAIN: {item.category.toUpperCase()}</span>
        </div>
      </div>
    </article>
  );
};

export const SystemsMatrix = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sectionRef, isInView] = useInView({ threshold: 0.08 });

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return matrixData.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="matrix"
      ref={sectionRef}
      className={`section matrix-section reveal-section ${isInView ? 'is-visible' : ''}`}
      aria-labelledby="matrix-heading"
    >
      <div className="container">
        <div className="section-header-asymmetric">
          <div>
            <span className="section-tag">[04] // THE SYSTEMS MATRIX</span>
            <h2 id="matrix-heading" className="section-title">
              The Systems Matrix
            </h2>
          </div>
          <p className="section-subtitle">
            Filterable technical capabilities indexed by domain, production readiness, and active system deployments.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="matrix-controls-bar">
          <div className="projects-filter-bar" role="group" aria-label="Filter matrix by domain">
            {matrixCategories.map((category) => {
              const count =
                category === 'All'
                  ? matrixData.length
                  : matrixData.filter((item) => item.category === category).length;
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  aria-pressed={isActive}
                >
                  <span>{category}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="matrix-search-wrap">
            <span className="matrix-search-prefix" aria-hidden="true">
              grep
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="filter capability..."
              aria-label="Filter technical matrix capabilities"
              className="matrix-search-input"
            />
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="matrix-grid">
            {filteredItems.map((item, idx) => (
              <MatrixCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        ) : (
          <div className="matrix-empty-state">
            <p>No matrix modules matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
            >
              Reset Matrix Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SystemsMatrix;
