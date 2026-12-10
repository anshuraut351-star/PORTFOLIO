/**
 * Editable Technical Skills Data
 * ------------------------------
 * NOTE: The numeric `demoProgress` values below are editable PLACEHOLDERS
 * for visual demonstration until Anshu confirms actual proficiency levels.
 * `status: 'learning'` explicitly marks technologies currently being learned.
 */

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export const skillsData = [
  // FRONTEND
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    demoProgress: 85,
    status: 'placeholder',
    iconKey: 'html',
    shortLabel: 'HTML',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    demoProgress: 80,
    status: 'placeholder',
    iconKey: 'css',
    shortLabel: 'CSS',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    demoProgress: 75,
    status: 'placeholder',
    iconKey: 'js',
    shortLabel: 'JS',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    category: 'Frontend',
    demoProgress: 82,
    status: 'placeholder',
    iconKey: 'responsive',
    shortLabel: 'RWD',
  },

  // BACKEND
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    demoProgress: 72,
    status: 'placeholder',
    iconKey: 'python',
    shortLabel: 'PY',
  },
  {
    id: 'c-lang',
    name: 'C',
    category: 'Backend',
    demoProgress: 70,
    status: 'placeholder',
    iconKey: 'c',
    shortLabel: 'C',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    demoProgress: 35,
    status: 'learning',
    iconKey: 'node',
    shortLabel: 'NODE',
  },

  // DATABASE
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    demoProgress: 68,
    status: 'placeholder',
    iconKey: 'mysql',
    shortLabel: 'SQL',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    demoProgress: 30,
    status: 'learning',
    iconKey: 'mongodb',
    shortLabel: 'MDB',
  },

  // TOOLS
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    demoProgress: 74,
    status: 'placeholder',
    iconKey: 'git',
    shortLabel: 'GIT',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    demoProgress: 76,
    status: 'placeholder',
    iconKey: 'github',
    shortLabel: 'GH',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    demoProgress: 85,
    status: 'placeholder',
    iconKey: 'vscode',
    shortLabel: 'VS',
  },
];
