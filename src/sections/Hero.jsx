import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import ayeshaHero from '../assets/images/ayesha-hero.webp';
import Button from '../components/Button.jsx';
import { SITE_CONFIG } from '../data/site.js';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center py-6 lg:py-10">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-label text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[var(--text-secondary)]"
            >
              {SITE_CONFIG.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-5 text-[2.45rem] sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-semibold tracking-[-0.035em] leading-[1.03] text-[var(--text-primary)]"
            >
              Building intelligent things.{' '}
              <span className="text-[var(--text-secondary)]">
                Solving meaningful problems.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base sm:text-[1.08rem] leading-[1.7] text-[var(--text-secondary)]"
            >
              I&apos;m Ayesha — a Computer Science student and developer exploring the
              intersection of software engineering, artificial intelligence, and practical
              innovation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Button
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                variant="primary"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                variant="secondary"
              >
                <span>Let&apos;s Connect</span>
              </Button>
            </motion.div>

            {/* Mobile availability hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 inline-flex lg:hidden items-center gap-2 font-mono-label text-[11px] text-[var(--text-secondary)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]"
              />
              {SITE_CONFIG.availability}
            </motion.p>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Subtle outer hairline offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 bottom-3 left-3 border border-[var(--border-subtle)] pointer-events-none"
              />

              <figure className="relative border border-[var(--border-strong)] bg-[var(--bg-card)] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={ayeshaHero}
                    alt="Portrait of Ayesha Sheikh with arms crossed"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-contain object-center"
                  />
                </div>
                <figcaption className="flex items-end justify-between gap-2 px-2 pt-3 pb-1.5">
                  <div>
                    <p className="font-display text-sm font-medium leading-tight text-[var(--text-primary)]">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="font-mono-label mt-0.5 text-[10px] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
                      CS · Software · AI/ML
                    </p>
                  </div>
                  <span className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[var(--accent-ink)]">
                    Portfolio
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>

        <span className="hidden sm:inline font-mono-label text-[11px] tracking-[0.1em] text-[var(--text-muted)]">
          01 — 05
        </span>
      </div>
    </section>
  );
}
