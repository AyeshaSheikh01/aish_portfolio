import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/site.js';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              {SITE_CONFIG.name}
              <span className="text-[var(--accent-ink)]">.</span>
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {SITE_CONFIG.closingStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            {SITE_CONFIG.email ? (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 text-[var(--text-muted)]"
                title="Set VITE_CONTACT_EMAIL to display your email address"
              >
                <Mail className="h-4 w-4" />
                <span>Email (configurable)</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-label text-xs text-[var(--text-muted)]">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
