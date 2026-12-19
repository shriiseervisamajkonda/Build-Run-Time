export const services = [
  {
    id: 'website-development',
    title: 'Web development',
    description: 'Fast, responsive websites, landing pages, and online stores that are easy to update.',
    icon: '0% 0%',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile app development',
    description: 'iOS and Android apps, from the first prototype to the version you publish.',
    icon: '50% 0%',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX design',
    description: 'User flows, interactive prototypes, and design systems that make your product easier to use.',
    icon: '100% 0%',
  },
  {
    id: 'logo-brand-identity',
    title: 'Brand identity',
    description: 'Logos, color palettes, typography, and brand guidelines for a consistent look.',
    icon: '0% 50%',
  },
  {
    id: 'video-motion-graphics',
    title: 'Video & motion',
    description: 'Product demos, short videos, and motion graphics for launches and social channels.',
    icon: '50% 50%',
  },
  {
    id: 'digital-solutions-automation',
    title: 'Automation',
    description: 'Connected tools that handle repetitive work like lead routing, reports, and reminders.',
    icon: '100% 50%',
  },
  {
    id: 'full-stack-web',
    title: 'Full-stack web apps',
    description: 'Customer portals, dashboards, and subscription products with custom APIs and databases.',
    icon: '0% 100%',
  },
  {
    id: 'graphic-design',
    title: 'Graphic design',
    description: 'Pitch decks, campaign graphics, and social templates your team can keep using.',
    icon: '50% 100%',
  },
  {
    id: 'software-development',
    title: 'Custom software',
    description: 'Internal tools and desktop software built around how your team works.',
    icon: '100% 100%',
  },
] as const;

export type ServiceId = (typeof services)[number]['id'];
