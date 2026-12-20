export type ExploringVisualKey =
  | 'ai'
  | 'web'
  | 'interactions'
  | 'product'
  | 'uiux'
  | 'devtools';

export interface ExploringItem {
  id: ExploringVisualKey;
  number: string;
  title: string;
  statusLabel: string;
  summary: string;
  detail: string;
  threads: string[];
  spanClass: string;
  accentTintClass: string;
  hoverBorderClass: string;
  railGradientClass: string;
}

export const CURRENTLY_EXPLORING_META = {
  eyebrow: 'Learning Log',
  heading: 'CURRENTLY EXPLORING.',
  subtitle: 'Always learning. Always experimenting. Always building.',
  honestyNote:
    'Areas I am actively studying, practicing, and experimenting with — shared as an ongoing journey rather than finished mastery.',
} as const;

export const CURRENTLY_EXPLORING_ITEMS: ExploringItem[] = [
  {
    id: 'ai',
    number: '01',
    title: 'Artificial Intelligence',
    statusLabel: 'Exploring',
    summary:
      'Building intuition around core AI concepts alongside my B.Tech CSE (AI & ML) studies.',
    detail:
      'I am learning how intelligent workflows can support real problem-solving — experimenting with small prototypes and studying fundamentals step by step.',
    threads: ['AI & ML Fundamentals', 'AI-Assisted Workflows', 'Early Prototypes'],
    spanClass: 'md:col-span-1 lg:col-span-7',
    accentTintClass:
      'bg-[radial-gradient(ellipse_70%_70%_at_92%_18%,rgba(46,93,73,0.12)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_75%_75%_at_92%_18%,rgba(78,136,110,0.22)_0%,transparent_70%)]',
    hoverBorderClass:
      'hover:border-[#2E5D49]/55 dark:hover:border-[#89BFA5]/55',
    railGradientClass: 'from-[#2E5D49] via-[#89BFA5] to-[#E8D5B7]',
  },
  {
    id: 'web',
    number: '02',
    title: 'Modern Web Development',
    statusLabel: 'Practicing',
    summary:
      'Sharpening responsive frontend architecture, clean state flow, and reliable deployment habits.',
    detail:
      'Through personal projects with React.js, HTML, CSS, MySQL, and Supabase, I am practicing how to organize scalable interfaces and connect data cleanly.',
    threads: ['React.js Patterns', 'Responsive Layouts', 'Data & Hosting'],
    spanClass: 'md:col-span-1 lg:col-span-5',
    accentTintClass:
      'bg-[radial-gradient(ellipse_72%_68%_at_88%_16%,rgba(192,160,112,0.14)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_72%_68%_at_88%_16%,rgba(232,213,183,0.13)_0%,transparent_70%)]',
    hoverBorderClass:
      'hover:border-[#9E8056]/55 dark:hover:border-[#E8D5B7]/52',
    railGradientClass: 'from-[#C8A48A] via-[#E8D5B7] to-[#89BFA5]',
  },
  {
    id: 'interactions',
    number: '03',
    title: 'Creative Frontend Interactions',
    statusLabel: 'Experimenting',
    summary:
      'Testing thoughtful micro-interactions, scroll rhythm, and motion that stays fast and calm.',
    detail:
      'I enjoy exploring how subtle springs, easing curves, and tactile hover feedback can make a web page feel cohesive without distracting from content.',
    threads: ['Motion Choreography', 'Scroll Rhythm', 'GPU-Friendly Polish'],
    spanClass: 'md:col-span-1 lg:col-span-5',
    accentTintClass:
      'bg-[radial-gradient(ellipse_75%_65%_at_90%_22%,rgba(46,93,73,0.1)_0%,rgba(200,170,126,0.08)_46%,transparent_76%)] dark:bg-[radial-gradient(ellipse_75%_65%_at_90%_22%,rgba(137,191,165,0.16)_0%,rgba(232,213,183,0.07)_46%,transparent_76%)]',
    hoverBorderClass:
      'hover:border-[#2E5D49]/50 dark:hover:border-[#89BFA5]/50',
    railGradientClass: 'from-[#89BFA5] via-[#E8D5B7] to-[#2E5D49]',
  },
  {
    id: 'product',
    number: '04',
    title: 'Software Product Development',
    statusLabel: 'Learning',
    summary:
      'Turning rough ideas into usable web applications by iterating from problem to working build.',
    detail:
      'Every side project teaches me something new about scoping features clearly, listening to feedback, and shipping focused tools instead of cluttered demos.',
    threads: ['Idea to Prototype', 'Feature Scoping', 'Iterative Builds'],
    spanClass: 'md:col-span-1 lg:col-span-7',
    accentTintClass:
      'bg-[radial-gradient(ellipse_68%_72%_at_92%_16%,rgba(165,134,88,0.13)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_72%_72%_at_92%_16%,rgba(218,190,148,0.15)_0%,transparent_70%)]',
    hoverBorderClass:
      'hover:border-[#9E8056]/55 dark:hover:border-[#E8D5B7]/50',
    railGradientClass: 'from-[#B89B6E] via-[#E8D5B7] to-[#7BB39A]',
  },
  {
    id: 'uiux',
    number: '05',
    title: 'UI/UX Design',
    statusLabel: 'Studying',
    summary:
      'Observing typography, spacing, contrast, and layout hierarchy that make interfaces effortless to read.',
    detail:
      'I am continuously learning how editorial composition, visual restraint, and accessibility choices guide attention naturally on both desktop and mobile.',
    threads: ['Typography & Scale', 'Visual Hierarchy', 'Readable Contrast'],
    spanClass: 'md:col-span-1 lg:col-span-6',
    accentTintClass:
      'bg-[radial-gradient(ellipse_70%_70%_at_90%_20%,rgba(46,93,73,0.11)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_70%_70%_at_90%_20%,rgba(123,179,154,0.18)_0%,transparent_70%)]',
    hoverBorderClass:
      'hover:border-[#2E5D49]/52 dark:hover:border-[#89BFA5]/52',
    railGradientClass: 'from-[#7BB39A] via-[#9BBFA9] to-[#E8D5B7]',
  },
  {
    id: 'devtools',
    number: '06',
    title: 'New Developer Tools',
    statusLabel: 'Testing',
    summary:
      'Trying modern editors, version-control habits, and emerging AI-assisted coding environments.',
    detail:
      'Exploring tools like VS Code, Git workflows, Vercel, Google AI Studio, and Antigravity helps me discover faster ways to learn, debug, and test ideas.',
    threads: ['Git & Shipping', 'Editor Workflows', 'AI-Assisted Tooling'],
    spanClass: 'md:col-span-1 lg:col-span-6',
    accentTintClass:
      'bg-[radial-gradient(ellipse_70%_70%_at_90%_20%,rgba(184,155,110,0.12)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_70%_70%_at_90%_20%,rgba(232,213,183,0.14)_0%,transparent_70%)]',
    hoverBorderClass:
      'hover:border-[#9E8056]/52 dark:hover:border-[#E8D5B7]/48',
    railGradientClass: 'from-[#E8D5B7] via-[#B89B6E] to-[#89BFA5]',
  },
];
