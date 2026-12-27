import type { FaqItem } from '../hooks/usePageSeo';

export const studioMeta = {
  tagline: 'Build. Run. Grow.',
  location: 'Gujarat, India',
  hours: 'Mon to Sat, 10 AM to 7 PM IST',
  responseSla: 'Reply within 24 hours',
  founder: {
    name: 'Chirag Bhayal',
    role: 'Founder, Full-Stack Developer and Designer',
  },
} as const;

export const whoWeWorkWith = [
  {
    title: 'Startups',
    detail: 'Launch an idea fast with a reliable website, MVP web app, or mobile product without bloated agency costs.',
  },
  {
    title: 'Small & local businesses',
    detail: 'Show up professionally on Google Search, Maps, and mobile so local customers can discover and contact you effortlessly.',
  },
  {
    title: 'Online sellers & brands',
    detail: 'Scale with custom e-commerce storefronts, CRMs, order dashboards, and brand visuals that convert visitors.',
  },
  {
    title: 'Professionals & creators',
    detail: 'Present your portfolio, case studies, and video reels with clarity so high-value clients reach out directly.',
  },
] as const;

export const includedInEveryProject: readonly string[] = [
  'Mobile-friendly design that works across phones, tablets, and desktops',
  'Foundational technical SEO setup so search engines can index you properly',
  'Speed optimisation for fast loading and clean Core Web Vitals',
  'Working contact form and optional direct WhatsApp enquiry flow',
  'Secure hosting, SSL, and custom domain deployment assistance',
  'Full source code and design asset handover after completion',
  'Walkthrough training session so your team can manage updates easily',
  'Dedicated post-launch support window for smooth onboarding',
];

export const addonServices = [
  {
    title: 'Logo & brand kit',
    detail: 'Get a custom logo, colour palette, and typography tokens tailored to your new site.',
    serviceId: 'logo-brand-identity',
  },
  {
    title: 'Content writing',
    detail: 'Clear, structured page copy written in plain language for your customers and search engines.',
    serviceId: 'website-development',
  },
  {
    title: 'Product photos & videos',
    detail: 'Short-form explainers, product showcase edits, and branded motion graphics ready for web and social.',
    serviceId: 'video-motion-graphics',
  },
  {
    title: 'Google Business Profile setup',
    detail: 'Configure your verified agency or store presence on Google Maps and local search.',
    serviceId: 'digital-solutions-automation',
  },
  {
    title: 'Social media kit',
    detail: 'Reusable launch banners, announcement templates, and brand graphics for Instagram and LinkedIn.',
    serviceId: 'graphic-design',
  },
  {
    title: 'Monthly SEO',
    detail: 'Ongoing technical audits, new blog content, and search performance improvements.',
    serviceId: 'website-development',
  },
  {
    title: 'Monthly maintenance',
    detail: 'Regular backups, dependency security updates, uptime checks, and quick content tweaks.',
    serviceId: 'software-development',
  },
  {
    title: 'AI chatbot & automation',
    detail: 'Practical AI assistants and CRM workflows that answer enquiries and route leads 24/7.',
    serviceId: 'digital-solutions-automation',
  },
] as const;

export const serviceDeliveryDetails = [
  {
    name: 'Web & Full-Stack Development',
    bestFor: 'Businesses, online stores, and startups needing fast sites, portals, or MERN web apps.',
    tech: 'React, Next.js, TypeScript, Node.js, Express, MongoDB / SQLite, Tailwind CSS',
    timeline: 'Landing page: 3–7 days · Business site: 1–3 weeks · Web app / store: 3–8 weeks',
    deliverables: [
      'Business, corporate, and high-converting landing pages',
      'E-commerce storefronts with payments and order admin panels',
      'Custom dashboards, CRM suites, and REST APIs',
      'Technical SEO setup, caching headers, and SSL deployment',
    ],
  },
  {
    name: 'Mobile App Development',
    bestFor: 'Startups and teams launching customer-facing iOS and Android applications.',
    tech: 'Cross-platform mobile stacks, REST/WebSocket APIs, Push notifications',
    timeline: 'Simple app: 4–8 weeks · Full-stack app with admin backend: 8–16 weeks',
    deliverables: [
      'Cross-platform Android and iOS builds from one clean codebase',
      'Secure user authentication, wallets, and real-time updates',
      'Admin panel for managing users, content, and orders',
      'Play Store and App Store release preparation',
    ],
  },
  {
    name: 'UI/UX, Brand & Graphic Design',
    bestFor: 'New brands and SaaS products wanting one cohesive visual language from logo to UI.',
    tech: 'Figma, Design Systems, Brand Style Guides, Print & Social Kits',
    timeline: 'Logo: 3–7 days · Full brand identity: 1–2 weeks · App UI/UX: 2–4 weeks',
    deliverables: [
      'User flow mapping, wireframes, and clickable prototypes',
      'Production-ready Figma UI design systems',
      'Logos, typography, stationery, and pitch decks',
      'Brand guidelines and reusable social media kits',
    ],
  },
  {
    name: 'Video, Motion & AI Automation',
    bestFor: 'Teams accelerating product launches with motion graphics and AI-powered workflows.',
    tech: 'Motion Graphics, AI APIs, CRM Webhooks, Custom Automation',
    timeline: 'Reels: 2–4 days · Promo video: 1–2 weeks · AI automation: 1–4 weeks',
    deliverables: [
      'Launch films, explainer reels, and animated logo reveals',
      'AI chatbots, smart expense sorting, and BI insight dashboards',
      'Lead routing between website forms, CRM, and WhatsApp',
      'Ongoing maintenance plans and performance monitoring',
    ],
  },
] as const;

