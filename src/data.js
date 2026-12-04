// Facts that are the same in every language.

export const links = {
  email: 'bickovskijvlad53@gmail.com',
  github: 'https://github.com/Nishiyuuu',
  linkedin: 'https://www.linkedin.com/in/vladyslav-bychkovskyi-b8a65a303/',
  telegram: 'https://t.me/Nishiyyu',
  medSystemCode: 'https://github.com/Nishiyuuu/med_system',
  portfolioCode: 'https://github.com/Nishiyuuu/Portfolio',
  repoHealthCode: 'https://github.com/Nishiyuuu/repo-health',
};

// Files from the public/ folder need the base path in front of them.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const medScreens = [
  { id: 'dashboard', file: 'screens/med-dashboard.webp' },
  { id: 'appointments', file: 'screens/med-appointments.webp' },
  { id: 'chart', file: 'screens/med-chart.webp' },
  { id: 'login', file: 'screens/med-login.webp' },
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

export const skills = [
  { name: 'HTML', icon: 'logos/html5.svg' },
  { name: 'CSS', icon: 'logos/css3.svg' },
  { name: 'JavaScript', icon: 'logos/javascript.svg' },
  { name: 'React', icon: 'logos/react.svg' },
  { name: 'MongoDB', icon: 'logos/mongodb.svg' },
  { name: 'Bootstrap', icon: 'logos/bootstrap.svg' },
  { name: 'Git', icon: 'logos/git.svg' },
  { name: 'GitHub', icon: 'logos/github.svg' },
  { name: 'Figma', icon: 'logos/figma.svg' },
];

export const otherSkills = ['Node.js', 'Express', 'REST API', 'SQL', 'Vite', 'Java'];

export const certificates = [
  { name: 'Cisco JavaScript Essentials 1', year: 2025, file: 'certs/js_essentials_1.pdf' },
  { name: 'Cisco JavaScript Essentials 2', year: 2025, file: 'certs/js_essentials_2.pdf' },
];
