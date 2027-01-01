import { motion } from 'framer-motion';

export default function SectionHeading({ number, label, title, description, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-3xl ${className}`}
    >
      <p className="font-mono-label text-xs tracking-[0.16em] uppercase text-[var(--text-secondary)] mb-4">
        <span>{number}</span>
        <span aria-hidden="true" className="mx-2 text-[var(--accent-ink)]">
          /
        </span>
        <span>{label}</span>
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.05rem] leading-relaxed text-[var(--text-secondary)] max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
