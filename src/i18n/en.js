export default {
  nav: { projects: 'Projects', skills: 'Skills', about: 'About', contact: 'Contact', menu: 'Page sections' },
  controls: { language: 'Language', darkTheme: 'Dark theme', lightTheme: 'Light theme' },
  hero: {
    intro:
      'I study Computer Science at KUL in Lublin. For my bachelor thesis I built a web system for a medical center with React, Express and MongoDB. I am looking for my first job or internship in IT.',
    cv: 'Download CV (in Polish)',
    contact: 'Contact me',
  },
  projects: {
    title: 'Projects',
    code: 'Code on GitHub',
    med: {
      title: 'Medical Center System',
      summary:
        'The practical part of my bachelor thesis: patients, doctors, appointments and simplified medical records in one web app. The interface is in Polish.',
      features: [
        'Four roles: patient, doctor, receptionist, administrator',
        'Appointment booking with a check for overlapping times',
        'Sign-in with JWT in an HTTP-only cookie and CSRF protection',
        'Access to data is checked on the server for every role',
        'REST API with integration tests',
      ],
      screensNote: 'The screenshots use made-up demo data.',
      chooseScreen: 'Choose a screenshot',
      screens: {
        dashboard: 'Dashboard',
        appointments: 'Appointment calendar',
        chart: 'Patient chart',
        login: 'Sign-in',
      },
    },
    portfolio: {
      title: 'This portfolio',
      summary:
        'A one-page site built with React and Vite: light and dark theme, three languages, tests and automatic deployment to GitHub Pages.',
    },
  },
  skills: { title: 'Skills', other: 'Also used' },
  about: {
    title: 'About me',
    text: 'I finished my bachelor degree in Computer Science in 2026 and continue with a master degree. Alongside university I take the Full-Stack course at GoIT. I want to join a team where I can learn from more experienced developers.',
    languagesTitle: 'Spoken languages',
    languages: 'Ukrainian and Russian (native), Polish (B2)',
    educationTitle: 'Education',
    now: 'now',
    master: { name: 'KUL, Computer Science, master degree', text: 'Current studies in Lublin.' },
    bachelor: { name: 'KUL, Computer Science, bachelor degree (licencjat)', text: 'Algorithms, system architecture, mathematics and a practical thesis project.' },
    goit: { name: 'GoIT, Full-Stack Developer course', text: 'JavaScript, React, Node.js and team projects.' },
    certificatesTitle: 'Certificates',
  },
  contact: {
    title: 'Contact',
    text: 'The fastest way to reach me is email.',
    copy: 'Copy address',
    copied: 'Address copied',
    copyFailed: 'Could not copy. Please select the address.',
  },
  footer: 'Source code of this site',
};
