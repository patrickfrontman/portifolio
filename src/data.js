export const profile = {
  name: 'Patrick',
  fullName: 'Patrick',
  role: 'Software Developer',
  email: 'patrick.dev@example.com',
  location: 'Kigali, Rwanda',
  github: 'https://github.com/patrickdev',
  linkedin: 'https://linkedin.com/in/patrickdev',
  twitter: 'https://x.com/patrickdev',
  hireUrl: 'mailto:patrick.dev@example.com',
  resumeUrl: '/resume.pdf',
  typedRoles: [
    'Full-Stack Developer',
    'Web Developer',
    'Mobile Developer',
    'DevOps Engineer',
    'Problem Solver',
    'Lifelong Learner',
  ],
}

export const stats = [
  { value: 8, suffix: '+', label: 'Projects Built' },
  { value: 4, suffix: '', label: 'Tech Stacks' },
  { value: 300, suffix: '+', label: 'Commits Pushed' },
  { value: 12, suffix: '+', label: 'Technologies' },
]

export const skillGroups = [
  { name: 'Full Stack', emoji: '⚡', skills: [
    { name: 'React', cat: 'Frontend', level: 85 },
    { name: 'Node.js', cat: 'Backend', level: 80 },
    { name: 'REST APIs', cat: 'Backend', level: 82 },
    { name: 'Databases (SQL / MongoDB)', cat: 'Data', level: 75 },
    { name: 'Git & GitHub', cat: 'Tooling', level: 88 },
  ]},
  { name: 'Web Development', emoji: '🌐', skills: [
    { name: 'JavaScript / TypeScript', cat: 'Language', level: 84 },
    { name: 'HTML & CSS', cat: 'Frontend', level: 90 },
    { name: 'Responsive Design', cat: 'Frontend', level: 86 },
    { name: 'Tailwind CSS', cat: 'Frontend', level: 80 },
    { name: 'Vite / Webpack', cat: 'Tooling', level: 78 },
  ]},
  { name: 'Mobile Development', emoji: '📱', skills: [
    { name: 'React Native', cat: 'Mobile', level: 74 },
    { name: 'Flutter (Learning)', cat: 'Mobile', level: 55 },
    { name: 'UI / UX Patterns', cat: 'Mobile', level: 72 },
  ]},
  { name: 'DevOps', emoji: '🚀', skills: [
    { name: 'Docker', cat: 'DevOps', level: 72 },
    { name: 'CI/CD (GitHub Actions)', cat: 'DevOps', level: 76 },
    { name: 'Linux & Shell', cat: 'DevOps', level: 79 },
    { name: 'Cloud (AWS / Vercel)', cat: 'DevOps', level: 68 },
    { name: 'Nginx & Deployment', cat: 'DevOps', level: 70 },
  ]},
]

export const categories = ['All', 'Full Stack', 'Web Development', 'Mobile Development', 'DevOps']

