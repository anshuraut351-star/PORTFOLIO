import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';

const infoCards = [
  {
    id: 'education',
    label: 'Education',
    title: profileData.education.shortDegree,
    detail: profileData.education.college,
    icon: GraduationCap,
  },
  {
    id: 'goal',
    label: 'Career Goal',
    title: profileData.careerGoal,
    detail: 'Ready to contribute, learn, and grow with an engineering team.',
    icon: Target,
  },
  {
    id: 'interests',
    label: 'Interests',
    title: 'Web Development & Product Building',
    detail: profileData.interests.join(', ') + '.',
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section
      id="about"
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
              01 / Introduction
            </span>
          </div>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
            About <span className="text-obsidian-900/30 dark:text-white/30">Me</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-obsidian-700 dark:text-white/65">
            A little about my journey and passion for technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-obsidian-800 dark:text-white/80"
          >
            {profileData.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {infoCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="group p-5 rounded-xl bg-white dark:bg-obsidian-800/90 border border-black/10 dark:border-white/10 hover:border-accent/60 dark:hover:border-accent/60 shadow-sm transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                      <Icon size={20} />
                    </div>
                    <div className="space-y-1">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                        {card.label}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-obsidian-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm text-obsidian-600 dark:text-white/65 leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
