import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects.js';

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            number="02"
            label="Selected Work"
            title="Things I've been building."
            description="A collection of software engineering, mobile, computer vision, and AI projects — documented honestly by current scope and implementation."
          />
          <p className="font-mono-label text-xs text-[var(--text-muted)] shrink-0">
            Showing {filteredProjects.length} of {PROJECTS.length}
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative isolate overflow-hidden whitespace-nowrap shrink-0 px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--accent-on)] border border-transparent'
                    : 'text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-filter"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[var(--accent)] z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Asymmetric Project Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={onSelectProject}
                featured={activeFilter === 'All' && index === 0}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No projects match this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
