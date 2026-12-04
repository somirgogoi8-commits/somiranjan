import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioHelpers';

const INQUIRY_FOCUS_OPTIONS = [
  'Web Platform',
  'Interactive Experience',
  'Creative Portfolio',
  'Collaboration',
];

export function ContactSection() {
  const { contact } = PORTFOLIO_CONFIG;

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    projectType: INQUIRY_FOCUS_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedValues({ ...values });
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setValues({
      name: '',
      email: '',
      projectType: INQUIRY_FOCUS_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full scroll-mt-20 bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between space-y-10 lg:col-span-5"
          >
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
                {contact.kicker}
              </p>
              <h2
                id="contact-heading"
                className="font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
              >
                <span className="block">{contact.headingLine1}</span>
                <span className="text-brand-gradient block">{contact.headingLine2}</span>
              </h2>
              <p className="text-base leading-relaxed text-[#C8C8D2]">
                {contact.supportingText}
              </p>
            </div>

            {/* Direct Email Block */}
            <div className="space-y-4 border-t border-white/10 pt-8">
              <p className="text-xs font-medium tracking-[0.2em] text-[#8E8E98]">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="font-display inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold tracking-[0.06em] text-[#F5F5F7] transition-colors hover:text-[#007BA7] sm:text-xl"
                >
                  <Mail className="h-5 w-5 text-[#007BA7]" />
                  <span>{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#C8C8D2] transition-colors hover:border-[#007BA7] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#007BA7]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#8E8E98]">{contact.emailHelper}</p>
            </div>

            {/* Social Links */}
            <div className="space-y-4 border-t border-white/10 pt-8">
              <p className="text-xs font-medium tracking-[0.2em] text-[#8E8E98]">
                Social Channels
              </p>
              <div className="grid grid-cols-1 gap-3">
                {contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex min-h-[50px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111114] px-5 py-3 transition-colors duration-200 hover:border-[#007BA7]/70"
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <span className="text-sm font-semibold text-[#F5F5F7]">
                        {social.label}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-mono text-xs text-[#C8C8D2]">
                        {social.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#007BA7]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass rounded-2xl p-6 sm:p-10 lg:col-span-7"
          >
            {submittedValues ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between space-y-8 py-4"
              >
                <div className="space-y-4">
                  <p className="text-xs font-medium tracking-[0.22em] text-[#007BA7]">
                    Inquiry Prepared
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-[0.04em] text-[#F5F5F7]">
                    Thank you, {submittedValues.name}.
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#C8C8D2]">
                    Your project note has been validated and formatted for{' '}
                    <span className="text-[#F5F5F7]">{contact.email}</span>. Use the
                    button below to open your email client with everything pre-filled, or
                    start a new note.
                  </p>
                </div>

                <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#0A0A0A] p-5 text-sm">
                  <div className="flex flex-wrap gap-x-3 text-xs text-[#8E8E98]">
                    <span>From: {submittedValues.email}</span>
                    <span aria-hidden="true">·</span>
                    <span>Focus: {submittedValues.projectType}</span>
                  </div>
                  <p className="leading-relaxed text-[#F5F5F7]">
                    {submittedValues.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={buildMailtoHref(contact.email, submittedValues)}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#007BA7] to-[#FF2D95] px-6 py-3 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-white transition-opacity hover:opacity-95"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open In Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-white/15 bg-[#111114] px-5 py-3 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#F5F5F7] transition-colors hover:border-white/35"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-[0.16em] text-[#C8C8D2]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#666672] focus:border-[#007BA7] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="text-xs text-[#FF2D95]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-[0.16em] text-[#C8C8D2]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@domain.com"
                      className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#666672] focus:border-[#007BA7] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="text-xs text-[#FF2D95]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Focus Selector */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-medium tracking-[0.16em] text-[#C8C8D2]">
                    Project Focus
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_FOCUS_OPTIONS.map((option) => {
                      const active = values.projectType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setValues((prev) => ({ ...prev, projectType: option }))
                          }
                          aria-pressed={active}
                          className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'border-[#007BA7] bg-[#007BA7]/20 text-[#F5F5F7]'
                              : 'border-white/10 bg-[#0A0A0A] text-[#8E8E98] hover:border-white/25 hover:text-[#F5F5F7]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-[0.16em] text-[#C8C8D2]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share your idea, goals, or collaboration details..."
                    className="w-full resize-y rounded-xl border border-white/12 bg-[#0A0A0A] px-4 py-3 text-sm leading-relaxed text-[#F5F5F7] placeholder:text-[#666672] focus:border-[#007BA7] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs text-[#FF2D95]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#8E8E98]">
                    Direct reply via email once submitted.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#007BA7] to-[#FF2D95] px-7 py-3 text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-white shadow-[0_0_26px_rgba(0,123,167,0.28)] transition-all duration-200 hover:shadow-[0_0_32px_rgba(255,45,149,0.35)]"
                  >
                    <span>{contact.ctaLabel}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
