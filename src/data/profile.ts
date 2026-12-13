export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  identity: string;
  degree: string;
  department: string;
  university: string;
  location: string;
  headline: string;
  heroBio: string;
  tagline: string[];
  portraitUrl: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  availabilityLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE: ProfileConfig = {
  name: 'Tusar Mallick',
  monogram: 'T',
  identity: 'B.Tech Undergraduate Student',
  degree: 'Bachelor of Technology',
  department: 'Computer Science & Engineering (Core)',
  university: 'JIS University, Agarpara, Kolkata',
  location: 'Kolkata, West Bengal, India',
  headline: 'Aspiring Software Developer | Technology Enthusiast',
  heroBio:
    "I'm passionate about building digital experiences, exploring web development, software technologies and innovative product ideas.",
  tagline: ['Build', 'Learn', 'Innovate'],
  portraitUrl: '/src/assets/images/tusar_hero_portrait_1797187531185.jpg',
  email: 'mallicktusar2007@gmail.com',
  githubUrl: 'https://github.com/tusarmallick27',
  githubHandle: 'github.com/tusarmallick27',
  linkedinUrl: 'https://www.linkedin.com/in/tusar-mallick-07a149430',
  linkedinHandle: 'linkedin.com/in/tusar-mallick-07a149430',
  availabilityLabel: 'Available for Projects',
};

export interface SectionSlotMeta {
  id: string;
  kicker: string;
  description: string;
}

export const FOUNDATION_SECTION_SLOTS: SectionSlotMeta[] = [
  {
    id: 'projects',
    kicker: 'Selected Projects',
    description: 'Curated engineering case studies and live builds will be placed here.',
  },
  {
    id: 'about',
    kicker: 'Process & Tools',
    description: 'Workflow methodology, technical stack, and academic background at JIS University.',
  },
  {
    id: 'testimonials',
    kicker: 'Kind Words',
    description: 'Endorsements from mentors, peers, and collaborators.',
  },
  {
    id: 'contact',
    kicker: 'Contact',
    description: 'Direct communication channels and collaboration inquiry band.',
  },
];
