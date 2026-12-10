import React from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, ArrowUp } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
  const { contact } = profileData;
  const year = new Date().getFullYear();

  const footerLinks = [
    {
      label: 'Email',
      href: `mailto:${contact.email}`,
      title: `Email: ${contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      href: contact.phoneHref,
      title: `Call: ${contact.phone}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'GitHub',
      href: contact.github,
      title: 'GitHub Profile',
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      title: 'LinkedIn Profile',
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Instagram',
      href: contact.instagram,
      title: 'Instagram Profile',
      icon: Instagram,
      external: true,
    },
  ];

  return (
    <footer className="relative z-10 border-t border-black/10 dark:border-white/10 bg-alabaster-100 dark:bg-obsidian-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="font-display text-2xl font-extrabold uppercase tracking-tight text-obsidian-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
          >
            ANSHU<span className="text-accent">.</span>KUMAR
          </a>
          <p className="mt-1 text-xs text-obsidian-600 dark:text-white/55">
            &copy; {year} {profileData.name}. Full Stack Developer Portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {footerLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                title={item.title}
                aria-label={item.title}
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-obsidian-900 text-obsidian-800 dark:text-white/80 hover:border-accent hover:bg-accent hover:text-white dark:hover:border-accent dark:hover:bg-accent dark:hover:text-white transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Icon size={16} />
                <span className="hidden sm:inline text-xs font-semibold">
                  {item.label}
                </span>
              </a>
            );
          })}

          <a
            href="#home"
            title="Back to top"
            aria-label="Back to top"
            className="cursor-pointer w-9 h-9 rounded-md bg-accent hover:bg-accent-hover text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 ml-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
