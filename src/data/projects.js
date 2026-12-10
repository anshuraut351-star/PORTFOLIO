/**
 * Editable Projects Data
 * ----------------------
 * Initial demonstration entries until real repositories and live deployments
 * are verified. Replace `githubUrl: null` and `liveUrl: null` with verified
 * URLs when ready.
 */
import portfolioThumb from '../assets/projects/project-portfolio.svg';
import foresightThumb from '../assets/projects/project-foresight.svg';
import ecommerceThumb from '../assets/projects/project-ecommerce.svg';
import weatherThumb from '../assets/projects/project-weather.svg';

export const projectsData = [
  {
    id: 'portfolio-website',
    number: '01',
    title: 'Portfolio Website',
    description:
      'A modern personal portfolio website designed to showcase developer skills, projects, education, and professional information.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: portfolioThumb,
    githubUrl: null,
    liveUrl: null,
    isDemoEntry: true,
  },
  {
    id: 'foresight-ai',
    number: '02',
    title: 'Foresight AI — Demand & Inventory Intelligence Platform',
    description:
      'An AI-focused inventory and demand intelligence platform concept designed to explore product analytics, stock insights, demand forecasting, and inventory management.',
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
    thumbnail: foresightThumb,
    githubUrl: null,
    liveUrl: null,
    isDemoEntry: true,
  },
  {
    id: 'ecommerce-website',
    number: '03',
    title: 'E-Commerce Website',
    description:
      'A responsive e-commerce website concept featuring product displays, shopping interface, and a clean user experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: ecommerceThumb,
    githubUrl: null,
    liveUrl: null,
    isDemoEntry: true,
  },
  {
    id: 'weather-application',
    number: '04',
    title: 'Weather Application',
    description:
      'A modern weather dashboard concept displaying weather information through a clean and responsive interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
    thumbnail: weatherThumb,
    githubUrl: null,
    liveUrl: null,
    isDemoEntry: true,
  },
];
