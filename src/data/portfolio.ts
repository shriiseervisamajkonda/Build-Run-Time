export type PortfolioCategory =
  | 'All'
  | 'Websites'
  | 'Mobile Apps'
  | 'Branding & Graphic'
  | 'Video & Motion';

export type PortfolioVisualVariant =
  | 'web-saas'
  | 'web-commerce'
  | 'mobile-fintech'
  | 'branding-identity'
  | 'graphic-campaign'
  | 'video-reel';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  client: string;
  year: string;
  summary: string;
  impact: string;
  tags: string[];
  /**
   * HOW TO REPLACE WITH REAL SCREENSHOTS:
   * 1. Place your project screenshot/cover inside `public/images/portfolio/`
   * 2. Set `imageUrl: '/images/portfolio/your-file.png'`
   * When `imageUrl` is omitted, a crisp custom agency mockup renders automatically.
   */
  imageUrl?: string;
  /** Optional live project URL or video reel link */
  projectUrl?: string;
  visualVariant: PortfolioVisualVariant;
}

export const portfolioCategories: PortfolioCategory[] = [
  'All',
  'Websites',
  'Mobile Apps',
  'Branding & Graphic',
  'Video & Motion',
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'velora-cloud-saas',
    title: 'Velora Cloud Analytics Platform',
    category: 'Websites',
    client: 'Velora Systems',
    year: '2026',
    summary:
      'Full-stack B2B SaaS marketing site and real-time telemetry dashboard engineered for sub-second navigation and crisp data legibility.',
    impact: '+44% demo conversion rate within 60 days of launch',
    tags: ['Full-Stack Web', 'React & TypeScript', 'UI/UX Design'],
    visualVariant: 'web-saas',
  },
  {
    id: 'kinetix-pay-mobile',
    title: 'Kinetix Pay Mobile Wallet',
    category: 'Mobile Apps',
    client: 'Kinetix FinTech',
    year: '2026',
    summary:
      'Cross-platform iOS and Android banking companion featuring biometric sign-in, instant transfers, and real-time spend categorization.',
    impact: '4.9★ store rating across 25k+ active monthly users',
    tags: ['Mobile App', 'Design System', 'API Integration'],
    visualVariant: 'mobile-fintech',
  },
  {
    id: 'nordic-atelier-brand',
    title: 'ApexGrid Identity & Visual System',
    category: 'Branding & Graphic',
    client: 'ApexGrid Energy',
    year: '2026',
    summary:
      'Complete logo architecture, geometric mark system, typography pairing, and enterprise pitch deck suite for a clean-tech startup.',
    impact: 'Unified brand rollout across 12+ digital & print touchpoints',
    tags: ['Logo & Brand Identity', 'Graphic Design', 'Brand Book'],
    visualVariant: 'branding-identity',
  },
  {
    id: 'meridian-commerce-web',
    title: 'Meridian Direct Flagship Storefront',
    category: 'Websites',
    client: 'Meridian Living',
    year: '2025',
    summary:
      'Custom high-speed e-commerce experience with interactive product configurator, headless CMS, and automated order notifications.',
    impact: '99 Lighthouse Performance score & 2.1x faster checkout',
    tags: ['Website Development', 'E-Commerce', 'Automation'],
    visualVariant: 'web-commerce',
  },
  {
    id: 'pulseflow-launch-reel',
    title: 'PulseFlow Product Launch Motion Reel',
    category: 'Video & Motion',
    client: 'PulseFlow AI',
    year: '2026',
    summary:
      '60-second kinetic UI explainer video and modular social cutdowns blending 3D-inspired screen choreography with crisp sound design.',
    impact: '320k+ organic launch views across LinkedIn and YouTube',
    tags: ['Motion Graphics', 'Video Editing', 'Product Launch'],
    visualVariant: 'video-reel',
  },
  {
    id: 'stratos-campaign-kit',
    title: 'Stratos Summit Campaign Graphics',
    category: 'Branding & Graphic',
    client: 'Stratos Tech Summit',
    year: '2025',
    summary:
      'Modular social media asset kit, keynote presentation templates, and speaker badge layouts built for rapid multi-channel publishing.',
    impact: '140+ reusable brand assets delivered in 2 weeks',
    tags: ['Graphic Design', 'Keynote Decks', 'Social Kit'],
    visualVariant: 'graphic-campaign',
  },
];
