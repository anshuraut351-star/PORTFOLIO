import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  FileWarning,
  X,
  Info,
} from 'lucide-react';
import { profileData } from '../data/profile';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  useEffect(() => {
    const roles = profileData.typingRoles;
    const currentRole = roles[roleIndex];

    if (prefersReducedMotion) {
      setDisplayedText(roles[0]);
      return undefined;
    }

    let timeout;
    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, prefersReducedMotion]);

  const handleResumeClick = () => {
    if (profileData.resumeUrl) {
      const link = document.createElement('a');
      link.href = profileData.resumeUrl;
      link.download = 'Anshu_Kumar_Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setShowResumeNotice(true);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-black/10 dark:border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 bg-accent inline-block" />
              <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-obsidian-700 dark:text-white/75">
                {profileData.greeting}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="display-heading text-5xl sm:text-6xl md:text-7xl xl:text-[82px] font-extrabold uppercase tracking-tight">
                <span className="text-obsidian-900 dark:text-white block">
                  {profileData.name}
                </span>
                <span className="text-obsidian-900/35 dark:text-white/35 block">
                  {profileData.title}
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-3 min-h-[32px]">
              <span className="text-xs font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-accent/15 text-accent border border-accent/25">
                Role
              </span>
              <p
                className="text-base sm:text-lg font-semibold text-obsidian-900 dark:text-white/95"
                aria-live="polite"
              >
                <span>{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-5 bg-accent ml-1 align-middle animate-pulse"
                />
              </p>
            </div>

            <p className="max-w-xl text-base sm:text-[17px] leading-relaxed text-obsidian-700 dark:text-white/70">
              {profileData.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center rounded-sm overflow-hidden border border-accent bg-accent text-white hover:bg-accent-hover transition-all duration-200 shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="px-4 sm:px-5 py-3 text-xs font-semibold uppercase tracking-[0.11em]">
                  Explore My Work
                </span>
                <span className="px-3 py-3 bg-black/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight size={16} />
                </span>
              </a>

              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-sm border border-black/20 dark:border-white/20 bg-white/80 dark:bg-obsidian-800 text-obsidian-900 dark:text-white text-xs font-semibold uppercase tracking-[0.1em] hover:border-accent dark:hover:border-accent hover:text-accent dark:hover:text-accent transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download size={15} />
                <span>Download Resume</span>
                {!profileData.resumeUrl && (
                  <span className="ml-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-obsidian-600 dark:text-white/60">
                    Soon
                  </span>
                )}
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-sm border border-black/10 dark:border-white/15 sm:border-transparent text-obsidian-800 dark:text-white/85 hover:text-accent dark:hover:text-accent text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail size={15} />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-[360px] xl:h-[360px] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full bg-gradient-to-br from-accent/85 via-accent/35 to-transparent blur-[1px] opacity-90"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-accent/55 animate-spin-slow"
              />
              <div className="relative w-[86%] h-[86%] rounded-full p-1.5 bg-alabaster-100 dark:bg-obsidian-900 border-2 border-accent/70 shadow-2xl animate-float-subtle">
                <div className="w-full h-full rounded-full overflow-hidden bg-obsidian-800">
                  <img
                    src={profileData.profileImage}
                    alt={`${profileData.name} — ${profileData.title}`}
                    className="w-full h-full object-cover object-center select-none"
                  />
                </div>
              </div>
              <a
                href="#contact"
                className="absolute -bottom-1 left-2 sm:left-4 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-accent hover:bg-accent-hover text-white flex flex-col items-center justify-center text-center shadow-lg border-4 border-alabaster-100 dark:border-obsidian-900 transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider leading-tight">
                  Open For
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider leading-tight mt-0.5">
                  Internship
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.18em] text-obsidian-600 dark:text-white/50">
          <span>BCA 2nd Year &bull; Tula&apos;s Institute, Dehradun</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            Seeking Web / Full Stack Internship
          </span>
        </div>
      </div>

      <AnimatePresence>
        {showResumeNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-xl bg-white dark:bg-obsidian-800 border border-black/10 dark:border-white/15 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <FileWarning size={20} />
                  </div>
                  <div>
                    <h2
                      id="resume-modal-title"
                      className="text-lg font-bold text-obsidian-900 dark:text-white"
                    >
                      Resume PDF Coming Soon
                    </h2>
                    <p className="text-xs font-mono uppercase tracking-wider text-accent">
                      Placeholder State
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResumeNotice(false)}
                  aria-label="Close resume notice"
                  className="p-1.5 rounded-md text-obsidian-500 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm text-obsidian-700 dark:text-white/75 leading-relaxed">
                <p>
                  The downloadable resume PDF has not been attached yet. Rather
                  than serving a dummy file, this button shows a placeholder
                  state until the final PDF is supplied.
                </p>
                <div className="p-3 rounded-lg bg-alabaster-100 dark:bg-obsidian-900 border border-black/10 dark:border-white/10 flex items-start gap-2.5 text-xs">
                  <Info size={15} className="text-accent shrink-0 mt-0.5" />
                  <span>
                    In the meantime, feel free to explore the portfolio or reach
                    out directly via email at{' '}
                    <a
                      href={`mailto:${profileData.contact.email}`}
                      className="text-accent underline font-medium"
                    >
                      {profileData.contact.email}
                    </a>
                    .
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href="#contact"
                  onClick={() => setShowResumeNotice(false)}
                  className="px-4 py-2 rounded-md bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Contact Me
                </a>
                <button
                  type="button"
                  onClick={() => setShowResumeNotice(false)}
                  className="px-4 py-2 rounded-md border border-black/15 dark:border-white/15 text-xs font-semibold uppercase tracking-wider text-obsidian-800 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