export const pricingPlans = [
  {
    name: 'Starter',
    audience: 'Small businesses & creators',
    priceLabel: 'Milestone Quote',
    summary: 'Everything needed to establish a fast, trustworthy web presence quickly.',
    serviceId: 'website-development',
    featured: false,
    features: [
      '3 to 5 responsive pages',
      'Mobile-first layout & fast assets',
      'Validated contact form & WhatsApp link',
      'Basic technical SEO & sitemap setup',
      'Domain & SSL deployment assistance',
    ],
    ctaText: 'Request Starter Quote',
  },
  {
    name: 'Business',
    audience: 'Growing brands & service teams',
    priceLabel: 'Tailored Package',
    summary: 'Custom design paired with a dynamic CMS or admin dashboard so your team stays in control.',
    serviceId: 'full-stack-web',
    featured: true,
    features: [
      '8 to 10 custom-designed pages',
      'Admin panel / CMS for live content & blog updates',
      'Full SEO schema, Open Graph & analytics wiring',
      'WhatsApp & lead-routing CRM integration',
      'Post-launch support and team walkthrough',
    ],
    ctaText: 'Request Business Quote',
  },
  {
    name: 'Custom',
    audience: 'Startups, apps & platforms',
    priceLabel: "Let's talk",
    summary: 'End-to-end engineering for SaaS platforms, mobile apps, multi-tenant CRMs, and AI tools.',
    serviceId: 'software-development',
    featured: false,
    features: [
      'Tailored product architecture & UI/UX design',
      'Full-stack web or cross-platform mobile build',
      'Payment, API, and AI workflow integrations',
      'Role-based security & automated testing',
      'Priority support and optional monthly retainer',
    ],
    ctaText: 'Scope Custom Project',
  },
] as const;

export const quoteProcessSteps: readonly string[] = [
  'Tell us your goals, reference examples, and target timeline.',
  'Receive a written proposal detailing scope, deliverables, milestones, and fixed pricing.',
  'Approve the milestone plan and kickoff schedule—no hidden extras.',
  'Review working previews at each stage until final deployment and source handover.',
];

export const extendedProcessSteps = [
  {
    title: 'Discovery',
    detail: 'We start with a call to understand your business, your customers, and what success looks like.',
    outcome: 'Clear scope alignment and all technical questions answered.',
  },
  {
    title: 'Strategy & planning',
    detail: 'We agree on pages or features, architecture, milestones, timeline, and written quote.',
    outcome: 'A concrete roadmap and fixed proposal before work begins.',
  },
  {
    title: 'Design',
    detail: 'We craft wireframes, visual direction, and UI mockups and iterate directly on your feedback.',
    outcome: 'Approved interfaces before production engineering begins.',
  },
  {
    title: 'Development',
    detail: 'We build frontend, backend, integrations, and CMS tools in stages with live preview links.',
    outcome: 'Regular milestone builds you can test as we go.',
  },
  {
    title: 'Testing',
    detail: 'We test across phones, tablets, and desktops for speed, security, SEO tags, and form validation.',
    outcome: 'A stable, responsive, production-hardened release candidate.',
  },
  {
    title: 'Launch & support',
    detail: 'We connect your domain, configure SSL, walk you through management, and stay available post-launch.',
    outcome: 'Live deployment, complete source handover, and ongoing care.',
  },
] as const;

export const whatWeNeedFromYou: readonly string[] = [
  'Your existing logo and brand colours, if you already have them',
  'Draft page text or key product photos (or let us help write and structure them)',
  'Two or three reference websites or apps whose clarity you admire',
  'One primary point of contact for timely stage reviews and approvals',
];

