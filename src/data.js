// Facts that are the same in every language.

export const links = {
  email: 'bickovskijvlad53@gmail.com',
  github: 'https://github.com/Nishiyuuu',
  linkedin: 'https://www.linkedin.com/in/vladyslav-bychkovskyi-b8a65a303/',
  telegram: 'https://t.me/Nishiyyu',
  medSystemCode: 'https://github.com/Nishiyuuu/med_system',
  portfolioCode: 'https://github.com/Nishiyuuu/Portfolio',
  repoHealthCode: 'https://github.com/Nishiyuuu/repo-health',
  clientdeskCode: 'https://github.com/Nishiyuuu/clientdesk',
  clientdeskDemo: 'https://nishiyuuu.github.io/clientdesk/',
  repoHealthDemo: 'https://nishiyuuu.github.io/repo-health/',
  medDemo: 'https://nishiyuuu.github.io/med_system/',
};

// Files from the public/ folder need the base path in front of them.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const medScreens = [
  { id: 'dashboard', file: 'screens/med-dashboard.webp' },
  { id: 'appointments', file: 'screens/med-appointments.webp' },
  { id: 'chart', file: 'screens/med-chart.webp' },
  { id: 'login', file: 'screens/med-login.webp' },
];

export const clientdeskScreens = [
  { id: 'board', file: 'screens/cd-board.webp' },
  { id: 'deal', file: 'screens/cd-deal.webp' },
  { id: 'today', file: 'screens/cd-today.webp' },
  { id: 'dark', file: 'screens/cd-board-dark.webp' },
];

export const clientdeskStack = [
  'TypeScript',
  'Fastify',
  'PostgreSQL',
  'React',
  'TanStack Query',
  'zod',
  'Vitest',
  'Playwright',
  'Docker',
  'GitHub Actions',
];

export const repoHealthScreens = [
  { id: 'home', file: 'screens/rh-home.webp' },
  { id: 'result', file: 'screens/rh-result.webp' },
  { id: 'repository', file: 'screens/rh-repository.webp' },
  { id: 'dark', file: 'screens/rh-result-dark.webp' },
];

export const repoHealthStack = [
  'TypeScript',
  'Node.js',
  'Fastify',
  'PostgreSQL',
  'React',
  'Vite',
  'Docker',
  'Vitest',
  'Playwright',
  'GitHub Actions',
];

export const medStack = ['React', 'React Router', 'Bootstrap', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'];

// Projects that use a skill, by the id used in the project cards. An empty list means
// the skill comes from university courses or prototypes, not from these projects.
const all = ['clientdesk', 'repoHealth', 'med', 'portfolio'];

export const skillGroups = [
  {
    id: 'frontend',
    skills: [
      { name: 'HTML', icon: 'logos/html5.svg', projects: all },
      { name: 'CSS', icon: 'logos/css3.svg', projects: all },
      { name: 'JavaScript', icon: 'logos/javascript.svg', projects: ['med', 'portfolio'] },
      { name: 'React', icon: 'logos/react.svg', projects: all },
      { name: 'Bootstrap', icon: 'logos/bootstrap.svg', projects: ['med'] },
      { name: 'Vite', projects: all },
    ],
  },
  {
    id: 'backend',
    skills: [
      { name: 'Node.js', projects: ['med', 'repoHealth'] },
      { name: 'Express', projects: ['med'] },
      { name: 'REST API', projects: ['med', 'repoHealth', 'clientdesk'] },
      { name: 'MongoDB', icon: 'logos/mongodb.svg', projects: ['med'] },
      { name: 'SQL', projects: ['repoHealth', 'clientdesk'] },
    ],
  },
  {
    id: 'tools',
    skills: [
      { name: 'Git', icon: 'logos/git.svg', projects: all },
      { name: 'GitHub', icon: 'logos/github.svg', projects: all },
      { name: 'Figma', icon: 'logos/figma.svg', projects: [] },
      { name: 'Java', projects: [] },
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.skills);

export const certificates = [
  { name: 'Cisco JavaScript Essentials 1', year: 2025, file: 'certs/js_essentials_1.pdf' },
  { name: 'Cisco JavaScript Essentials 2', year: 2025, file: 'certs/js_essentials_2.pdf' },
];

// Education entries. The texts are in the translations under about.<id>.
// `projects` are the ids of project cards that belong to the entry.
export const education = [
  { id: 'master', from: 2026, to: null, projects: [] },
  { id: 'bachelor', from: 2023, to: 2026, projects: ['med'] },
  { id: 'goit', from: 2024, to: null, projects: [] },
];

export const learning = ['TypeScript', 'PostgreSQL', 'Playwright', 'GitHub Actions'];
