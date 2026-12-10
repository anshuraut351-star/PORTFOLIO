import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Palette,
  Braces,
  MonitorSmartphone,
  Terminal,
  Cpu,
  Server,
  Database,
  Layers,
  GitBranch,
  Github,
  Laptop,
  Info,
} from 'lucide-react';
import { skillsData, skillCategories } from '../data/skills';

const iconMap = {
  html: Code2,
  css: Palette,
  js: Braces,
  responsive: MonitorSmartphone,
  python: Terminal,
  c: Cpu,
  node: Server,
  mysql: Database,
  mongodb: Layers,
  git: GitBranch,
  github: Github,
  vscode: Laptop,
};

function CircularSkillCard({ skill, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(
    prefersReducedMotion ? skill.demoProgress : 0
  );

  const Icon = iconMap[skill.iconKey] || Code2;
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const targetOffset =
    circumference - (skill.demoProgress / 100) * circumference;

  useEffect(() => {
    if (!isInView) return undefined;
    if (prefersReducedMotion) {
      setCount(skill.demoProgress);
      return undefined;
    }

    let frameId;
    const duration = 950;
    const start = performance.now();

    const animateCount = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * skill.demoProgress));
      if (progress < 1) {
        frameId = requestAnimationFrame(animateCount);
      }
    };

    frameId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, skill.demoProgress, prefersReducedMotion]);

  const isLearning = skill.status === 'learning';

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.04, 0.25) }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group relative flex flex-col items-center p-5 sm:p-6 rounded-xl bg-white dark:bg-obsidian-800/90 border border-black/10 dark:border-white/10 hover:border-accent/60 dark:hover:border-accent/60 shadow-sm transition-all duration-200"
    >
      <div className="w-full flex items-center justify-between mb-3 gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-obsidian-500 dark:text-white/45">
          {skill.category}
        </span>
        {isLearning ? (
          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
            Learning
          </span>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-obsidian-500 dark:text-white/45">
            Demo
          </span>
        )}
      </div>

      <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-black/10 dark:text-white/10"
          />
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={isLearning ? '#F59E0B' : '#E85D35'}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{
              strokeDashoffset: prefersReducedMotion
                ? targetOffset
                : circumference,
            }}
            animate={{
              strokeDashoffset: isInView ? targetOffset : circumference,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
              isLearning
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                : 'bg-accent/15 text-accent'
            }`}
          >
            <Icon size={20} />
          </div>
          <span className="mt-1 font-mono text-xs font-bold text-obsidian-900 dark:text-white">
            {count}%
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-center text-sm sm:text-base font-bold text-obsidian-900 dark:text-white leading-snug">
        {skill.name}
      </h3>
      <p className="mt-1 text-[11px] font-mono text-obsidian-500 dark:text-white/50 text-center">
        {isLearning ? 'Currently exploring' : 'Placeholder metric'}
      </p>
    </motion.div>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-alabaster-200/55 dark:bg-obsidian-850/60 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-accent inline-block" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                02 / Technical Stack
              </span>
            </div>
            <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
              Technical{' '}
              <span className="text-obsidian-900/30 dark:text-white/30">
                Skills
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-obsidian-700 dark:text-white/65">
              Core languages, frameworks, databases, and tools in my development
              toolkit.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {skillCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${
                    isSelected
                      ? 'bg-accent text-white shadow-sm'
                      : 'bg-white dark:bg-obsidian-800 text-obsidian-700 dark:text-white/70 border border-black/10 dark:border-white/10 hover:border-accent/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8 px-4 py-3 rounded-lg bg-white/80 dark:bg-obsidian-800/80 border border-black/10 dark:border-white/10 flex items-center gap-2.5 text-xs text-obsidian-700 dark:text-white/70">
          <Info size={15} className="text-accent shrink-0" />
          <span>
            <strong className="text-obsidian-900 dark:text-white">Note:</strong>{' '}
            Circular percentages shown below are editable demo placeholder
            values. Technologies marked{' '}
            <span className="font-mono text-amber-600 dark:text-amber-400">
              Learning
            </span>{' '}
            (Node.js, MongoDB) represent active learning areas.
          </span>
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <CircularSkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
