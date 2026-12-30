import fiftyProjectsImg from '../assets/projects/50-projects.png';
import algoVisualizerImg from '../assets/projects/AlgoVisualizer.png';
import recipeHubImg from '../assets/projects/RecipeHub.png';
import businessWebImg from '../assets/projects/bussinesswebsite.png';
import resumeBuilderImg from '../assets/projects/ResumeBuilderImage.png';
import orbitLogoImg from '../assets/projects/orbit-logo.png';
import gymLogoImg from '../assets/projects/gym-logo.png';

export type AvatarMode = 'optic' | 'shell' | 'mobile';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: 'mobile' | 'web' | 'viz' | 'apps';
  status: 'LIVE' | 'ANDROID APP';
  featured?: boolean;
  year: string;
  summary: string;
  technologies: string[];
  image?: string;
  liveLink?: string;
  githubLink?: string;
  howToUse: string;
  pros: string[];
  cons: string[];
  metrics: { label: string; value: string }[];
}

export interface CoreSkill {
  name: string;
  code: string;
  accent: string;
  shortTag: string;
  url: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  board: string;
  score: string;
  notes?: string;
}

export const ASSETS = {
  orbitLogo: orbitLogoImg,
  gymLogo: gymLogoImg,
};

export const PROFILE = {
  handle: 'cod3-assassin',
  callsign: 'WASIM.SYS',
  version: 'v2.7',
  name: 'Wasim Shah',
  headline: 'React Native & Full-Stack Developer crafting responsive web & mobile products.',
  subhead:
    'Building fast, connected applications across React Native, React.js, Node.js, and MongoDB — presented through a robotics- and shell-inspired command interface.',
  roles: [
    'React Native Developer',
    'Full-Stack Web Developer',
    'React.js UI Engineer',
    'JavaScript Problem Solver',
  ],
  location: 'Shirdi, Maharashtra, IN',
  coords: '19.7662° N, 74.4762° E',
  email: 'lawlitel915@gmail.com',
  resumePath: '/Wasim_Shah_Resume.pdf',
  experience: 'React Native & Full-Stack Development',
  hobbies: ['Coding', 'Anime', 'UI Craft', 'Travel'],
  languages: [
    { name: 'Hindi', level: 'Proficient' },
    { name: 'Marathi', level: 'Proficient' },
    { name: 'English', level: 'Intermediate' },
  ],
  socials: [
    { label: 'GitHub', handle: '@cod3-assassin', url: 'https://github.com/cod3-assassin' },
    { label: 'LinkedIn', handle: '/in/wasimshah12', url: 'https://www.linkedin.com/in/wasimshah12/' },
    { label: 'X / Twitter', handle: '@cod3_assassin', url: 'https://twitter.com/cod3_assassin' },
    { label: 'Instagram', handle: '@weeeird0', url: 'https://www.instagram.com/weeeird0' },
  ],
  stats: [
    { label: 'SHIPPED_PROJECTS', value: '08' },
    { label: 'CORE_SKILLS', value: '12+' },
    { label: 'DEGREE_CGPA', value: '7.8' },
    { label: 'REACT_BUILDS', value: '50' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'creamstock',
    code: 'NEW-01',
    title: 'CreamStock',
    category: 'apps',
    status: 'LIVE',
    featured: true,
    year: '2026',
    summary:
      'Responsive ice cream factory & cold-chain warehouse ERP connecting Suppliers, Raw Materials, Production Batches, Cold Storage, Sales Orders, GST Billing, and Recharts Analytics in real time.',
    technologies: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'React Router 7', 'Framer Motion', 'Recharts'],
    liveLink: 'https://creamstock.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/creamstock',
    howToUse:
      'Open creamstock.vercel.app in Demo Mode (pre-loaded factory data) to test completing a production batch, dispatching a sales order, generating printable GST invoices, exporting CSV reports, or switching to Live Mode in Settings for clean localStorage persistence.',
    pros: [
      'Reactive FactoryContext keeps inventory, cold storage, alerts, and revenue synced automatically',
      'Reversible batch/order accounting with stockApplied & stockDeducted safety flags',
      '4-tab Recharts analytics console with timeframe filters and one-click CSV export',
      'Demo vs Live mode switcher plus viewport-aware portal dropdowns and mobile drawer',
    ],
    cons: [
      'Client-side localStorage persistence (no cloud backend sync yet)',
      'Designed as a single-facility operational console',
    ],
    metrics: [
      { label: 'MODULES', value: '11 Views' },
      { label: 'STACK', value: 'React 19 + TW4' },
      { label: 'CHARTS', value: 'Recharts + CSV' },
    ],
  },
  {
    id: 'orbit',
    code: 'APP-01',
    title: 'Orbit',
    category: 'mobile',
    status: 'ANDROID APP',
    featured: true,
    year: '2026',
    summary:
      'Local-first personal productivity, routines, long-term goals (1M/3M/6M), and wellness tracking Android app built with bare React Native, SQLite, Zustand, and Notifee alarm reminders.',
    technologies: ['React Native 0.76', 'SQLite', 'Zustand', 'Notifee', 'Reanimated', 'MMKV'],
    image: orbitLogoImg,
    githubLink: 'https://github.com/cod3-assassin/Orbit',
    howToUse:
      'Clone github.com/cod3-assassin/Orbit, run yarn install, start Metro (npx react-native start --reset-cache), and launch on Android with npx react-native run-android. Release APKs enable ProGuard/R8 shrinking and per-ABI splits.',
    pros: [
      '100% on-device privacy with SQLite migrations v1/v2 and JSON share-sheet backups',
      'Reliable AlarmManager reminders via @notifee/react-native with quiet hours & test ping',
      '6 live accent themes (Indigo, Emerald, Cyan, Violet, Amber, Rose) + Dark/Light/System',
      'Full 5-tab architecture: Today 24H timeline, Routines, Goals, Wellness, and Settings',
    ],
    cons: [
      'Android-first release setup (iOS native setup pending)',
      'Optional Google Sign-In flow is currently parked behind flags',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'React Native' },
      { label: 'STORAGE', value: 'SQLite + MMKV' },
      { label: 'ALERTS', value: 'Notifee 9.x' },
    ],
  },
  {
    id: 'gym-manager',
    code: 'APP-02',
    title: 'AS GYM Manager',
    category: 'mobile',
    status: 'ANDROID APP',
    year: '2025',
    summary:
      'Local-first React Native & TypeScript gym operations app with client directory, MMKV persistence, fee/paid/pending ledger calculations, payment updates, and day/night shift tracking.',
    technologies: ['React Native 0.79', 'TypeScript', 'MMKV', 'React Navigation 7', 'Image Picker'],
    githubLink: 'https://github.com/cod3-assassin/GymManagerApp',
    howToUse:
      'Clone github.com/cod3-assassin/GymManagerApp, install dependencies with npm install, run Metro (npm start), and build for Android/iOS using React Native CLI. Add gym members with fees, due dates, photos, and shifts across Home, Clients, and Manage tabs.',
    pros: [
      'Fast offline-first storage using react-native-mmkv',
      'Clean 3-tab mobile workflow: Home dashboard, Clients list, and Manage payments',
      'Calculates paid vs pending clients, total/collected/due fees, and day/night shifts automatically',
      'Written in TypeScript with modular screen, component, storage, and util layers',
    ],
    cons: [
      'Default React Native README — custom docs & screenshots still pending',
      'Local device storage only; shift AM/PM parsing & stale delete overview refresh can be tightened',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'RN 0.79 + TS' },
      { label: 'STORAGE', value: 'MMKV Local' },
      { label: 'TABS', value: 'Home/Clients/Pay' },
    ],
  },
  {
    id: 'algo-visualizer',
    code: 'SYS-01',
    title: 'Algorithm Visualizer',
    category: 'viz',
    status: 'LIVE',
    year: '2024',
    summary:
      'Interactive step-by-step simulator illustrating arrays, linked lists, queues, trees, and algorithm traversal in real time.',
    technologies: ['React.js', 'D3.js', 'Data Visualization', 'Responsive UI'],
    image: algoVisualizerImg,
    liveLink: 'https://visual-algorithm-simulator.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/visual-algorithm-simulator',
    howToUse:
      'Open the live simulator, pick a data structure (arrays, linked lists, queues, or trees), supply custom inputs, and use playback controls to step through execution and adjust speed.',
    pros: [
      'Interactive, hands-on intuition for core DSA concepts',
      'Supports multiple data structures and traversal states',
      'Intuitive playback controls with adjustable speed',
    ],
    cons: [
      'Focused on foundational visualization modules',
      'Advanced graph/pathfinding suites planned next',
    ],
    metrics: [
      { label: 'TYPE', value: 'Interactive Sim' },
      { label: 'ENGINE', value: 'React + D3.js' },
      { label: 'HOST', value: 'Vercel Edge' },
    ],
  },
  {
    id: 'react-50-projects',
    code: 'SYS-02',
    title: 'React 50 Projects',
    category: 'web',
    status: 'LIVE',
    year: '2024',
    summary:
      'A modular collection of 50 progressive React.js and Tailwind CSS builds covering hooks, state orchestration, API integration, and responsive patterns.',
    technologies: ['React.js', 'Tailwind CSS', 'Hooks & State', 'Responsive Design'],
    image: fiftyProjectsImg,
    liveLink: 'https://react-50-projects.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/react-practice-question',
    howToUse:
      'Launch the deployed index, browse categories by complexity or concept, interact with live previews, and inspect the corresponding component code in the repository.',
    pros: [
      'Broad, practical coverage of React fundamentals to intermediate patterns',
      'Reusable component architecture and responsive grids',
      'Fast static delivery with zero setup required',
    ],
    cons: [
      'Client-side only with no persistent backend database',
      'Best explored with basic React familiarity',
    ],
    metrics: [
      { label: 'MODULES', value: '50 Builds' },
      { label: 'STACK', value: 'React + TW' },
      { label: 'MODE', value: 'SPA Archive' },
    ],
  },
  {
    id: 'recipe-hub',
    code: 'SYS-03',
    title: 'Recipe Hub',
    category: 'apps',
    status: 'LIVE',
    year: '2024',
    summary:
      'API-driven recipe discovery app with MealDB integration, offline-ready local storage favorites, theme switching, and WhatsApp sharing.',
    technologies: ['React.js', 'MealDB API', 'LocalStorage', 'Dark/Light Mode'],
    image: recipeHubImg,
    liveLink: 'https://recipehub-lemon.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/recipehub',
    howToUse:
      'Search dishes or ingredients, filter by category, open full step-by-step instructions, save favorites locally for quick return, and toggle between light and dark themes.',
    pros: [
      'Clean responsive search and category browsing UX',
      'Large live dataset powered by MealDB API',
      'Fast local bookmarking plus direct WhatsApp share',
    ],
    cons: [
      'Requires network access for fresh API queries',
      'Dependent on third-party MealDB uptime',
    ],
    metrics: [
      { label: 'API', value: 'MealDB REST' },
      { label: 'CACHE', value: 'LocalStorage' },
      { label: 'THEMES', value: 'Dual Mode' },
    ],
  },
  {
    id: 'skillsynergy',
    code: 'SYS-04',
    title: 'Skillsynergy',
    category: 'apps',
    status: 'LIVE',
    year: '2024',
    summary:
      'Streamlined resume builder allowing candidates to structure experience, preview clean templates live, and export ready-to-send PDFs.',
    technologies: ['React.js', 'CSS3', 'PDF Export', 'Form State'],
    image: resumeBuilderImg,
    liveLink: 'https://skillsynergy-lime.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/skillsynergy',
    howToUse:
      'Enter personal profile, education, skills, and project entries in the structured editor, review the real-time document layout, and export directly to PDF.',
    pros: [
      'Focused, distraction-free resume creation workflow',
      'Instant PDF generation directly from the browser',
      'Clean, recruiter-readable output templates',
    ],
    cons: [
      'Currently supports a focused template set',
      'Manual entry without JSON/LinkedIn import yet',
    ],
    metrics: [
      { label: 'OUTPUT', value: 'PDF Export' },
      { label: 'STATE', value: 'Live Preview' },
      { label: 'DEPLOY', value: 'Vercel' },
    ],
  },
  {
    id: 'business-web-layout',
    code: 'SYS-05',
    title: 'Stylish Web Layout',
    category: 'web',
    status: 'LIVE',
    year: '2023',
    summary:
      'Precision-built static business landing layout exploring semantic HTML structure, responsive CSS grids, and accessible iconography.',
    technologies: ['HTML5', 'CSS3', 'FontAwesome', 'Responsive Grid'],
    image: businessWebImg,
    liveLink: 'https://business-webisite-html-css.vercel.app/',
    githubLink: 'https://github.com/cod3-assassin/Bussiness-website',
    howToUse:
      'Open the live deployment to review section transitions across desktop and mobile widths, or clone the repository and launch index.html locally.',
    pros: [
      'Zero-dependency fast initial load',
      'Clean semantic HTML/CSS structure easy to adapt',
      'Fully responsive across mobile and desktop viewports',
    ],
    cons: [
      'Static marketing template with no backend handlers',
      'Intended as a UI layout foundation',
    ],
    metrics: [
      { label: 'RUNTIME', value: 'Zero JS Build' },
      { label: 'LAYOUT', value: 'CSS Grid/Flex' },
      { label: 'TYPE', value: 'Template' },
    ],
  },
];

