import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { SKILL_CATEGORIES } from '../data/skills.js';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const groups = SKILL_CATEGORIES.filter((cat) => cat.id !== 'all');
  const visibleGroups =
    activeCategory === 'all'
      ? groups
      : groups.filter((group) => group.id === activeCategory);

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="03"
          label="Toolkit"
          title="Tools I use to turn ideas into products."
          description="Grouped by domain across programming, application development, AI/ML exploration, backend services, and daily developer tooling."
        />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`relative isolate overflow-hidden whitespace-nowrap shrink-0 px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--accent-on)] border border-transparent'
                    : 'text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-skill-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[var(--accent)] z-0"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Editorial Hairline Ledger */}
        <div className="mt-6 divide-y divide-[var(--border-subtle)]">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-9 sm:py-10 items-start"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-8 flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 font-mono-label text-xs sm:text-[13px] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)]"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
