export type JourneyIconKey =
  | 'compass'
  | 'code'
  | 'globe'
  | 'sparkles'
  | 'users'
  | 'rocket';

export type ExplorationIconKey =
  | 'software'
  | 'ai'
  | 'uiux'
  | 'web'
  | 'product';

export interface JourneyMilestone {
  number: string;
  id: string;
  phaseLabel: string;
  title: string;
  narrative: string;
  highlights: string[];
  icon: JourneyIconKey;
  isCurrent?: boolean;
}

export interface ExplorationTopic {
  id: string;
  title: string;
  note: string;
  icon: ExplorationIconKey;
}

export const JOURNEY_META = {
  eyebrow: 'My Developer Journey',
  heading: 'THE JOURNEY IS JUST BEGINNING.',
  subtitle:
    'Every project, every experiment and every line of code contributes to the bigger picture.',
  exploringHeading: "WHAT I'M EXPLORING NOW",
  exploringIntro:
    'Ongoing areas of curiosity shaping how I learn, design, and build.',
} as const;

/**
 * Intentionally undated editorial chapters reflecting verified portfolio information only.
 * No invented years, rankings, awards, or credentials.
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    number: '01',
    id: 'programming-foundation',
    phaseLabel: 'First Steps · Undated',
    title: 'Beginning My Programming Journey',
    narrative:
      'Started building a strong computer science foundation as a B.Tech undergraduate in Computer Science & Engineering (AI & ML) at JIS University, Agarpara, Kolkata — learning how structured thinking turns ideas into working logic.',
    highlights: ['B.Tech CSE (AI & ML)', 'JIS University, Kolkata', 'Problem Solving'],
    icon: 'compass',
  },
  {
    number: '02',
    id: 'programming-languages',
    phaseLabel: 'Foundations · Undated',
    title: 'Learning Different Programming Languages',
    narrative:
      'Expanded my toolkit across procedural, object-oriented, and scripting paradigms — practicing how different languages shape clarity, efficiency, and software structure.',
    highlights: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
    icon: 'code',
  },
  {
    number: '03',
    id: 'web-development',
    phaseLabel: 'Building on the Web · Undated',
    title: 'Exploring Web Development',
    narrative:
      'Focused on crafting interactive, responsive web experiences end to end — pairing modern frontend fundamentals with databases and version-controlled deployment workflows.',
    highlights: ['HTML', 'CSS', 'React.js', 'MySQL', 'Supabase', 'Git & Vercel'],
    icon: 'globe',
  },
  {
    number: '04',
    id: 'ai-dev-tools',
    phaseLabel: 'Modern Workflows · Undated',
    title: 'Exploring AI-Powered Development Tools',
    narrative:
      'Experimented with emerging AI-assisted workflows to accelerate ideation, explore creative interfaces, and iterate faster while staying hands-on with engineering fundamentals.',
    highlights: ['Google AI Studio', 'Antigravity', 'Rapid Prototyping'],
    icon: 'sparkles',
  },
  {
    number: '05',
    id: 'smart-india-hackathon',
    phaseLabel: 'Hackathon Experience · Undated',
    title: 'Participating in Smart India Hackathon',
    narrative:
      'Took part in Smart India Hackathon as a meaningful step in collaborative problem-solving — translating real-world challenges into focused digital concepts alongside peers.',
    highlights: ['Smart India Hackathon', 'Team Collaboration', 'Concept to Prototype'],
    icon: 'users',
  },
  {
    number: '06',
    id: 'independent-projects',
    phaseLabel: 'Current Stage · Active',
    title: 'Building Independent Software Projects',
    narrative:
      'Actively designing, building, and deploying independent web products — treating every release as a chance to refine structure, visual craft, and practical problem-solving.',
    highlights: [
      'TechBuddy',
      'CommunityGuard',
      'EcoTrack',
      'Accessora',
      'Agronova',
      'Queueless',
      'Folic',
    ],
    icon: 'rocket',
    isCurrent: true,
  },
];

export const EXPLORING_NOW: ExplorationTopic[] = [
  {
    id: 'software-dev',
    title: 'Software Development',
    note: 'Writing cleaner, more maintainable code and strengthening core engineering fundamentals.',
    icon: 'software',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    note: 'Understanding AI concepts through my CSE (AI & ML) degree and hands-on experimentation.',
    icon: 'ai',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    note: 'Studying typography, hierarchy, motion, and intuitive user experiences.',
    icon: 'uiux',
  },
  {
    id: 'web-technologies',
    title: 'Web Technologies',
    note: 'Exploring modern frontend architecture, responsive layouts, and cloud deployment.',
    icon: 'web',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    note: 'Turning early ideas into thoughtful, usable digital products from discovery to iteration.',
    icon: 'product',
  },
];
