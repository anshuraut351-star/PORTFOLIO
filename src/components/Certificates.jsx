import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, Calendar, Building2, X, Info } from 'lucide-react';
import { certificatesData } from '../data/certificates';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      className="py-20 sm:py-24 bg-alabaster-200/55 dark:bg-obsidian-850/60 border-b border-black/10 dark:border-white/10"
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
                04 / Credentials
              </span>
            </div>
            <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-obsidian-900 dark:text-white">
              Certificates &amp;{' '}
              <span className="text-obsidian-900/30 dark:text-white/30">
                Achievements
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-obsidian-700 dark:text-white/65">
              Gallery layout prepared for verified certificates and learning
              milestones.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start md:self-auto px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Award size={13} />
            Placeholder Cards Only
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificatesData.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-xl overflow-hidden bg-white dark:bg-obsidian-800/95 border border-black/10 dark:border-white/10 hover:border-accent/60 shadow-sm transition-all duration-200"
            >
              <div className="relative aspect-[16/10] bg-obsidian-900 overflow-hidden">
                <img
                  src={cert.image}
                  alt={`${cert.title} placeholder`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {cert.isPlaceholder && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-obsidian-900/85 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-accent">
                    Demo Slot
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-obsidian-900 dark:text-white">
                  {cert.title}
                </h3>

                <div className="mt-3 space-y-2 text-xs text-obsidian-600 dark:text-white/65 flex-1">
                  <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-accent shrink-0" />
                    <span>{cert.issuerPlaceholder}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-accent shrink-0" />
                    <span>{cert.datePlaceholder}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-black/15 dark:border-white/15 bg-alabaster-50 dark:bg-obsidian-900 text-obsidian-900 dark:text-white text-xs font-semibold uppercase tracking-wider hover:border-accent hover:bg-accent hover:text-white transition-all duration-200"
                >
                  <Eye size={14} />
                  <span>View Certificate</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-lg rounded-xl overflow-hidden bg-white dark:bg-obsidian-800 border border-black/10 dark:border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-black/10 dark:border-white/10">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="text-base sm:text-lg font-bold text-obsidian-900 dark:text-white"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-accent">
                    Placeholder Certificate Preview
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-md text-obsidian-500 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="rounded-lg overflow-hidden border border-black/10 dark:border-white/10">
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} preview`}
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="p-3.5 rounded-lg bg-alabaster-100 dark:bg-obsidian-900 border border-black/10 dark:border-white/10 flex items-start gap-2.5 text-xs text-obsidian-700 dark:text-white/75 leading-relaxed">
                  <Info size={15} className="text-accent shrink-0 mt-0.5" />
                  <span>
                    This is a placeholder entry for demonstration purposes and
                    does not represent an issued credential yet. Update{' '}
                    <code className="font-mono text-accent">
                      src/data/certificates.js
                    </code>{' '}
                    with your verified certificate image, issuer, date, and
                    credential URL.
                  </span>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-black/10 dark:border-white/10 flex justify-end gap-3">
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-md bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Open Credential
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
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
