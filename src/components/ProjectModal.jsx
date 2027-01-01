import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import Button from './Button.jsx';
import ProjectMotif from './ProjectMotif.jsx';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-4 sm:px-8">
              <div className="font-mono-label flex flex-wrap items-center gap-x-2 text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                <span>Case study {project.index}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--accent-ink)]">{project.status}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-7 sm:px-8 sm:py-9">
              <div className="font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                {project.categoryLabel}
              </div>
              <h2
                id="case-study-title"
                className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {project.name}
              </h2>

              <div className="mt-6 h-44 sm:h-52 w-full overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <ProjectMotif motif={project.motif} />
              </div>
              <p className="font-mono-label mt-2 text-[11px] text-[var(--text-muted)]">
                Conceptual architecture diagram — not an application screenshot.
              </p>

              {/* Action Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <Button href={project.githubUrl} external variant="primary">
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repository</span>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button href={project.liveUrl} external variant="secondary">
                    <span>Open Live Application</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                )}
                {!project.githubUrl && !project.liveUrl && (
                  <span className="font-mono-label text-xs text-[var(--text-secondary)]">
                    Repository link not yet publicly listed.
                  </span>
                )}
              </div>

              {/* Structured Case Study Sections */}
              <div className="mt-9 grid gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    01 / Overview
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                    {project.overview}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    02 / Problem &amp; Approach
                  </h3>
                </div>
                <div className="md:col-span-8 space-y-5">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Problem
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Solution
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    03 / Technical Implementation
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <ul className="space-y-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                    {project.implementation.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono-label mt-1 text-[11px] text-[var(--accent-ink)] shrink-0"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 grid gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    04 / Stack &amp; Status
                  </h3>
                </div>
                <div className="md:col-span-8 space-y-4">
                  <p className="font-mono-label text-xs leading-relaxed text-[var(--text-primary)]">
                    {project.technologies.join(' · ')}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Current status:{' '}
                    <span className="font-medium text-[var(--text-primary)]">
                      {project.status}
                    </span>
                  </p>
                  {project.scopeNote && (
                    <p className="border-t border-[var(--border-subtle)] pt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      Note: {project.scopeNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
