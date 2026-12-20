import type { ToolIconKey } from '@/src/data/about';

export type ToolkitCategoryId =
  | 'all'
  | 'programming'
  | 'frontend'
  | 'backend-db'
  | 'devtools'
  | 'ai-creative'
  | 'product';

export interface ToolkitCategoryMeta {
  id: ToolkitCategoryId;
  label: string;
}

export interface ToolkitNode {
  id: string;
  name: string;
  category: Exclude<ToolkitCategoryId, 'all'>;
  categoryLabel: string;
  icon: ToolIconKey;
  /** Desktop orbital stage coordinates (percentage 0-100) tuned to prevent label overlap */
  x: number;
  y: number;
  ring: 1 | 2 | 3;
  related: string[];
  note: string;
}

export const TOOLKIT_META = {
  eyebrow: 'Ecosystem Map',
  heading: 'MY DIGITAL TOOLKIT',
  subtitle:
    'Technologies, tools and ideas I use to turn concepts into digital experiences.',
} as const;

export const TOOLKIT_CATEGORIES: ToolkitCategoryMeta[] = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend-db', label: 'Backend & Database' },
  { id: 'devtools', label: 'Development Tools' },
  { id: 'ai-creative', label: 'AI & Creative Tools' },
  { id: 'product', label: 'Product Development' },
];

export const TOOLKIT_NODES: ToolkitNode[] = [
  // PROGRAMMING (Outer & upper/lower balanced constellation)
  {
    id: 'c',
    name: 'C',
    category: 'programming',
    categoryLabel: 'Programming',
    icon: 'c',
    x: 10,
    y: 28,
    ring: 3,
    related: ['cpp', 'java'],
    note: 'Core procedural programming language for computer science fundamentals.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'programming',
    categoryLabel: 'Programming',
    icon: 'cpp',
    x: 12,
    y: 52,
    ring: 3,
    related: ['c', 'java', 'python'],
    note: 'Object-oriented and problem-solving language for algorithmic thinking.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    icon: 'python',
    x: 16,
    y: 74,
    ring: 3,
    related: ['ai', 'aistudio', 'cpp'],
    note: 'Versatile language widely explored alongside AI and scripting workflows.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'programming',
    categoryLabel: 'Programming',
    icon: 'java',
    x: 24,
    y: 16,
    ring: 3,
    related: ['c', 'cpp', 'mysql'],
    note: 'Structured object-oriented language for software development foundations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'programming',
    categoryLabel: 'Programming',
    icon: 'javascript',
    x: 34,
    y: 44,
    ring: 1,
    related: ['html', 'css', 'react', 'vscode'],
    note: 'Interactive scripting language powering modern web interfaces.',
  },

  // FRONTEND (Inner core cluster)
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend',
    icon: 'html',
    x: 42,
    y: 26,
    ring: 1,
    related: ['css', 'javascript', 'react', 'uiux'],
    note: 'Semantic document foundation for accessible web experiences.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    icon: 'css',
    x: 58,
    y: 26,
    ring: 1,
    related: ['html', 'javascript', 'react', 'uiux'],
    note: 'Visual styling, responsive grids, typography, and motion polish.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    icon: 'react',
    x: 50,
    y: 38,
    ring: 1,
    related: ['javascript', 'html', 'css', 'supabase', 'vercel', 'product'],
    note: 'Component-driven frontend library for interactive web applications.',
  },

  // BACKEND & DATABASE (Lower-mid & lower-right orbit)
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'backend-db',
    categoryLabel: 'Backend & Database',
    icon: 'supabase',
    x: 36,
    y: 66,
    ring: 2,
    related: ['mysql', 'react', 'vercel'],
    note: 'Backend-as-a-service and PostgreSQL-powered database platform.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'backend-db',
    categoryLabel: 'Backend & Database',
    icon: 'mysql',
    x: 52,
    y: 74,
    ring: 2,
    related: ['supabase', 'java', 'python'],
    note: 'Relational database system for structured data storage and querying.',
  },

  // DEVELOPMENT TOOLS (Right-upper & lower-center-right orbit)
  {
    id: 'git',
    name: 'Git',
    category: 'devtools',
    categoryLabel: 'Development Tools',
    icon: 'git',
    x: 70,
    y: 16,
    ring: 2,
    related: ['github', 'vscode', 'vercel'],
    note: 'Distributed version control system for tracking project history.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'devtools',
    categoryLabel: 'Development Tools',
    icon: 'github',
    x: 84,
    y: 28,
    ring: 3,
    related: ['git', 'vercel', 'vscode'],
    note: 'Code hosting and collaboration hub for repositories and projects.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'devtools',
    categoryLabel: 'Development Tools',
    icon: 'vscode',
    x: 68,
    y: 62,
    ring: 2,
    related: ['git', 'github', 'javascript', 'react'],
    note: 'Primary code editor used for building and debugging projects.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'devtools',
    categoryLabel: 'Development Tools',
    icon: 'vercel',
    x: 84,
    y: 56,
    ring: 3,
    related: ['github', 'react', 'supabase', 'product'],
    note: 'Deployment platform hosting live portfolio projects on the web.',
  },

  // AI & CREATIVE TOOLS (Right & upper-mid arc)
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    category: 'ai-creative',
    categoryLabel: 'AI & Creative Tools',
    icon: 'aistudio',
    x: 80,
    y: 78,
    ring: 3,
    related: ['ai', 'antigravity', 'python'],
    note: 'AI prototyping workspace used to explore intelligent workflows.',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'ai-creative',
    categoryLabel: 'AI & Creative Tools',
    icon: 'antigravity',
    x: 65,
    y: 44,
    ring: 2,
    related: ['aistudio', 'ai', 'product'],
    note: 'AI-assisted development tool explored during creative prototyping.',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'ai-creative',
    categoryLabel: 'AI & Creative Tools',
    icon: 'ai',
    x: 28,
    y: 84,
    ring: 3,
    related: ['python', 'aistudio', 'antigravity'],
    note: 'Core domain of focus within B.Tech CSE (AI & ML) studies.',
  },
  {
    id: 'uiux',
    name: 'UI/UX Design',
    category: 'ai-creative',
    categoryLabel: 'AI & Creative Tools',
    icon: 'uiux',
    x: 28,
    y: 32,
    ring: 2,
    related: ['html', 'css', 'product'],
    note: 'Craft of typography, visual hierarchy, and intuitive interactions.',
  },

  // PRODUCT DEVELOPMENT (Lower core bridge)
  {
    id: 'product',
    name: 'Software Product Development',
    category: 'product',
    categoryLabel: 'Product Development',
    icon: 'product',
    x: 50,
    y: 59,
    ring: 1,
    related: ['react', 'uiux', 'vercel', 'antigravity'],
    note: 'Turning early concepts into practical, deployed digital products.',
  },
];

export interface ToolkitEdge {
  from: string;
  to: string;
}

/** Unique undirected constellation edge list computed strictly from related IDs */
export function buildToolkitEdges(): ToolkitEdge[] {
  const seen = new Set<string>();
  const edges: ToolkitEdge[] = [];

  for (const node of TOOLKIT_NODES) {
    for (const targetId of node.related) {
      const key = [node.id, targetId].sort().join('--');
      if (seen.has(key)) continue;
      if (TOOLKIT_NODES.some((n) => n.id === targetId)) {
        seen.add(key);
        edges.push({ from: node.id, to: targetId });
      }
    }
  }

  return edges;
}

export const TOOLKIT_EDGES: ToolkitEdge[] = buildToolkitEdges();
