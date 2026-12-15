/**
 * Portfolio Projects Data — Flagship Deployments
 * Edit this file to add, remove, or modify portfolio projects.
 */
export const projectsData = [
  {
    id: 'open-brain-management-system',
    code: 'SYS-01',
    title: 'Open Brain Management System',
    badge: 'In Progress',
    status: 'ACTIVE BUILD',
    description:
      'Full-stack university records dashboard streamlining academic management with secure role-based access and automated workflows.',
    architecture:
      'Modular NestJS REST core paired with Prisma ORM & PostgreSQL schemas, serving a role-guarded React client.',
    impact: 'RBAC & Automated Academic Workflows',
    completion: 82,
    tags: ['React', 'NestJS', 'PostgreSQL', 'Prisma'],
    liveUrl: null,
    githubUrl: 'https://github.com/alex-ships/open-brain-management-system',
    featured: true,
    category: 'Full Stack',
  },
  {
    id: 'az-900-practice-coach',
    code: 'SYS-02',
    title: 'AZ-900 Practice Coach',
    status: 'PRODUCTION',
    description:
      'React quiz application for Microsoft AZ-900 certification preparation with timed practice modes and detailed explanations.',
    architecture:
      'Zero-backend static Vite/React engine with deterministic timer state, domain breakdown scoring, and instant rationale feedback.',
    impact: 'Timed Exam Simulation & Instant Review',
    completion: 100,
    tags: ['React', 'Vite', 'JavaScript', 'CSS3'],
    liveUrl: 'https://az900-practice-coach.vercel.app/',
    githubUrl: 'https://github.com/alex-ships/az900-practice-coach',
    featured: true,
    category: 'Web App',
  },
  {
    id: 'finsoko-duka',
    code: 'SYS-03',
    title: 'FinSoko Duka',
    badge: 'PWA',
    status: 'OFFLINE PWA',
    description:
      'Offline-first progressive web app for informal market traders featuring sales logging, inventory tracking, PDF day-close reports, and bilingual English/Kiswahili UI.',
    architecture:
      'Offline-first localStorage ledger with service worker asset caching, bilingual EN/SW dictionary layer, and client-side PDF export.',
    impact: '100% Offline Operation + EN/SW UI',
    completion: 95,
    tags: ['React', 'PWA', 'localStorage', 'i18n', 'Vite'],
    liveUrl: null,
    githubUrl: 'https://github.com/alex-ships/finsoko-shopkeeper',
    featured: true,
    category: 'PWA & Mobile',
  },
  {
    id: 'finsoko-loan-assistant',
    code: 'SYS-04',
    title: 'FinSoko Loan Assistant',
    status: 'PRODUCTION',
    description:
      'Interactive lending prototype simulating Scout and Loan Triage agents for informal credit tracking, risk assessment, and transparent repayment scheduling.',
    architecture:
      'Dual-agent state machine modeling Scout field intake and Triage risk scoring with dynamic amortization calculation.',
    impact: 'Simulated Scout & Triage Credit Pipeline',
    completion: 96,
    tags: ['React', 'Vite', 'JavaScript', 'FinTech'],
    liveUrl: 'https://finsoko-prototype.vercel.app',
    githubUrl: 'https://github.com/alex-ships/finsoko-prototype',
    featured: true,
    category: 'Web App',
  },
  {
    id: 'contact-form-automation',
    code: 'SYS-05',
    title: 'Contact Form Automation (n8n)',
    badge: 'Workflow',
    status: 'PIPELINE',
    description:
      'Automated lead ingestion pipeline syncing website contact submissions directly into Google Sheets with instant customized Gmail replies.',
    architecture:
      'Webhook-triggered n8n workflow nodes validating payloads, appending structured rows to Google Sheets, and dispatching templated Gmail responses.',
    impact: '< 2s Lead Sync & Auto-Response',
    completion: 100,
    tags: ['n8n', 'Automation', 'Google Sheets', 'Gmail API', 'Webhooks'],
    liveUrl: 'https://n8n-contact-form.vercel.app/',
    githubUrl: 'https://github.com/alex-ships/n8n-contact-form',
    featured: false,
    category: 'Automation',
  },
  {
    id: 'creditscore-ai',
    code: 'SYS-06',
    title: 'CreditScore AI',
    status: 'PROTOTYPE',
    description:
      'Inclusive loan assessment platform evaluating eligibility with alternative credit scoring, multilingual support, and voice assistance.',
    architecture:
      'Accessible multi-step scoring interface combining alternative behavioral inputs with Web Speech voice guidance.',
    impact: 'Alternative Credit & Voice Accessibility',
    completion: 88,
    tags: ['React', 'Vite', 'Accessibility', 'FinTech'],
    liveUrl: null,
    githubUrl: 'https://github.com/alex-ships/creditscore-ai',
    featured: false,
    category: 'Web App',
  },
  {
    id: 'quicknotes-app',
    code: 'SYS-07',
    title: 'QuickNotes App',
    status: 'SHIPPED',
    description:
      'Lightweight responsive note-taking web app with Personal/Work/Study categorization, real-time search, and localStorage persistence.',
    architecture:
      'Vanilla ES6+ DOM controller with indexed category filters and synchronous localStorage state persistence.',
    impact: 'Zero-Dependency Sub-10ms Search',
    completion: 100,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
    liveUrl: null,
    githubUrl: 'https://github.com/alex-ships/quicknotes-app',
    featured: false,
    category: 'Frontend',
  },
  {
    id: 'kitui-high-school-website',
    code: 'SYS-08',
    title: 'Kitui High School Website',
    status: 'SHIPPED',
    description:
      'Responsive educational institution portal featuring announcements, staff directory, mobile navigation, and English/Kiswahili language switch.',
    architecture:
      'Semantic multi-section static architecture with client-side EN/SW translation map and accessible mobile navigation drawer.',
    impact: 'Bilingual Institutional Portal',
    completion: 100,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web'],
    liveUrl: null,
    githubUrl: 'https://github.com/alex-ships/kitui-high-school',
    featured: false,
    category: 'Frontend',
  },
];
