import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Yago Ramires — Frontend Developer',
    description:
      'Frontend developer since 2021, specialised in React, Next.js and TypeScript. Production platforms for universities, public school networks and healthcare.',
  },
  nav: {
    skipToContent: 'Skip to content',
    otherLocale: 'pt',
    otherLocaleLabel: 'PT',
    otherLocaleAria: 'View this page in Portuguese',
    brandAria: 'Back to top',
  },
  hero: {
    eyebrow: 'Frontend Developer · Rio de Janeiro · Remote',
    nameTop: 'Yago',
    nameBottom: 'Ramires',
    lead: 'Turning product into interface since 2021. Today, at Radhark Tech, I build and maintain production platforms for PUCPR and for public school networks in React, Next.js and TypeScript.',
  },
  perfil: {
    label: 'Profile',
    heading: 'I work on software people already use',
    body: 'My day splits between shipping new features, maintaining what is already live and leaving the code better than I found it. Production software forgives no shortcuts, and that is exactly where I like to be.',
    pillars: [
      {
        title: 'Production product',
        text: 'New features in React 19, Next.js and Vite with SSR: TanStack Router and Query for data, React Hook Form and Zod for forms.',
      },
      {
        title: 'Maintenance and refactoring',
        text: 'Bug fixing and refactoring in existing codebases without stalling the team — that is how I helped raise delivery capacity by around 30%.',
      },
      {
        title: 'Automated testing',
        text: 'Vitest and Testing Library for units, Playwright for end-to-end flows, covering the path users actually take.',
      },
    ],
    stats: [
      { value: '{years}', unit: 'years', label: 'building for the web, since 2021' },
      { value: '930+', unit: 'PRs', label: 'merged across web, mobile and design system' },
      { value: '4', unit: 'platforms', label: 'in production, with real users' },
      { value: '+30%', label: 'team delivery capacity' },
    ],
  },
  experiencia: {
    label: 'Experience',
    heading: 'Where I have been',
    items: [
      {
        role: 'Frontend Software Engineer',
        company: 'Radhark Tech',
        period: 'Feb 2024 — present',
        mode: 'Remote',
        stack: 'React · Next.js · TypeScript · Vite · TanStack · React Native · Storybook',
        bullets: [
          'Carreira Médica (PUCPR): 750+ merged PRs in React 19 + Vite with SSR — LMS and course player, learning tracks, checkout, offers and paywall, events and certificates.',
          'Azure AD B2C authentication, role-based routing and niche multi-tenancy; Lino design system components in React Aria and Storybook; React Native (Expo) mobile app.',
          'Reading-fluency assessment (Fluência Paraná, Flui/FTD and Seduc-PI): 125+ PRs in Next.js covering test creation and delivery, results, role permissions, i18n and per-client theming.',
          'Helped raise the team delivery capacity by around 30%, with Vitest and Testing Library tests and code review.',
        ],
      },
      {
        role: 'Frontend Developer',
        company: 'Freelance',
        period: 'Jan 2022 — Feb 2024',
        mode: 'Remote',
        stack: 'React · Redux · React Hook Form · Tailwind CSS · Firebase',
        bullets: [
          'E-learning platform with a newsletter: VIP content, free and premium courses, downloads, ratings and polls, plus an admin panel with per-class statistics.',
          'Websites and interfaces for clients, focused on SEO and REST API integration.',
        ],
      },
      {
        role: 'Developer · Process automation',
        company: 'D2B Representações',
        period: 'Feb 2021 — present',
        mode: 'Remote, alongside main role',
        stack: 'React · TypeScript · Node.js · Fastify · Electron · Playwright',
        bullets: [
          'Built and maintain Faturamento D2B, a web and desktop (Electron) app that automates invoicing for 5 manufacturers: imports NF-e XML files, checks the order sheet and bills each invoice in the sales system.',
          'Replaced an invoice-by-invoice process and cut hours of manual work per month. React and shadcn/ui interface, Fastify API, 500+ commits.',
        ],
      },
    ],
  },
  servicos: {
    label: 'What I do',
    intro: 'From the first component to the last test.',
    skip: 'Skip to the next section',
  },
  processo: {
    heading: 'From first brief\nto long after launch',
    items: [
      { title: 'Understand', text: 'What people need, and what done looks like.' },
      { title: 'Design', text: 'Figma screens and components before any code.' },
      { title: 'Architect', text: 'Data, state and APIs mapped out first.' },
      { title: 'Build', text: 'React, Next.js and TypeScript, in small reviewed PRs.' },
      { title: 'Test', text: 'Vitest, Testing Library and Playwright on the paths people use.' },
      { title: 'Maintain', text: 'When something breaks, I fix it. Then keep improving.' },
    ],
  },
  trabalhos: {
    label: 'Selected work',
    heading: 'Work I have had a hand in',
    visit: 'Visit',
    visitAria: 'Open {project}',
    items: {
      carreira: {
        meta: 'PUCPR · Built at Radhark Tech',
        description: 'PUCPR continuing education for doctors: courses, learning tracks, events, certificates and subscriptions, on web and mobile.',
      },
      tasafe: {
        meta: 'Healthtech · Built at Radhark Tech',
        description: 'Online health-plan quotes: tell it who the plan is for and get the price in minutes.',
      },
      aira: {
        meta: 'Fluência Paraná · Built at Radhark Tech',
        description: 'AI reading-fluency assessment on Google Cloud open-source foundations: students read aloud and the platform points out reading gaps.',
      },
      flui: {
        meta: 'FTD Educação · Built at Radhark Tech',
        description: 'AI reading-fluency diagnostics for FTD: the examiner records each student reading and gets reports and recovery guides.',
      },
      'rad-poker': {
        meta: 'Web · My own',
        description: 'Scrum poker for remote team estimation: room, voting and synchronised reveal.',
      },
      yield: {
        meta: 'macOS and Windows · My own',
        description: 'Local-first personal finance: spending, subscriptions, portfolio and stock tax, with read-only Open Finance.',
      },
      pump: {
        meta: 'PWA · My own',
        description: 'Workout and diet on the phone. No account, and the data never leaves the device.',
      },
    },
  },
  lema: {
    label: 'My motto',
    line1: 'Production',
    line2: 'forgives',
    accent: 'nothing.',
    hint: 'Hover to read the honest version',
    honest: 'Tests forgive a lot.',
  },
  fora: {
    label: 'Off the clock',
    aside: 'Music and games',
    heading: 'After hours',
    musicLabel: 'On repeat',
    openSpotify: 'Open on Spotify',
    gamesLabel: 'Playing',
    now: 'Now',
    next: 'Next',
    // fill these in to show the section
    spotifyEmbed: null,
    games: [],
  },
  stack: {
    label: 'Stack',
    heading: 'What I work with',
    groups: [
      { title: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Vite', 'React Native (Expo)'] },
      { title: 'Interface', items: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'React Aria', 'Storybook', 'styled-components', 'Material UI'] },
      {
        title: 'State and data',
        items: ['TanStack Query', 'TanStack Router', 'React Hook Form', 'Zod', 'Redux', 'Zustand', 'REST APIs', 'Firebase', 'Supabase'],
      },
      { title: 'Testing', items: ['Vitest', 'Testing Library', 'Playwright', 'Jest'] },
      { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'CI/CD', 'Figma', 'Sentry', 'Claude Code'] },
    ],
  },
  contato: {
    label: 'Contact',
    heading: 'Let us talk',
    lead: 'I am looking for a remote mid-level or senior frontend role. Email and LinkedIn get the fastest reply.',
    resume: 'Download résumé (PDF)',
    links: [
      { label: 'Email', value: 'yago.ramiresx@gmail.com', href: 'mailto:yago.ramiresx@gmail.com' },
      { label: 'LinkedIn', value: '/in/yagoramires', href: 'https://www.linkedin.com/in/yagoramires/' },
      { label: 'GitHub', value: '@yagoramires', href: 'https://github.com/yagoramires' },
      { label: 'WhatsApp', value: '+55 21 96971-1937', href: 'https://wa.me/5521969711937' },
    ],
  },
  ui: {
    available: 'Open to remote roles',
    menu: 'Menu',
    menuOpen: 'Open menu',
    menuClose: 'Close',
    menuLabel: 'Site menu',
    marquee: 'Frontend Developer',
    dockLabel: 'Language and résumé',
    dockCv: 'CV',
    ctaPrimary: "Let's talk",
    ctaSecondary: 'See the work',
    asides: {
      perfil: 'Rio de Janeiro, working remotely',
      servicos: 'Day to day',
      trabalhos: 'Team and personal',
      experiencia: 'Since 2021',
      contato: 'Rio de Janeiro, BRT (UTC−3)',
    },
    yearN: 'Year {n}',
    yearsIn: '{n} years in',
    now: 'Now',
    history: 'History',
    version: 'Version',
    localTime: 'Local time',
    elsewhere: 'Elsewhere',
  },
  footer: 'Yago Ramires · 2026 · built with Next.js, TypeScript and Tailwind CSS',
};
