import React, { useState, useMemo } from 'react';
import { projectsData } from '../data/projects';
import { useInView } from '../hooks/useInView';
import ProjectCard from './ProjectCard';

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sectionRef, isInView] = useInView({ threshold: 0.08 });

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projectsData.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="deployments"
      ref={sectionRef}
      className={`section projects-section reveal-section ${isInView ? 'is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header-asymmetric">
          <div>
            <span className="section-tag">[03] // FLAGSHIP DEPLOYMENTS</span>
            <h2 id="projects-heading" className="section-title">
              Flagship Deployments
            </h2>
          </div>
          <p className="section-subtitle">
            Production web applications, offline-first PWAs, and automated pipelines. Click &ldquo;Inspect Architecture&rdquo; on any card for system specs.
          </p>
        </div>

        <div className="deployments-toolbar">
          <div className="projects-filter-bar" role="group" aria-label="Filter deployments by category">
            {categories.map((category) => {
              const count =
                category === 'All'
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === category).length;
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

          <span className="toolbar-telemetry">
            SHOWING {filteredProjects.length}/{projectsData.length} SYSTEMS
          </span>
        </div>

        <div className="projects-asymmetric-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isInView}
              isSpanning={selectedCategory === 'All' && (index === 0 || index === 3)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