// Exact 12 skills carried over from portfolio-01/src/components/Skills.jsx
export const CORE_SKILLS: CoreSkill[] = [
  { name: 'HTML', code: 'MOD_01', accent: '#E34F26', shortTag: 'Markup', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  { name: 'CSS', code: 'MOD_02', accent: '#38BDF8', shortTag: 'Styling', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  { name: 'JavaScript', code: 'MOD_03', accent: '#F7DF1E', shortTag: 'ES6+', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'React', code: 'MOD_04', accent: '#61DAFB', shortTag: 'UI Library', url: 'https://react.dev/learn' },
  { name: 'Nodejs', code: 'MOD_05', accent: '#34D399', shortTag: 'Runtime', url: 'https://nodejs.org/en/docs' },
  { name: 'MongoDB', code: 'MOD_06', accent: '#47A248', shortTag: 'NoSQL DB', url: 'https://www.mongodb.com/docs/' },
  { name: 'Bootstrap', code: 'MOD_07', accent: '#A78BFA', shortTag: 'CSS Kit', url: 'https://getbootstrap.com/docs/' },
  { name: 'Tailwind CSS', code: 'MOD_08', accent: '#2DD4BF', shortTag: 'Utility CSS', url: 'https://tailwindcss.com/docs' },
  { name: 'Express.js', code: 'MOD_09', accent: '#94A3B8', shortTag: 'REST API', url: 'https://expressjs.com/' },
  { name: 'Git', code: 'MOD_10', accent: '#F05032', shortTag: 'VCS', url: 'https://git-scm.com/doc' },
  { name: 'Redux', code: 'MOD_11', accent: '#A855F7', shortTag: 'State', url: 'https://redux.js.org/' },
  { name: 'DSA', code: 'MOD_12', accent: '#22D3EE', shortTag: 'Algorithms', url: 'https://en.wikipedia.org/wiki/Data_structure' },
];

// Additional verified tools from portfolio-01 About/Resume + Orbit + CreamStock
export const ECOSYSTEM_SKILLS = [
  { name: 'React Native', url: 'https://reactnative.dev/docs/getting-started' },
  { name: 'SQLite', url: 'https://www.sqlite.org/docs.html' },
  { name: 'Zustand', url: 'https://zustand.docs.pmnd.rs/' },
  { name: 'Reanimated', url: 'https://docs.swmansion.com/react-native-reanimated/' },
  { name: 'Notifee', url: 'https://notifee.app/' },
  { name: 'GitHub', url: 'https://docs.github.com/' },
  { name: 'JWT / OAuth', url: 'https://jwt.io/introduction' },
  { name: 'Framer Motion', url: 'https://motion.dev/' },
  { name: 'Recharts', url: 'https://recharts.org/' },
  { name: 'GSAP', url: 'https://gsap.com/docs/v3/' },
  { name: 'Vite', url: 'https://vite.dev/' },
  { name: 'Vercel', url: 'https://vercel.com/docs' },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: '2021 — 2024',
    degree: 'Bachelor of Computer Science',
    institution: 'Shri Sai Baba College, Shirdi',
    board: 'Savitribai Phule Pune University (SPPU)',
    score: '7.8 CGPA',
    notes: 'Coursework: Web Development, Software Engineering, Database Management, Creative Design',
  },
  {
    period: '2018',
    degree: 'Higher Secondary (Class 12th — Science)',
    institution: 'Kulbhushan College of Arts & Science',
    board: 'Maharashtra State Board',
    score: '59%',
  },
  {
    period: '2015',
    degree: 'Secondary School (Class 10th)',
    institution: 'Shirdi Urdu High School',
    board: 'Maharashtra State Board',
    score: '76%',
  },
];
