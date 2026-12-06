export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: "Understand the client's idea.",
    detail:
      'We audit your business goals, target audience, technical constraints, and competitive landscape to define measurable success criteria.',
  },
  {
    step: '02',
    title: 'Plan',
    summary: 'Prepare the strategy and design.',
    detail:
      'We map architecture, user flows, wireframes, visual direction, and sprint milestones so every stakeholder aligns before build starts.',
  },
  {
    step: '03',
    title: 'Build',
    summary: 'Develop and implement the solution.',
    detail:
      'Our engineers and designers craft clean, responsive code, polished creative assets, and automated workflows with continuous QA.',
  },
  {
    step: '04',
    title: 'Launch',
    summary: 'Deliver and support the final product.',
    detail:
      'We deploy seamlessly to production, verify performance and SEO readiness, train your team, and provide ongoing post-launch support.',
  },
];
