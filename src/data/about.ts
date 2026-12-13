export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type ToolIconKey =
  | 'c'
  | 'cpp'
  | 'python'
  | 'java'
  | 'javascript'
  | 'html'
  | 'css'
  | 'react'
  | 'mysql'
  | 'supabase'
  | 'git'
  | 'github'
  | 'vscode'
  | 'vercel'
  | 'aistudio'
  | 'antigravity'
  | 'ai'
  | 'uiux'
  | 'product';

export interface ToolItem {
  name: string;
  icon: ToolIconKey;
}

export interface ToolCategory {
  id: string;
  label: string;
  items: ToolItem[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understanding the problem, user needs and initial ideas.',
  },
  {
    number: '02',
    title: 'PLAN',
    description: 'Researching, organizing requirements and planning the solution.',
  },
  {
    number: '03',
    title: 'DESIGN',
    description: 'Creating interfaces, wireframes and user experiences.',
  },
  {
    number: '04',
    title: 'DEVELOP',
    description: 'Building functional websites and software products.',
  },
  {
    number: '05',
    title: 'IMPROVE',
    description: 'Testing, refining and continuously learning.',
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: [
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    items: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    id: 'devtools',
    label: 'Development Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Vercel', icon: 'vercel' },
    ],
  },
  {
    id: 'ai-dev',
    label: 'AI Development',
    items: [
      { name: 'Google AI Studio', icon: 'aistudio' },
      { name: 'Antigravity', icon: 'antigravity' },
    ],
  },
  {
    id: 'interests',
    label: 'Interests',
    items: [
      { name: 'Artificial Intelligence', icon: 'ai' },
      { name: 'UI/UX Design', icon: 'uiux' },
      { name: 'Software Product Development', icon: 'product' },
    ],
  },
];
