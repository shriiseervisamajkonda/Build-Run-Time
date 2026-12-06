export type ReasonIconName =
  | 'sparkles'
  | 'cpu'
  | 'shield'
  | 'users'
  | 'headphones'
  | 'clock';

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: ReasonIconName;
}

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'creative-thinking',
    title: 'Creative Thinking',
    description:
      'Original visual storytelling and product strategy tailored to your market—never recycled templates.',
    icon: 'sparkles',
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description:
      'Battle-tested frameworks, edge-ready architectures, and clean codebases built for tomorrow’s scale.',
    icon: 'cpu',
  },
  {
    id: 'quality-development',
    title: 'Quality Development',
    description:
      'Strict engineering standards, modular components, automated checks, and security-first implementation.',
    icon: 'shield',
  },
  {
    id: 'user-focused-design',
    title: 'User-Focused Design',
    description:
      'Every screen, micro-interaction, and call-to-action is designed around real user clarity and conversion.',
    icon: 'users',
  },
  {
    id: 'reliable-support',
    title: 'Reliable Support',
    description:
      'Transparent communication, post-launch maintenance, and fast troubleshooting whenever you need us.',
    icon: 'headphones',
  },
  {
    id: 'on-time-delivery',
    title: 'On-Time Delivery',
    description:
      'Milestone-driven sprints with predictable timelines so your launch dates stay intact.',
    icon: 'clock',
  },
];
