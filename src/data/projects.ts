export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  description: string;
  liveUrl: string;
  githubUrl?: string;
  /** Optional real screenshot path (e.g. /assets/projects/techbuddy.png) */
  previewImage?: string;
  /** Optional verified technology tags */
  techStack?: string[];
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'techbuddy',
    title: 'TECHBUDDY',
    description:
      'A technology assistance platform connecting seniors with verified tech-savvy college students.',
    liveUrl: 'https://techbuddy-web-inky.vercel.app/',
    githubUrl: 'https://github.com/tusarmallick27/techbuddy-web',
  },
  {
    number: '02',
    id: 'communityguard',
    title: 'COMMUNITYGUARD',
    description:
      'A community-focused digital platform designed to support safety and stronger communities.',
    liveUrl: 'https://communityguard-one.vercel.app/',
  },
  {
    number: '03',
    id: 'ecotrack',
    title: 'ECOTRACK',
    description:
      'An environmental sustainability platform focused on tracking and encouraging greener practices.',
    liveUrl: 'https://eco-track-topaz-rho.vercel.app/',
  },
  {
    number: '04',
    id: 'accessora',
    title: 'ACCESSORA',
    description: 'An accessibility-focused digital platform.',
    liveUrl: 'https://accessora-two.vercel.app/',
  },
  {
    number: '05',
    id: 'agronova',
    title: 'AGRONOVA',
    description:
      'A smart agriculture platform featuring farm management, field monitoring and agricultural insights.',
    liveUrl: 'https://agronova-blush.vercel.app/',
  },
  {
    number: '06',
    id: 'queueless',
    title: 'QUEUELESS',
    description:
      'A digital queue management platform designed to improve waiting experiences.',
    liveUrl: 'https://queueless-two-phi.vercel.app/',
  },
  {
    number: '07',
    id: 'folic',
    title: 'FOLIC',
    description: 'A modern web application and digital product project.',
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
