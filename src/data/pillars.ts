export interface StudioPillar {
  title: string;
  detail: string;
}

export const whyChooseUsPillars: readonly StudioPillar[] = [
  {
    title: 'Creative Thinking',
    detail: 'Original visual direction and product positioning tailored to stand apart in crowded markets.',
  },
  {
    title: 'Modern Technology',
    detail: 'Clean React, TypeScript, cloud-native APIs, and mobile stacks engineered for long-term maintainability.',
  },
  {
    title: 'Quality Development',
    detail: 'Strict code hygiene, accessibility compliance, and performance tuning down to Core Web Vitals.',
  },
  {
    title: 'User-Focused Design',
    detail: 'Every layout and interaction is shaped around clarity, trust, and frictionless user journeys.',
  },
  {
    title: 'Reliable Support',
    detail: 'Direct communication with builders—no hand-off black holes or endless account layers.',
  },
  {
    title: 'On-Time Delivery',
    detail: 'Clear weekly milestones and transparent scopes so launches happen on schedule.',
  },
];

export const agencyDisciplines = [
  {
    label: 'Engineering & Software',
    summary: 'Marketing sites, full-stack web apps, mobile apps, and custom internal software built for speed.',
  },
  {
    label: 'Brand, UI/UX & Motion',
    summary: 'Interface design systems, logos, brand identities, graphic design, and motion graphics.',
  },
  {
    label: 'Digital Solutions & Automation',
    summary: 'Lead routing, CRM integrations, workflow automation, and reliable post-launch support.',
  },
] as const;
