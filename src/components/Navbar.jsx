import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-alabaster-100/90 dark:bg-obsidian-900/90 backdrop-blur-md border-b border-black/10 dark:border-white/10 shadow-sm'
          : 'bg-alabaster-100/75 dark:bg-obsidian-900/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          className="group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
          <span className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight uppercase text-obsidian-900 dark:text-[#F5F5F5] leading-none">
            ANSHU
            <span className="text-accent inline-block mx-0.5">.</span>
            KUMAR
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-6 xl:gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 group ${
                    isActive
                      ? 'text-obsidian-900 dark:text-white'
                      : 'text-obsidian-700/70 dark:text-white/65 hover:text-obsidian-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-obsidian-800/90 flex items-center justify-center text-obsidian-900 dark:text-[#F5F5F5] hover:border-accent dark:hover:border-accent hover:text-accent dark:hover:text-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -35, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 35, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center border border-black/15 dark:border-white/15 bg-white/70 dark:bg-obsidian-800/80 hover:border-accent dark:hover:border-accent transition-colors duration-200 rounded-sm overflow-hidden group"
          >
            <span className="w-8 h-9 bg-accent text-white flex items-center justify-center transition-transform duration-200 group-hover:bg-accent-hover">
              <ArrowUpRight size={15} />
            </span>
            <span className="px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian-900 dark:text-white">
              Let&apos;s Talk
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-obsidian-800/90 flex items-center justify-center text-obsidian-900 dark:text-white hover:border-accent transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 bg-alabaster-50 dark:bg-obsidian-850"
          >
            <ul className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-semibold uppercase tracking-[0.1em] transition-colors ${
                        isActive
                          ? 'bg-accent/10 text-accent'
                          : 'text-obsidian-800 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
