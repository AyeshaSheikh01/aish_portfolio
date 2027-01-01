import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { SITE_CONFIG } from '../data/site.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please write at least 15 characters.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedback('');
      return;
    }

    setErrors({});

    if (!SITE_CONFIG.contactFormEndpoint) {
      setStatus('error');
      setFeedback(
        'Direct email delivery is not configured yet. Please add a Formspree or POST endpoint in VITE_CONTACT_FORM_ENDPOINT, or reach out via LinkedIn or GitHub.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      setStatus('success');
      setFeedback('Thanks for reaching out. Your message has been sent.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send your message right now. Please try again later or connect directly on LinkedIn or GitHub.'
      );
    }
  };

  const inputBase =
    'w-full border bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200 focus:outline-none focus:border-[var(--accent-ink)]';

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              number="05"
              label="Contact"
              title="Have an interesting idea? Let's build something."
              description="I'm always interested in meaningful projects, collaborations, and opportunities to create something useful."
            />

            <div className="mt-10 space-y-4 border-t border-[var(--border-subtle)] pt-8">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-ink)] transition-colors" />
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      @{SITE_CONFIG.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-ink)] transition-colors" />
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      in/{SITE_CONFIG.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
              </a>

              {SITE_CONFIG.email ? (
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-ink)] transition-colors" />
                    <div>
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
                </a>
              ) : (
                <div className="flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-4">
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-4 w-4 text-[var(--text-muted)]" />
                    <div>
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Configurable via VITE_CONTACT_EMAIL
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Form Column */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-9 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`${inputBase} ${
                    errors.name ? 'border-red-500' : 'border-[var(--border-subtle)]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`${inputBase} ${
                    errors.email ? 'border-red-500' : 'border-[var(--border-subtle)]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration, opportunity, or hello"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`${inputBase} ${
                  errors.subject ? 'border-red-500' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-red-500">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a little about what you're working on or how I can help..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${inputBase} resize-y min-h-[140px] ${
                  errors.message ? 'border-red-500' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 border px-4 py-3 text-sm leading-relaxed ${
                  status === 'success'
                    ? 'border-[var(--accent-ink)] bg-[var(--bg-card)] text-[var(--text-primary)]'
                    : 'border-red-500/60 bg-[var(--bg-card)] text-[var(--text-primary)]'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-ink)]" />
                ) : (
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-500" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </Button>

              {!SITE_CONFIG.contactFormEndpoint && (
                <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                  Ready for Formspree / API endpoint via env.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
