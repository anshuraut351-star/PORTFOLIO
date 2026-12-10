import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Instagram,
  Send,
  AlertCircle,
  ExternalLink,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { profileData } from '../data/profile';

const CONTACT_FORM_ENDPOINT = null;

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { contact } = profileData;
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle',
    message: '',
  });

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!CONTACT_FORM_ENDPOINT) {
      setSubmitState({
        status: 'needs_backend',
        message:
          'Form validation passed! No backend email service is connected yet, so your message was not transmitted automatically. Use the button below to open your email app with this message pre-filled, or email directly.',
      });
      return;
    }

    try {
      setSubmitState({ status: 'submitting', message: '' });
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormData(initialForm);
      setSubmitState({
        status: 'sent',
        message: 'Thank you! Your message has been delivered.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Could not reach the email service right now. Please send an email directly using the mailto button.',
      });
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: contact.github,
      icon: Github,
      handle: 'anshuraut351-star',
    },
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      icon: Linkedin,
      handle: 'Anshu Kumar',
    },
    {
      label: 'Instagram',
      href: contact.instagram,
      icon: Instagram,
      handle: '@anshu_raj_raut',
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-alabaster-200/55 dark:bg-obsidian-850/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-accent inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              06 / Get In Touch
            </span>
          </div>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
            Let&apos;s Build{' '}
            <span className="text-obsidian-900/30 dark:text-white/30">
              Something Together
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-obsidian-700 dark:text-white/70">
            I&apos;m always interested in learning, collaborating, and exploring
            new opportunities. If you&apos;re looking for an enthusiastic
            developer intern or want to discuss a project, feel free to reach
            out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="p-6 rounded-xl bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 shadow-sm space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <Mail size={19} />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-obsidian-500 dark:text-white/50">
                    Email
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm sm:text-base font-semibold text-obsidian-900 dark:text-white hover:text-accent break-all transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <Phone size={19} />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-obsidian-500 dark:text-white/50">
                    Phone
                  </span>
                  <a
                    href={contact.phoneHref}
                    className="text-sm sm:text-base font-semibold text-obsidian-900 dark:text-white hover:text-accent transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors shadow-sm"
                >
                  <Mail size={15} />
                  <span>Email Me Directly</span>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 shadow-sm">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-obsidian-500 dark:text-white/50 mb-4">
                Connect Online
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-3 rounded-lg bg-alabaster-50 dark:bg-obsidian-900 border border-black/10 dark:border-white/10 hover:border-accent/60 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-md bg-accent/15 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                          <Icon size={17} />
                        </span>
                        <div>
                          <span className="block text-sm font-bold text-obsidian-900 dark:text-white">
                            {social.label}
                          </span>
                          <span className="block text-xs text-obsidian-500 dark:text-white/55">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ExternalLink
                        size={15}
                        className="text-obsidian-400 dark:text-white/40 group-hover:text-accent transition-colors"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 shadow-sm"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian-700 dark:text-white/80 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-4 py-3 rounded-lg bg-alabaster-50 dark:bg-obsidian-900 border text-sm text-obsidian-900 dark:text-white placeholder:text-obsidian-400 dark:placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent transition-colors ${
                      errors.fullName
                        ? 'border-red-500'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle size={13} />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian-700 dark:text-white/80 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-lg bg-alabaster-50 dark:bg-obsidian-900 border text-sm text-obsidian-900 dark:text-white placeholder:text-obsidian-400 dark:placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent transition-colors ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle size={13} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-obsidian-700 dark:text-white/80 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Discussion"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-3 rounded-lg bg-alabaster-50 dark:bg-obsidian-900 border text-sm text-obsidian-900 dark:text-white placeholder:text-obsidian-400 dark:placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent transition-colors ${
                    errors.subject
                      ? 'border-red-500'
                      : 'border-black/15 dark:border-white/15'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle size={13} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-obsidian-700 dark:text-white/80 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the internship role, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-3 rounded-lg bg-alabaster-50 dark:bg-obsidian-900 border text-sm text-obsidian-900 dark:text-white placeholder:text-obsidian-400 dark:placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent transition-colors resize-y ${
                    errors.message
                      ? 'border-red-500'
                      : 'border-black/15 dark:border-white/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle size={13} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submitState.status === 'needs_backend' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/35 text-xs sm:text-sm text-obsidian-800 dark:text-white/85 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <Info size={17} className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{submitState.message}</p>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <Mail size={14} />
                    <span>Open Pre-filled Email Draft</span>
                  </a>
                </div>
              )}

              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/35 flex items-center gap-2.5 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 size={17} className="shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-red-500/10 border border-red-500/35 flex items-center gap-2.5 text-sm text-red-600 dark:text-red-400"
                >
                  <AlertCircle size={17} className="shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-accent hover:bg-accent-hover disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Send size={15} />
                <span>
                  {submitState.status === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
