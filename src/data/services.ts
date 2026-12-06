export type ServiceIconName =
  | 'globe'
  | 'layers'
  | 'smartphone'
  | 'figma'
  | 'palette'
  | 'award'
  | 'film'
  | 'terminal'
  | 'workflow';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  icon: ServiceIconName;
}

export const services: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortDesc:
      'High-converting corporate sites, landing pages, and CMS platforms engineered for speed, accessibility, and search visibility.',
    highlights: ['SEO Architecture', 'Core Web Vitals', 'Responsive UI'],
    icon: 'globe',
  },
  {
    id: 'full-stack-web',
    title: 'Full-Stack Web Development',
    shortDesc:
      'Scalable web applications, SaaS dashboards, and secure REST/GraphQL backends built to handle real business growth.',
    highlights: ['React & Next.js', 'APIs & Databases', 'Cloud Deployment'],
    icon: 'layers',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDesc:
      'Native-feel iOS and Android apps with smooth gestures, offline resilience, and seamless backend synchronization.',
    highlights: ['iOS & Android', 'Cross-Platform', 'App Store Ready'],
    icon: 'smartphone',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc:
      'Research-backed user flows, wireframes, and interactive design systems that make complex products effortless to use.',
    highlights: ['Design Systems', 'Prototyping', 'User Journeys'],
    icon: 'figma',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    shortDesc:
      'Cohesive marketing creatives, pitch decks, social campaigns, and print-ready visuals crafted with commercial clarity.',
    highlights: ['Social Campaigns', 'Pitch Decks', 'Marketing Assets'],
    icon: 'palette',
  },
  {
    id: 'logo-brand-identity',
    title: 'Logo and Brand Identity Design',
    shortDesc:
      'Distinctive wordmarks, visual guidelines, typography systems, and brand kits built to stand out and scale consistently.',
    highlights: ['Logo Systems', 'Brand Guidelines', 'Visual Language'],
    icon: 'award',
  },
  {
    id: 'video-motion-graphics',
    title: 'Video Editing and Motion Graphics',
    shortDesc:
      'Dynamic product explainers, UI motion reels, and crisp post-production edits that capture attention in seconds.',
    highlights: ['Product Reels', '2D Motion', 'Post-Production'],
    icon: 'film',
  },
  {
    id: 'software-development',
    title: 'Software Development',
    shortDesc:
      'Custom desktop, cloud, and internal business software tailored around your exact operational workflows and security rules.',
    highlights: ['Custom Systems', 'Clean Architecture', 'Long-Term Support'],
    icon: 'terminal',
  },
  {
    id: 'digital-solutions-automation',
    title: 'Digital Solutions and Automation',
    shortDesc:
      'CRM pipelines, API integrations, AI-assisted workflows, and automated reporting that eliminate manual bottlenecks.',
    highlights: ['API Integrations', 'Workflow Bots', 'Process Ops'],
    icon: 'workflow',
  },
];
