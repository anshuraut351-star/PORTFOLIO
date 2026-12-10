import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BookOpen } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Education() {
  const { education } = profileData;

  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-b border-black/10 dark:border-white/10"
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
              05 / Academic Background
            </span>
          </div>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
            Education{' '}
            <span className="text-obsidian-900/30 dark:text-white/30">
              Timeline
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-obsidian-700 dark:text-white/65">
            Building a strong computer science foundation alongside hands-on web
            development practice.
          </p>
        </motion.div>

        <div className="relative max-w-3xl pl-8 sm:pl-10">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent via-accent/40 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -left-8 sm:-left-10 top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-md ring-4 ring-alabaster-100 dark:ring-obsidian-900"
            >
              <GraduationCap size={14} />
            </div>

            <article className="p-6 sm:p-8 rounded-xl bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 hover:border-accent/60 shadow-sm transition-colors duration-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-xs font-semibold uppercase tracking-wider">
                  Current Status: {education.year}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-obsidian-600 dark:text-white/60">
                  <MapPin size={13} className="text-accent" />
                  Dehradun, India
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-obsidian-900 dark:text-white">
                {education.degree}
              </h3>

              <p className="mt-1.5 text-sm sm:text-base font-semibold text-accent">
                {education.college}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-obsidian-700 dark:text-white/75">
                {education.description}
              </p>

              <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2 text-xs text-obsidian-600 dark:text-white/60">
                <BookOpen size={14} className="text-accent" />
                <span>
                  Core Focus: Software Development, Programming Fundamentals
                  &amp; Modern Web Technologies
                </span>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
