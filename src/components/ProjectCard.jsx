import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import ProjectMotif from './ProjectMotif.jsx';

export default function ProjectCard({ project, onOpen, featured = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-colors duration-200 hover:border-[var(--border-strong)] ${
        featured ? 'md:col-span-2 md:grid md:grid-cols-12' : 'h-full'
      }`}
    >
      {/* Abstract Architectural Diagram Header (not a fabricated screenshot) */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open case study for ${project.name}`}
        className={`relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)] ${
          featured
            ? 'md:col-span-6 md:border-b-0 md:border-r aspect-[16/9] md:aspect-auto md:min-h-[300px]'
            : 'aspect-[16/9]'
        }`}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ProjectMotif motif={project.motif} />
        </div>
        <span className="font-mono-label absolute top-3.5 left-4 text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
          {project.index}
        </span>
        <span className="font-mono-label absolute bottom-3 left-4 text-[10px] tracking-[0.08em] uppercase text-[var(--text-muted)]">
          Architecture motif
        </span>
      </button>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'md:col-span-6 md:p-9' : ''
        }`}
      >
        <div>
          {/* Clean unboxed metadata row */}
          <div className="font-mono-label flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-[0.06em] uppercase text-[var(--text-secondary)]">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span className="text-[var(--accent-ink)]">{project.status}</span>
          </div>

          <h3
            className={`font-display mt-3 font-semibold tracking-[-0.025em] text-[var(--text-primary)] ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="text-left transition-colors duration-200 hover:text-[var(--accent-ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {project.name}
            </button>
          </h3>

          <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          {/* Clean unboxed tech stack */}
          <p className="font-mono-label mt-5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {/* Footer actions */}
        <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>Case study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[var(--accent-ink)] transition-opacity hover:opacity-80"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
