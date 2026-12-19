export type TreeLine = {
  prefix: string;
  name: string;
  note?: string;
  kind: 'root' | 'dir' | 'file';
};

export type CaseSection = {
  heading: string;
  body?: string;
  bullets?: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  filters: Array<'web' | 'mobile' | 'design'>;
  summary: string;
  tech: string[];
  status?: string;
  links: { label: string; url: string }[];
  gallery?: { layout: 'phone' | 'wide'; images: { src: string; alt: string }[] };
  tree: TreeLine[];
  sections: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: 'employee-saas',
    title: 'Employee Management SaaS',
    category: 'Full-Stack · SaaS',
    filters: ['web', 'mobile'],
    summary:
      'A multi-tenant HR platform companies can subscribe to: leave approval workflows, GPS attendance, sick-leave proofs, PayHere subscription billing and a mobile app for employees.',
    tech: ['TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Expo', 'Docker', 'Vitest', 'Playwright'],
    status: 'In progress',
    links: [{ label: 'Demo & architecture', url: 'https://github.com/RashmiRathnayaka/employee-saas-showcase' }],
    tree: [
      { prefix: '', name: 'employee-saas/', kind: 'root' },
      { prefix: '├─ ', name: 'apps/api', note: 'Express + Prisma', kind: 'dir' },
      { prefix: '├─ ', name: 'apps/web', note: 'React + Vite', kind: 'dir' },
      { prefix: '├─ ', name: 'apps/mobile', note: 'Expo', kind: 'dir' },
      { prefix: '├─ ', name: 'packages/shared', note: 'Zod schemas', kind: 'dir' },
      { prefix: '└─ ', name: 'docker-compose.yml', kind: 'file' },
    ],
    sections: [
      {
        heading: 'Overview',
        body:
          'A complete HR product that a company can buy on a sales website, try for free and pay for monthly or yearly. Company Admins, HR and Managers work in a web portal; employees use a mobile app. One subscription covers both.',
      },
      {
        heading: 'Key features',
        bullets: [
          'Multi-tenant workspaces: every request only ever sees its own company’s data',
          'Subscription billing through PayHere with free trials and automatic renewals, plus a Super Admin dashboard',
          'Leave types, balances, half-days and holiday-aware working days',
          'Configurable approval routing: manager-only or manager → HR',
          'Sick-leave proof uploads that HR reviews (managers cannot see them)',
          'GPS-based attendance check-in from the mobile app',
          'In-app, push and email notifications driven by a background worker',
        ],
      },
      {
        heading: 'Engineering highlights',
        bullets: [
          'No double-spent leave: pending days are reserved on submission, and database transactions with row locks stop two approvals from using the same balance. CHECK constraints act as a backstop.',
          'The API is the security boundary. Role-based views in the web UI are cosmetic, every permission is enforced on the server.',
          'Auth: httpOnly cookies on web, tokens for mobile, 15-minute access tokens, refresh tokens stored only as hashes, and one generic response for every failed login.',
          'Uploads are validated by their real file content, not their extension.',
          'A background worker closes work days, sends reminders, tracks trial expiry and renewals, and clears old GPS data.',
          'Tests run against a separate database that is wiped before every single test.',
        ],
      },
      {
        heading: 'Architecture',
        body:
          'A pnpm monorepo: apps/api (Node.js, Express, Prisma, PostgreSQL), apps/web (React, Vite, React Router, TanStack Query, Tailwind) and apps/mobile (Expo), all sharing Zod schemas, types and enums from packages/shared. Docker Compose runs Postgres and Mailpit for local development.',
      },
    ],
  },
  {
    slug: 'pala-mithura',
    title: 'Pala Mithura (පැළ මිතුරා)',
    category: 'Mobile · AI',
    filters: ['mobile'],
    summary:
      'A Sinhala-first plant-care app for Sri Lankan growers, with crop guides, a garden tracker and AI-assisted plant problem analysis that an Agricultural Instructor reviews before it becomes advice.',
    tech: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Claude API'],
    links: [{ label: 'GitHub', url: 'https://github.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide' }],
    gallery: {
      layout: 'phone',
      images: [
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./HomePage.jpeg', alt: 'Home screen with crop guides' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./PlantPage.jpeg', alt: 'Plant growing guide' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./ProblemPage.jpeg', alt: 'Reporting a plant problem with symptoms and a photo' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./AI_Answer.jpeg', alt: 'AI-assisted preliminary advice' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./InstructorReview.jpeg', alt: 'Agricultural Instructor reviewing an AI suggestion' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./MyGarden.jpeg', alt: 'My Garden tracker' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./DarkSinhala.jpeg', alt: 'Sinhala interface in dark mode' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Pala-Mithura-Smart-Plant-Growing-Guide/main/Screenshots./AdminDashboard.jpeg', alt: 'Admin dashboard' },
      ],
    },
    tree: [
      { prefix: '', name: 'pala-mithura/', kind: 'root' },
      { prefix: '├─ ', name: 'mobile/', note: 'Expo app', kind: 'dir' },
      { prefix: '│  └─ ', name: 'src/', kind: 'dir' },
      { prefix: '├─ ', name: 'backend/', note: 'Express + MongoDB', kind: 'dir' },
      { prefix: '│  ├─ ', name: 'src/', kind: 'dir' },
      { prefix: '│  └─ ', name: 'tests/', note: '62 tests', kind: 'dir' },
    ],
    sections: [
      {
        heading: 'The problem',
        body:
          'Many home gardeners and small farmers in Sri Lanka notice yellow leaves or brown spots on their plants but don’t know what’s wrong or who to ask.',
      },
      {
        heading: 'What the app does',
        bullets: [
          'Crop growing guides based on Department of Agriculture Sri Lanka data',
          'My Garden tracker with a growth timeline and watering and fertilizer reminders',
          'Plant problem reporting: add a photo, choose symptoms and send it for analysis',
          'AI-powered preliminary advice with next steps and safety precautions',
          'Expert review: an Agricultural Instructor approves every AI suggestion before it becomes trusted advice',
          'Sinhala and English, with light and dark mode, plus an admin dashboard',
        ],
      },
      {
        heading: 'Responsible AI design',
        bullets: [
          'No definite diagnoses and no pesticide doses from the AI',
          'Instructors can accept, modify (with a reason) or reject (with a reason) each AI draft; each item can only be decided once',
          'Every step is written to an append-only audit log',
          'Role-based access for farmers, instructors and admins',
          '62 automated backend tests',
        ],
      },
      {
        heading: 'Key lesson',
        body:
          'When AI gives advice that affects people’s crops and income, the design around the model (validation, guardrails and human review) matters as much as the model itself.',
      },
    ],
  },
  {
    slug: 'public-service-mvp',
    title: 'Public Service Management System (MVP)',
    category: 'Internship · SLT',
    filters: ['web'],
    summary:
      'Internship work at Sri Lanka Telecom: requirements analysis, process flows and Figma prototypes, then the Trade License and Appointment Management modules in React and TypeScript, built with an MVP approach.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Figma', 'Jira', 'GitHub'],
    links: [],
    tree: [
      { prefix: '', name: 'public-service-mvp/', kind: 'root' },
      { prefix: '├─ ', name: '01-requirements/', kind: 'dir' },
      { prefix: '├─ ', name: '02-process-flows/', kind: 'dir' },
      { prefix: '├─ ', name: '03-figma-prototypes/', kind: 'dir' },
      { prefix: '└─ ', name: '04-react-frontend/', kind: 'dir' },
    ],
    sections: [
      {
        heading: 'Overview',
        body:
          'As a Software Engineer Intern at Sri Lanka Telecom (Jun – Dec 2026), I built Public Service Management modules for a staff portal using an MVP (Minimum Viable Product) approach, owning two modules end to end, from business requirements to working React and TypeScript code.',
      },
      {
        heading: 'My contribution',
        bullets: [
          'Trade License module: the full licence lifecycle, from application intake, officer assignment and field inspections to multi-stage approvals, payments and a printable licence certificate',
          'Business rules written as pure, tested TypeScript functions: fee and stamp-duty calculation, payment status, configurable approval chains and licence validity tracking',
          'Role-based actions for 11 officer roles, with every decision recorded in an audit trail',
          'Appointment Management module: search, filter and page through citizen appointments, update status, reschedule, notify citizens and export to CSV',
          'Bills & Expenses page for the Finance module',
          'Business process analysis, process flow diagrams and Figma prototypes before building; work tracked in Jira and delivered through GitHub pull requests',
        ],
      },
      {
        heading: 'What I learned',
        body:
          'The full software development lifecycle, from initial planning to implementation, while strengthening both technical and collaborative skills.',
      },
    ],
  },
  {
    slug: 'all-in-one-app',
    title: 'All-in-one Personal Assistance App',
    category: 'Full-Stack · Group project',
    filters: ['web'],
    summary:
      'A MERN platform connecting users with household service providers. I built the booking module for users and admins and a hybrid FAQ + Google Gemini chatbot.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Gemini API'],
    links: [{ label: 'GitHub', url: 'https://github.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App' }],
    gallery: {
      layout: 'wide',
      images: [
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/booking-1-providers.png', alt: 'Choosing a service provider' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/booking-2-form.png', alt: 'Booking form' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/booking-3-my-bookings.png', alt: 'My bookings' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/chatbot.png', alt: 'FAQ + Gemini chatbot' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/admin-overview.png', alt: 'Admin booking overview' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/All-in-one-Personal-Assistance-App/main/screenshots/home.png', alt: 'Home page' },
      ],
    },
    tree: [
      { prefix: '', name: 'all-in-one-app/', kind: 'root' },
      { prefix: '├─ ', name: 'Frontend/', note: 'React', kind: 'dir' },
      { prefix: '├─ ', name: 'Backend/', kind: 'dir' },
      { prefix: '│  ├─ ', name: 'controllers/', kind: 'dir' },
      { prefix: '│  ├─ ', name: 'routes/', note: 'bookings', kind: 'dir' },
      { prefix: '│  └─ ', name: 'services/', note: 'Gemini chatbot', kind: 'dir' },
    ],
    sections: [
      {
        heading: 'Overview',
        body:
          'A group project: a full-stack MERN platform that helps users find and request household help (child care, elder care, pet care and kitchen helpers) in one place.',
      },
      {
        heading: 'My role: booking module',
        bullets: [
          'End-to-end booking flow that turns a service search into a confirmed request',
          'Users can book a provider, track each booking’s status, and cancel or reschedule',
          'An admin view to monitor and manage every booking on the platform',
        ],
      },
      {
        heading: 'My role: support chatbot',
        bullets: [
          'Hybrid design: common questions are answered instantly by FAQ rules',
          'Everything else goes to Google Gemini with a custom system prompt that keeps answers on topic',
          'Safety filters and a response length limit keep replies short and appropriate',
        ],
      },
    ],
  },
  {
    slug: 'finance-tracker',
    title: 'Finance Tracker App',
    category: 'Mobile · Android',
    filters: ['mobile'],
    summary: 'An Android app for tracking income and expenses with custom categories and monthly budget monitoring.',
    tech: ['Kotlin', 'Android Studio', 'Mobile UI/UX'],
    links: [
      { label: 'GitHub', url: 'https://github.com/RashmiRathnayaka/Finance_Tracker' },
      {
        label: 'LinkedIn post',
        url: 'https://www.linkedin.com/posts/rashmi-rathnayaka_androiddev-kotlin-androidstudio-activity-7365085117268021248-6dPM',
      },
    ],
    gallery: {
      layout: 'phone',
      images: [
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Finance_Tracker/master/screenshots/TracklyLogin.png', alt: 'Login screen' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Finance_Tracker/master/screenshots/TracklyHome.png', alt: 'Home dashboard with budget summary' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Finance_Tracker/master/screenshots/TracklyTransactions.png', alt: 'Transactions list' },
      ],
    },
    tree: [
      { prefix: '', name: 'finance-tracker/', kind: 'root' },
      { prefix: '├─ ', name: 'app/src/main', note: 'Kotlin', kind: 'dir' },
      { prefix: '├─ ', name: 'gradle/', kind: 'dir' },
      { prefix: '├─ ', name: 'screenshots/', kind: 'dir' },
      { prefix: '└─ ', name: 'build.gradle.kts', kind: 'file' },
    ],
    sections: [
      {
        heading: 'Overview',
        body: 'A personal finance Android application for managing income, expenses and transactions while keeping an eye on spending habits.',
      },
      {
        heading: 'Features',
        bullets: ['Real-time income and expense tracking', 'Custom categories', 'Monthly budget monitoring'],
      },
    ],
  },
  {
    slug: 'portfolio-design',
    title: 'UI Design Practice',
    category: 'UI/UX · Figma · Practice',
    filters: ['design'],
    summary: 'A Figma practice project: a portfolio website layout with Home, About, Projects, Services and Contact frames, used to practise layout, typography and prototyping.',
    tech: ['Figma', 'Prototyping', 'Wireframing'],
    links: [
      {
        label: 'Figma',
        url: 'https://www.figma.com/design/rTf46yEfl8YkcKOSjaUxEZ/Portfolio-Design?node-id=0-1&p=f&t=LHIAtESXPua55VYc-0',
      },
      { label: 'GitHub', url: 'https://github.com/RashmiRathnayaka/Portfolio-Design-Figma' },
    ],
    gallery: {
      layout: 'wide',
      images: [
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Portfolio-Design-Figma/main/home.png', alt: 'Home frame' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Portfolio-Design-Figma/main/about.png', alt: 'About frame' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Portfolio-Design-Figma/main/projects.png', alt: 'Projects frame' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Portfolio-Design-Figma/main/services.png', alt: 'Services frame' },
        { src: 'https://raw.githubusercontent.com/RashmiRathnayaka/Portfolio-Design-Figma/main/contact.png', alt: 'Contact frame' },
      ],
    },
    tree: [
      { prefix: '', name: 'portfolio-design.fig', kind: 'root' },
      { prefix: '├─ ', name: 'Home', note: 'frame', kind: 'file' },
      { prefix: '├─ ', name: 'About', note: 'frame', kind: 'file' },
      { prefix: '├─ ', name: 'Projects', note: 'frame', kind: 'file' },
      { prefix: '├─ ', name: 'Services', note: 'frame', kind: 'file' },
      { prefix: '└─ ', name: 'Contact', note: 'frame', kind: 'file' },
    ],
    sections: [
      {
        heading: 'Overview',
        body:
          'A modern personal portfolio website UI designed in Figma, with a clean hero section, smooth navigation and a professional layout across Home, About, Services, Portfolio and Contact.',
      },
    ],
  },
];
