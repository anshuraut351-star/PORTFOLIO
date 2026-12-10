import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Clock, FolderGit2 } from 'lucide-react';
import { projectsData } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-accent inline-block" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                03 / Selected Works
              </span>
            </div>
            <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
              Featured{' '}
              <span className="text-obsidian-900/30 dark:text-white/30">
                Projects
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-obsidian-700 dark:text-white/65">
              Some projects and experiments from my development journey.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start md:self-auto px-3 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-[11px] font-mono uppercase tracking-wider text-accent">
            <FolderGit2 size={13} />
            Demo Entries &bull; Editable Data
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col rounded-xl overflow-hidden bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 hover:border-accent/60 dark:hover:border-accent/60 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-900">
                <img
                  src={project.thumbnail}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-obsidian-900/85 backdrop-blur-sm border border-white/15 font-mono text-xs font-semibold text-white">
                  PROJECT {project.number}
                </div>
                {project.isDemoEntry && (
                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-accent/90 text-white font-mono text-[10px] uppercase tracking-wider font-semibold">
                    Demo Concept
                  </div>
                )}
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-obsidian-900 dark:text-white group-hover:text-accent transition-colors duration-200 leading-snug">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-obsidian-700 dark:text-white/70 flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-alabaster-100 dark:bg-obsidian-900 text-obsidian-800 dark:text-white/80 border border-black/10 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-black/15 dark:border-white/15 text-xs font-semibold uppercase tracking-wider text-obsidian-900 dark:text-white hover:border-accent hover:text-accent transition-colors"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-dashed border-black/20 dark:border-white/15 text-[11px] font-mono text-obsidian-500 dark:text-white/50 bg-black/[0.02] dark:bg-white/[0.02]"
                    >
                      <Github size={13} />
                      <span>Repository Coming Soon</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-dashed border-accent/40 text-[11px] font-mono text-accent bg-accent/5"
                    >
                      <Clock size={13} />
                      <span>Demo Coming Soon</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