export const projects = [
  {
    id: 1,
    title: 'TaskFlow — Team Task Manager',
    cat: 'Full Stack',
    emoji: '📋',
    gradient: 'linear-gradient(135deg, rgba(34,211,238,.25), rgba(167,139,250,.25))',
    featured: true,
    desc: 'A real-time team task board with authentication, drag-and-drop kanban, and role-based permissions.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    details: [
      'Built JWT-based auth with refresh tokens and password hashing.',
      'Implemented drag-and-drop kanban board with live updates via WebSockets.',
      'Designed a REST API with validation, pagination and error handling.',
      'Deployed on Vercel with a MongoDB Atlas cluster in production.',
    ],
  },
  {
    id: 2,
    title: 'ShopSphere — E-Commerce Store',
    cat: 'Full Stack',
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, rgba(52,211,153,.22), rgba(34,211,238,.25))',
    featured: true,
    desc: 'Full e-commerce platform with cart, checkout, payments, orders and an admin dashboard.',
    tech: ['React', 'Redux Toolkit', 'Stripe', 'Node.js', 'PostgreSQL'],
    details: [
      'Integrated Stripe payment flow with webhooks for order confirmation.',
      'Built an admin dashboard with analytics and product management.',
      'Optimised image loading with lazy loading and CDN caching.',
      'Wrote integration tests covering the full checkout journey.',
    ],
  },
  {
    id: 3,
    title: 'DevConnect — Social App',
    cat: 'Mobile Development',
    emoji: '💬',
    gradient: 'linear-gradient(135deg, rgba(167,139,250,.25), rgba(236,72,153,.22))',
    desc: 'A cross-platform mobile social app for developers to share posts, comment and follow.',
    tech: ['React Native', 'Firebase', 'Expo', 'Redux'],
    details: [
      'Shipped on both iOS and Android from a single React Native codebase.',
      'Real-time chat and feed using Firebase Firestore listeners.',
      'Push notifications and offline-first data sync.',
      'Dark-mode UI following platform design guidelines.',
    ],
  },
  {
    id: 4,
    title: 'CloudDeploy — CI/CD Toolkit',
    cat: 'DevOps',
    emoji: '☁️',
    gradient: 'linear-gradient(135deg, rgba(34,211,238,.22), rgba(56,189,248,.25))',
    desc: 'A pipeline toolkit that automates build, test and deployment for small teams on AWS.',
    tech: ['Docker', 'GitHub Actions', 'AWS', 'Nginx', 'Shell'],
    details: [
      'Created Dockerfiles and multi-stage builds for Node apps.',
      'Wrote GitHub Actions workflows for CI/CD with auto-deploy.',
      'Provisioned EC2 + Nginx with a reverse proxy and SSL via Let’s Encrypt.',
      'Reduced deployment time from ~30 min to under 5 min.',
    ],
  },
  {
    id: 5,
    title: 'FitTrack — Health Dashboard',
    cat: 'Web Development',
    emoji: '🏃',
    gradient: 'linear-gradient(135deg, rgba(52,211,153,.2), rgba(34,211,238,.25))',
    desc: 'A personal health tracker with charts, goals and daily streak tracking.',
    tech: ['React', 'Chart.js', 'LocalStorage', 'CSS Modules'],
    details: [
      'Interactive charts showing progress across weeks.',
      'Streak system with localStorage persistence.',
      'Fully responsive PWA installable on mobile.',
      'Accessible UI with keyboard navigation and ARIA labels.',
    ],
  },
  {
    id: 6,
    title: 'QuizWiz — Study Platform',
    cat: 'Web Development',
    emoji: '🧠',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,.2), rgba(167,139,250,.25))',
    desc: 'A spaced-repetition quiz app with topic decks and score tracking.',
    tech: ['JavaScript', 'HTML/CSS', 'LocalStorage', 'Vite'],
    details: [
      'Spaced-repetition algorithm for smarter revision.',
      'Leaderboards and animated feedback on answers.',
      'Progress dashboards with time spent per topic.',
    ],
  },
]

export const experience = [
  {
    period: '2025 — Present',
    role: 'Junior Software Developer',
    org: 'Freelance & Open Source',
    desc: 'Building real-world web and mobile applications for clients and contributing to open-source projects. Shipping features end-to-end: UI, API, database and deployment.',
    tags: ['React', 'Node.js', 'Docker', 'MongoDB'],
  },
  {
    period: '2024 — 2025',
    role: 'Software Development Student',
    org: 'Code & Career Track',
    desc: 'Completed an intensive full-stack curriculum covering web, mobile and DevOps fundamentals. Built 10+ hands-on projects and collaborated in agile teams.',
    tags: ['JavaScript', 'React', 'APIs', 'Git'],
  },
  {
    period: '2023 — 2024',
    role: 'Foundations in Programming',
    org: 'Self-Taught Journey',
    desc: 'Started with the fundamentals: algorithms, data structures and problem solving. Fell in love with building things that people can actually use.',
    tags: ['Python', 'JavaScript', 'Algorithms', 'Problem Solving'],
  },
]

export const terminalHelp = [
  { cmd: 'help', out: 'Available commands: about, skills, projects, contact, whoami, clear' },
  { cmd: 'about', out: 'I am Patrick, a software developer passionate about building useful, real-world applications across the web, mobile and cloud.' },
  { cmd: 'skills', out: 'Full Stack: React, Node.js, Express, MongoDB  •  Web: JS/TS, HTML, CSS  •  Mobile: React Native  •  DevOps: Docker, CI/CD, Linux, AWS' },
  { cmd: 'projects', out: 'Built 8+ real projects incl. TaskFlow (kanban), ShopSphere (e-commerce), DevConnect (mobile social app) and CloudDeploy (CI/CD).' },
  { cmd: 'contact', out: 'Reach me at patrick.dev@example.com — I usually reply within 24 hours.' },
  { cmd: 'whoami', out: 'patrick@dev  —  Software Developer  —  Lifelong Learner  —  Problem Solver' },
]
