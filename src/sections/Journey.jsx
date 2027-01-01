import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { JOURNEY_ENTRIES } from '../data/journey.js';

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="04"
          label="Journey"
          title="Always learning. Always building."
          description="How my coursework, curiosity, and personal projects fit together — structured around themes rather than invented titles or timelines."
        />

        <div className="mt-14 relative">
          {/* Vertical hairline rail */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[18px] top-2 bottom-2 w-px bg-[var(--border-subtle)]"
          />

          <ol className="space-y-0 divide-y divide-[var(--border-subtle)] sm:divide-y-0 sm:space-y-12">
            {JOURNEY_ENTRIES.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative py-8 first:pt-0 sm:py-0 sm:pl-14"
              >
                {/* Node on vertical line */}
                <span
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-0 top-1 h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-primary)] font-mono-label text-[11px] text-[var(--accent-ink)]"
                >
                  {entry.index}
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                  <div className="lg:col-span-4">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      <span className="sm:hidden mr-2 text-[var(--accent-ink)]">
                        {entry.index}
                      </span>
                      {entry.phase}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                      {entry.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-sm sm:text-base leading-[1.75] text-[var(--text-secondary)]">
                      {entry.description}
                    </p>
                    <p className="font-mono-label mt-4 text-[11px] text-[var(--text-muted)]">
                      {entry.focus.join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
