export type ProjectCategoryId =
  | 'all'
  | 'community'
  | 'sustainability'
  | 'products';

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  label: string;
}

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'community', label: 'Community & Assistive' },
  { id: 'sustainability', label: 'Sustainability & AgriTech' },
  { id: 'products', label: 'Web Utilities & Products' },
];

export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  deploymentPlatform: string;
  liveUrl: string;
  githubUrl?: string;
  /** Optional real screenshot path (e.g. /assets/projects/techbuddy.png) */
  previewImage?: string;
  /** Optional verified technology tags (left empty unless confirmed) */
  techStack?: string[];
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'techbuddy',
    title: 'TECHBUDDY',
    category: 'community',
    categoryLabel: 'Community & Assistive',
    description:
      'A technology assistance platform connecting seniors with verified tech-savvy college students.',
    problem:
      'Seniors often face everyday friction when learning or troubleshooting modern devices without trusted, approachable guidance.',
    solution:
      'A dedicated platform built to connect seniors directly with verified, tech-savvy college students for reliable technology assistance.',
    keyFeatures: [
      'Connects seniors with verified college student helpers',
      'Focused on accessible, everyday technology assistance',
      'Public web deployment with open GitHub source repository',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://techbuddy-web-inky.vercel.app/',
    githubUrl: 'https://github.com/tusarmallick27/techbuddy-web',
  },
  {
    number: '02',
    id: 'communityguard',
    title: 'COMMUNITYGUARD',
    category: 'community',
    categoryLabel: 'Community & Assistive',
    description:
      'A community-focused digital platform designed to support safety and stronger communities.',
    problem:
      'Communities need clear, accessible digital spaces focused on supporting local safety and fostering stronger neighborhood connections.',
    solution:
      'A community-centered web platform purposefully structured around supporting safety and stronger communities.',
    keyFeatures: [
      'Community-first platform direction focused on safety',
      'Designed to encourage stronger local community support',
      'Deployed live on Vercel for direct browser exploration',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://communityguard-one.vercel.app/',
  },
  {
    number: '03',
    id: 'ecotrack',
    title: 'ECOTRACK',
    category: 'sustainability',
    categoryLabel: 'Sustainability & AgriTech',
    description:
      'An environmental sustainability platform focused on tracking and encouraging greener practices.',
    problem:
      'Sustaining eco-friendly habits over time is difficult without a dedicated space that tracks progress and reinforces positive action.',
    solution:
      'An environmental sustainability platform centered on tracking greener practices and encouraging continued sustainable habits.',
    keyFeatures: [
      'Tracks greener, environmentally conscious practices',
      'Encourages sustained participation in eco-friendly habits',
      'Accessible live web deployment hosted on Vercel',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://eco-track-topaz-rho.vercel.app/',
  },
  {
    number: '04',
    id: 'accessora',
    title: 'ACCESSORA',
    category: 'community',
    categoryLabel: 'Community & Assistive',
    description: 'An accessibility-focused digital platform.',
    problem:
      'Many digital products overlook usability and inclusivity, creating avoidable barriers for visitors with diverse accessibility needs.',
    solution:
      'An accessibility-focused digital platform conceived to prioritize inclusive access as a core product foundation.',
    keyFeatures: [
      'Centered on digital accessibility as a primary goal',
      'Clean web-based platform experience',
      'Hosted live on Vercel for direct access',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://accessora-two.vercel.app/',
  },
  {
    number: '05',
    id: 'agronova',
    title: 'AGRONOVA',
    category: 'sustainability',
    categoryLabel: 'Sustainability & AgriTech',
    description:
      'A smart agriculture platform featuring farm management, field monitoring and agricultural insights.',
    problem:
      'Coordinating farm operations and staying informed on field conditions becomes fragmented without centralized agricultural tools.',
    solution:
      'A smart agriculture platform uniting farm management, field monitoring, and agricultural insights in one digital experience.',
    keyFeatures: [
      'Farm management capabilities in a unified platform',
      'Field monitoring workflows for agricultural awareness',
      'Agricultural insights focused on informed decision-making',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://agronova-blush.vercel.app/',
  },
  {
    number: '06',
    id: 'queueless',
    title: 'QUEUELESS',
    category: 'products',
    categoryLabel: 'Web Utilities & Products',
    description:
      'A digital queue management platform designed to improve waiting experiences.',
    problem:
      'Traditional waiting lines lack transparency and structure, leading to avoidable delays and frustrating experiences.',
    solution:
      'A digital queue management platform created to streamline and improve the overall waiting experience.',
    keyFeatures: [
      'Digital approach to organizing and managing queues',
      'Focused on smoother, more transparent waiting experiences',
      'Live web deployment hosted on Vercel',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://queueless-two-phi.vercel.app/',
  },
  {
    number: '07',
    id: 'folic',
    title: 'FOLIC',
    category: 'products',
    categoryLabel: 'Web Utilities & Products',
    description: 'A modern web application and digital product project.',
    problem:
      'Translating a digital product concept into a cohesive web application requires clean structure and intentional presentation.',
    solution:
      'A modern web application and digital product project built and deployed live for interactive exploration.',
    keyFeatures: [
      'Modern web application architecture and interface',
      'Built as a focused digital product project',
      'Live web deployment available on Vercel',
    ],
    deploymentPlatform: 'Vercel',
    liveUrl: 'https://folic-three.vercel.app/',
  },
];

export function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
