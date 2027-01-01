import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ayeshaAbout from '../assets/images/ayesha-about.webp';
import SectionHeading from '../components/SectionHeading.jsx';
import { SITE_CONFIG } from '../data/site.js';

const FOCUS_AREAS = [
  {
    title: 'Software Engineering',
    detail: 'Structured architecture, clean code, and reliable web & mobile applications.',
  },
  {
    title: 'AI & Machine Learning',
    detail: 'Exploring models, computer vision pipelines, and applied problem-solving.',
  },
  {
    title: 'Generative AI',
    detail: 'Working with LLMs, retrieval-augmented generation, and multi-stage agent flows.',
  },
  {
    title: 'Product-Oriented Building',
    detail: 'Turning abstract ideas into usable tools designed around real human needs.',
  },
];

const PERSONAL_DETAILS = [
  { label: 'Name', value: SITE_CONFIG.name, href: null },
  { label: 'Field', value: SITE_CONFIG.locationNote, href: null },
  {
    label: 'GitHub',
    value: SITE_CONFIG.githubHandle,
    href: SITE_CONFIG.githubUrl,
  },
  {
    label: 'LinkedIn',
    value: SITE_CONFIG.linkedinHandle,
    href: SITE_CONFIG.linkedinUrl,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="01"
          label="About"
          title="Curious by nature. Engineer by mindset."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--bg-primary)]">
                <img
                  src={ayeshaAbout}
                  alt="Ayesha Sheikh outdoors portrait"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1.5 font-mono-label text-[11px] text-[var(--text-secondary)]">
                <span>{SITE_CONFIG.name}</span>
                <span>{SITE_CONFIG.locationNote}</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="space-y-5 text-base sm:text-[1.06rem] leading-[1.78] text-[var(--text-secondary)]">
              <p className="text-lg sm:text-xl leading-[1.6] text-[var(--text-primary)] font-display">
                I&apos;m a Computer Science student drawn to building thoughtful software
                products and exploring how artificial intelligence can make complex
                problems more approachable.
              </p>
              <p>
                My work sits at the overlap of software engineering and applied AI.
                Whether I&apos;m structuring a multi-stage decision assistant, experimenting
                with hand-sign recognition pipelines, or developing a campus mobile
                application, I focus on understanding the problem first and learning
                through real implementation.
              </p>
              <p>
                I care deeply about continuous learning, clear problem-solving, and
                building things that are genuinely useful — moving beyond surface demos
                toward systems with intentional architecture and honest trade-offs.
              </p>
            </div>

            {/* Focus Areas */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-subtle)] pt-8">
              {FOCUS_AREAS.map((area) => (
                <div key={area.title}>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Personal Details Ledger */}
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border-subtle)] pt-8">
              {PERSONAL_DETAILS.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-ink)]"
                      >
                        <span>{item.value}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
