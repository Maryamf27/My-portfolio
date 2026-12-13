import type {
  About,
  Certificate,
  ContactCopy,
  ExperienceEntry,
  HeroSymbol,
  NavSection,
  Profile,
  Project,
  SkillCluster,
  Socials,
  Stat,
} from '../types'

/**
 * Single source of truth for every piece of copy on the site.
 * Editing the portfolio = editing this file; components stay untouched.
 */

export const profile: Profile = {
  name: 'Maryam Fatima',
  role: 'Full Stack Developer',
  location: 'Sadiq Abad, Pakistan',
  email: 'maryam27cs@gmail.com',
  availability: 'Open to Opportunities',
  resumeUrl: '/Maryam-Resume.pdf',
  photo: '/maryam.png',
}

export const socials: Socials = {
  github: 'https://github.com/Maryamf27/',
  linkedin: 'https://www.linkedin.com/in/maryam-fatima-8a1bab2b0/',
  twitter: '#',
  email: `mailto:${profile.email}`,
}

export const navSections: NavSection[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const typewriterRoles: string[] = [
  'Full Stack Developer',
  'PERN Stack Developer',
  'MERN Stack Developer',
  'React & Node.js Engineer',
  'Building Scalable Web Apps',
  'MongoDB · Express · React · Node',
]

/** Floating code glyphs behind the hero — position/size/timing per glyph. */
export const heroSymbols: HeroSymbol[] = [
  { text: '</>', style: { top: '10%', left: '5%', fontSize: '2.1rem' }, duration: 8, delay: 0 },
  { text: '{ }', style: { top: '6%', left: '44%', fontSize: '1.3rem' }, duration: 6, delay: 0.5 },
  { text: '=>', style: { top: '14%', right: '7%', fontSize: '1.9rem' }, duration: 9, delay: 1 },
  { text: '[ ]', style: { top: '40%', left: '2%', fontSize: '1.5rem' }, duration: 7, delay: 1.5 },
  { text: '#', style: { top: '58%', left: '15%', fontSize: '1.1rem' }, duration: 6.5, delay: 0.8 },
  { text: '01', style: { bottom: '16%', left: '9%', fontSize: '1.7rem' }, duration: 8.5, delay: 0.3 },
  { text: ';', style: { bottom: '10%', left: '43%', fontSize: '1.2rem' }, duration: 7.5, delay: 1.2 },
  { text: '<div>', style: { top: '24%', right: '26%', fontSize: '1.2rem' }, duration: 6, delay: 0.9 },
  { text: 'npm i', style: { bottom: '22%', right: '9%', fontSize: '2rem' }, duration: 9, delay: 0.4 },
  { text: '( )', style: { top: '52%', right: '3%', fontSize: '1.6rem' }, duration: 8, delay: 0.2 },
  {
    text: 'SELECT *',
    style: { top: '3%', left: '28%', fontSize: '1.05rem' },
    duration: 6.8,
    delay: 1.1,
  },
]

export const stats: Stat[] = [
  { value: '4', label: 'INTERNSHIPS' },
  { value: '10+', label: 'PROJECTS SHIPPED' },
  { value: '15+', label: 'TECHNOLOGIES' },
]

/** `**double asterisks**` mark emphasised spans — see components/ui/RichText. */
export const about: About = {
  greeting: "Hi, I'm Maryam 👋",
  intro:
    "I'm a **Full Stack Developer** based in Sadiq Abad , Pakistan, focused on building full-stack web applications using **MERN** and **PERN** stacks that are fast, accessible, and genuinely enjoyable to use. From architecting REST APIs to shipping pixel-perfect, responsive interfaces, I care about writing clean, type-safe code at every layer of the stack. Outside of internships and freelance projects, I'm constantly experimenting with new tools in the JavaScript ecosystem to sharpen my craft.",
  education: {
    degree: 'BS Computer Science',
    school: 'IUB, Bwp',
    period: '2023 — 2027',
  },
}

export const experience: ExperienceEntry[] = [
  {
    date: 'SEP 2026 — DEC 2026',
    role: 'Full Stack Developer Intern',
    company: 'MercurySols Company, RYK',
    points: [
      'Built and shipped four web applications end to end, including QuickSeats, Screenshot Studio and Entry Test Arena ',
      'Worked across the full stack: Express and MongoDB APIs with Stripe payments and Socket.IO, Supabase and PostgreSQL with Row Level Security, and Next.js/TypeScript frontends deployed on Vercel.',
      'Built Resonance, a resume builder with live preview, switchable templates, PDF export and a guest-first flow where an account is optional.'
    ],
  },
  {
    date: 'DEC 2025 — MARCH 2026',
    role: 'MERN Stack Developer Intern',
    company: 'Dev Layers Company, RYK',
    points: [
      'Developed full-stack applications using the MERN stack, TypeScript, and Next.js',
      'Integrated secure authentication using JWT and bcrypt for session management',
      'Built and optimized RESTful APIs for seamless frontend-backend communication',
      'Created responsive, mobile-first interfaces using Tailwind CSS',
    ],
  },
  {
    date: 'DEC 2024 — JAN 2025',
    role: 'Frontend Developer Intern',
    company: 'YoungDevInterns Company (Remote)',
    points: [
      'Built reusable UI components with React.js and optimized page performance',
      'Collaborated with backend teams to integrate APIs and managed version control via Git',
    ],
  },
]

export const skillClusters: SkillCluster[] = [
  {
    icon: 'code',
    title: 'Frontend',
    subtitle: 'Interfaces & experience',
    items: [
      'HTML',
      'CSS',
      'JavaScript (ES6+)',
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
    ],
  },
  {
    icon: 'server',
    title: 'Backend',
    subtitle: 'Logic & infrastructure',
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs', 'JWT Authentication', 'WebSocket'],
  },
  {
    icon: 'database',
    title: 'Database & Tools',
    subtitle: 'Storage & workflow',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Socket.io', 'Git & GitHub', 'Postman', 'VS Code'],
  },
]

export const projects: Project[] = [
  {
    featured: true,
    title: 'Quick Seats',
    description: [
      'Full-stack ticket-booking platform.',
      'Customers browse events, pick seats on a live seat map, hold them for a few minutes and pay with Stripe. Organizers publish events and track sales; administrators run the platform.',
    ],
    tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Redis', 'BullMQ', 'Socket.io', 'Stripe'],
    live: 'https://frontend-seven-ivory-n48nzilo6o.vercel.app/',
    github: 'https://github.com/Maryamf27/Quick-Seats',
    shot: '/projects/quickseats.jpg',
    shotAlt: 'Quick Seats screenshot',
  },
  {
    featured: true,
    title: 'Entry Tests Arena',
    description: [
      'Full-stack Pakistan admission tests reward students who practise consistently, understand why an answer is right, and have rehearsed under real exam conditions. MDCAT Arena brings all three together in one clean, distraction-free workspace.',
      'Pick an exam track, drill a subject, read the explanation behind every question, then measure yourself in a timed mock exam. Every attempt is saved to your private account, so your progress is always visible',
    ],
    tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase'],
    live: 'https://entry-test-arena.vercel.app/',
    github: 'https://github.com/Maryamf27/Entry-Test-Arena',
    shot: '/projects/entryTest.jpg',
    shotAlt: 'Entry test Arena screenshot',
  },
  {
    featured: true,
    title: 'Screenshot Studio',
    description: [
      'Enterprise-grade, full-stack visual design platform engineered to streamline the creation of high-quality App Store and Google Play marketing assets.',
      'Users can transform raw mobile screenshots into polished, publication-ready visuals through customizable templates, advanced editing capabilities, real-time canvas rendering, responsive device frames, and automated multi-format export.',
    ],
    tech: ['React.js', 'Next.js', 'Zustand', 'Tailwind CSS'],
    live: 'https://screenshot-studio-pi.vercel.app/',
    github: 'https://github.com/Maryamf27/screenshot-studio',
    shot: '/projects/screenshotStudio.jpg',
    shotAlt: 'Screenshot Studio screenshot',
  },
  {
    featured: true,
    title: 'AI Travel Planner',
    description: [
      'Enterprise-level, full-stack platform that uses artificial intelligence to make trip planning simple and stress-free.',
      ' Users can build personalized itineraries, discover hotels and flights, track their budget, view live weather, store important travel',
    ],
    tech: ['Next.js', 'Express.js', 'MongoDB'],
    live: 'https://ai-travel-frontend-indol.vercel.app/',
    github: 'https://github.com/Maryamf27/AI-Travel-App-Frontend',
    shot: '/projects/Travel.png',
    shotAlt: 'Travel platform screenshot',
  },
  {
    featured: false,
    title: 'LegalEase',
    description: [
      'Enterprise-grade digital ecosystem built to democratize and streamline access to legal services',
      'Bridges verified attorneys and clients, replacing friction-heavy physical workflows with a secure virtual environment',
    ],
    tech: ['Next.js', 'TypeScript', 'MongoDB'],
    live: 'https://legal-ease-frontend-beige.vercel.app/',
    github: 'https://github.com/Maryamf27/Legal-Ease-Frontend',
    shot: '/projects/ease.png',
    shotAlt: 'LegalEase platform screenshot',
  },

  {
    featured: false,
    title: 'Swift Talk App',
    description: [
      'Full-stack real-time messaging app with secure authentication and instant one-to-one communication',
      'Live messaging powered by Socket.io with a responsive, modern interface and efficient backend APIs',
    ],
    tech: ['React.js', 'Node.js', 'Socket.io', 'MongoDB', 'JWT Auth'],
    live: 'https://swift-talk-app-1i5p.vercel.app/',
    github: 'https://github.com/Maryamf27/Swift-Talk-App',
    shot: '/projects/talk.png',
    shotAlt: 'Swift Talk app screenshot',
  },
  {
    featured: false,
    title: 'AI Code Reviewer',
    description: [
      'Full-stack tool that sends user-submitted code to an LLM and returns structured feedback on quality, bugs, and best practices',
      'Multi-model fallback logic to gracefully handle third-party API rate limits and provider outages',
      'Frontend and backend deployed separately on Vercel, managing environment variables and cross-origin configuration',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'OpenRouter API', 'Vercel'],
    live: 'https://ai-code-reviewer-using-mern.vercel.app/',
    github: 'https://github.com/Maryamf27/vercel-frontend',
    shot: '/projects/code.png',
    shotAlt: 'AI Code Reviewer app screenshot',
  },
  {
    featured: false,
    title: 'Web Agency',
    description: [
      'Responsive agency website focused on performance, accessibility, and user-friendly navigation',
      'Built with Next.js and TypeScript, version-controlled with Git/GitHub, and deployed on Vercel',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    live: 'https://web-agency-gold.vercel.app/',
    github: 'https://github.com/Maryamf27/Web-Agency',
    shot: '/projects/web.png',
    shotAlt: 'Web Agency site screenshot',
  },
  {
    featured: false,
    title: 'Taskify',
    description: [
      'Full-featured task management dashboard with a clean, modern UI inspired by tools like Linear and Notion',
      'Connects to a Node.js/Express backend via REST APIs with JWT-based authentication',
      'Real-time task filtering, analytics charts, and a polished dark/light theme toggle',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    live: 'https://taskify-frontend-dusky.vercel.app/',
    github: 'https://github.com/Maryamf27/taskify-frontend',
    shot: '/projects/taskify.png',
    shotAlt: 'Taskify dashboard screenshot',
  },
]

export const contact: ContactCopy = {
  intro:
    "I'm currently **open to new opportunities** — whether it's a full-time role, freelance project, or a quick collaboration. My inbox is always open!",
  formTitle: 'Send a Message',
  formSubtitle: "Fill out the form below and I'll get back to you as soon as possible.",
}

export const certificates: Certificate[] = [
  {
    title: 'MERN Stack Developer Internship',
    issuer: 'Dev Layers',
    date: 'Dec 15, 2025 — Mar 16, 2026',
    intro:
      'Hands-on internship building full-stack features end-to-end with MongoDB, Express, React & Node.js, from API design to production deployment.',
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript'],
    verified: true,
    shot: '/certificates/dev-layers.png',
    shotAlt: 'Dev Layers internship completion letter',
  },
  {
    title: 'Frontend Developer Internship',
    issuer: 'YoungDev Interns',
    date: 'Dec 2024 — Jan 2025',
    intro:
      'Focused internship sharpening core frontend skills — responsive layouts, component-driven UI, and clean, accessible interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive UI'],
    verified: true,
    shot: '/certificates/youngdev-interns.png',
    shotAlt: 'YoungDev Interns certificate of internship',
  },
]