export const typicalTimelines = [
  { scope: 'Landing page', duration: '3 to 7 days' },
  { scope: 'Business website', duration: '1 to 3 weeks' },
  { scope: 'E-commerce store', duration: '3 to 6 weeks' },
  { scope: 'Web app or mobile app', duration: '6 to 16 weeks' },
  { scope: 'Logo & full brand kit', duration: '1 to 2 weeks' },
  { scope: 'Promo or explainer video', duration: '1 to 2 weeks' },
] as const;

export const aboutExtended = {
  story:
    'We began as a builders-first team shipping e-commerce stores, multi-tenant CRMs, and AI dashboards. Today Build Run Time brings software engineering, UI/UX, brand design, and video production together under one roof—so startups and growing businesses never have to stitch together disconnected freelancers.',
  mission: 'Help businesses grow by delivering high-quality digital products at fair terms, on time.',
  vision: 'Become a trusted long-term technology and creative partner for ambitious teams in India and worldwide.',
  commitments: [
    'A clear written quote and realistic timeline before development starts',
    'Direct plain-language updates with working preview links throughout the build',
    'Complete ownership of your source code, domain, and brand assets on completion',
    'Strict privacy and security for your business data and customer records',
  ],
} as const;

export const contactNextSteps = [
  { title: 'We read your brief', detail: 'We review your inquiry and reply directly within 24 hours.' },
  { title: 'Free consultation call', detail: 'A focused call or chat to clarify scope, stack, and timeline.' },
  { title: 'Clear written quote', detail: 'A transparent milestone proposal with pricing and deliverables.' },
  { title: 'Build in open stages', detail: 'Once approved, we share preview links cleanly at every milestone.' },
] as const;

export const homeFaqs: readonly FaqItem[] = [
  {
    question: 'How long will my website or app project take?',
    answer:
      'A focused landing page takes 3 to 7 days, a standard business website takes 1 to 3 weeks, and custom e-commerce or full-stack applications take 3 to 16 weeks depending on features. We confirm an exact timeline in your written quote before work starts.',
  },
  {
    question: 'Do you work with startups and growing small businesses?',
    answer:
      'Yes. We structure flexible milestone scopes specifically for startups, local businesses, online sellers, and creators in India and worldwide.',
  },
  {
    question: 'Will my website work properly on mobile devices?',
    answer:
      'Always. Every website and web application is designed mobile-first and verified across phones, tablets, and desktop screens.',
  },
  {
    question: 'Do you help with custom domain setup, hosting, and SSL?',
    answer:
      'Yes. We configure production deployment, HTTPS/SSL, security headers, and custom domain DNS connections as part of launch.',
  },
  {
    question: 'Do I own the source code and brand designs after completion?',
    answer:
      'Yes. After project completion, all source code repositories, design assets, and accounts belong to you with zero vendor lock-in.',
  },
  {
    question: 'Do you provide support and maintenance after launch?',
    answer:
      'Yes. Every launch includes an initial post-launch support window plus optional monthly maintenance, security checks, and SEO updates.',
  },
];

export const pricingFaqs: readonly FaqItem[] = [
  {
    question: 'How do payments and milestones work?',
    answer:
      'Projects follow clear milestone billing outlined upfront in your written quote so both scope and schedule remain predictable.',
  },
  {
    question: 'Can I see progress while you build?',
    answer:
      'Yes. You receive a live preview URL and regular milestone walkthroughs so you can test features and give feedback early.',
  },
  {
    question: 'What if I want additional features after design approval?',
    answer:
      'Small refinements are handled smoothly during review stages. Larger new modules are quoted clearly with any timeline impact before we start them.',
  },
  {
    question: 'Do you build both mobile apps and AI workflows?',
    answer:
      'Yes. Beyond websites, we build cross-platform mobile apps, custom CRMs, AI chatbots, and workflow automation integrated cleanly into your tools.',
  },
];

export const contactFaqs: readonly FaqItem[] = [
  {
    question: 'How fast do you respond to inquiries?',
    answer:
      'We review every brief carefully and reply within 24 hours during working hours (Mon to Sat, 10 AM to 7 PM IST).',
  },
  {
    question: 'Can you redesign and speed up my existing website?',
    answer:
      'Yes. We regularly modernize existing websites to improve mobile usability, loading speed, security headers, and search engine visibility.',
  },
  {
    question: 'What details help you prepare an accurate quote fastest?',
    answer:
      'Share what service you need, your target launch window, any reference sites you like, and whether you already have branding or copy ready.',
  },
  {
    question: 'Where is Build Run Time based and who do you serve?',
    answer:
      'Build Run Time is based in Gujarat, India and works remotely with startups, local brands, and growing teams across India and worldwide.',
  },
];
