import DOMPurify from 'dompurify';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { siteConfig } from '../config/site';
import { portfolioProjects } from '../data/portfolio';
import { processSteps } from '../data/process';
import { services } from '../data/services';

export interface DynamicServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  visible?: boolean;
}

export interface DynamicPortfolioItem {
  title: string;
  category: 'Websites' | 'Mobile apps' | 'Branding' | 'Motion';
  service: string;
  scope: string;
  summary: string;
  imageUrl: string;
  alt: string;
  projectUrl?: string;
  visible?: boolean;
}

export interface DynamicBlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImageUrl: string;
  coverAlt: string;
  excerpt: string;
  status: 'published' | 'draft';
  visible?: boolean;
  contentHtml: string;
}

export interface DynamicSiteContent {
  brand: {
    companyName: string;
    tagline: string;
    email: string;
    whatsappNumber: string;
    copyrightText: string;
  };
  seo: {
    title: string;
    description: string;
  };
  hero: {
    availabilityText: string;
    headlineLead: string;
    headlineAccent: string;
    description: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    exploreText: string;
    imageUrl: string;
  };
  about: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    paragraphs: string[];
    ctaText: string;
  };
  servicesSection: {
    title: string;
    expandLabel: string;
    collapseLabel: string;
    items: DynamicServiceItem[];
  };
  portfolioSection: {
    eyebrow: string;
    title: string;
    items: DynamicPortfolioItem[];
  };
  processSection: {
    title: string;
    steps: { title: string; detail: string }[];
  };
  blogSection: {
    eyebrow: string;
    title: string;
    items: DynamicBlogPost[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    submitLabel: string;
  };
}

export const defaultDynamicSiteContent: DynamicSiteContent = {
  brand: {
    companyName: siteConfig.companyName,
    tagline: 'Build. Run. Grow. — Design, development & digital creative agency',
    email: siteConfig.email,
    whatsappNumber: siteConfig.whatsappNumber,
    copyrightText: siteConfig.companyName,
  },
  seo: {
    title: 'Build Run Time | Web, App, Design & Video Agency in India',
    description:
      'Build Run Time is a digital agency in Gujarat, India. We build websites, mobile apps, brands, videos and AI solutions for startups and growing businesses.',
  },
  hero: {
    availabilityText: 'Available for new projects',
    headlineLead: 'We build digital',
    headlineAccent: 'experiences.',
    description:
      'We design and develop websites, apps, and brand identities for startups and growing businesses.',
    primaryCtaText: 'Start a project',
    secondaryCtaText: 'View our work',
    exploreText: 'Scroll to explore',
    imageUrl: siteConfig.heroVisualPath,
  },
  about: {
    eyebrow: 'About us',
    titleLead: 'One team, from',
    titleAccent: 'idea to launch',
    paragraphs: [
      'Build Run Time is an independent design and development studio. We work with founders, growing teams, and creators to bring their businesses online.',
      'Our designers and developers work together from the first sketch. You get one team to share feedback with, a working product to try before launch, and support as your business grows.',
    ],
    ctaText: 'Talk to our team',
  },
  servicesSection: {
    title: 'Our services',
    expandLabel: 'View all services',
    collapseLabel: 'Show fewer',
    items: services.map((s) => ({ ...s, visible: true })),
  },
  portfolioSection: {
    eyebrow: 'Concept portfolio',
    title: 'Selected work',
    items: portfolioProjects.map((p) => ({ ...p, visible: true })),
  },
  processSection: {
    title: 'Our process',
    steps: processSteps.map((s) => ({ ...s })),
  },
  blogSection: {
    eyebrow: 'Insights & Blog',
    title: 'Latest articles',
    items: [
      {
        id: 'scalable-web-architecture-startups',
        title: 'How Startups Can Ship Fast Websites Without Sacrificing Speed',
        slug: 'ship-fast-websites-without-sacrificing-speed',
        category: 'Engineering',
        author: 'Build Run Time Team',
        publishedAt: '2026-12-15',
        readTime: '4 min read',
        coverImageUrl: '/images/velora.webp',
        coverAlt: 'Clean analytics dashboard preview',
        excerpt:
          'Practical Core Web Vitals patterns we use across React, TypeScript, and static-first deployments to keep pages instant.',
        status: 'published',
        visible: true,
        contentHtml:
          '<h2>Why speed drives conversion</h2><p>Every extra second of load time quietly drops qualified leads. At <strong>Build Run Time</strong>, performance is engineered into the architecture before the first visual polish pass.</p><h3>Three habits we never skip</h3><ul><li><strong>Lean asset budgets:</strong> Compress hero media as WebP and preload above-the-fold LCP visuals.</li><li><strong>Zero layout shift:</strong> Always declare explicit width and height attributes on every image.</li><li><strong>Clean separation:</strong> Keep marketing pages static-fast while connecting forms and CMS data through lightweight APIs.</li></ul><blockquote><p>Fast software feels trustworthy before a user reads a single headline.</p></blockquote>',
      },
      {
        id: 'design-systems-consistent-brands',
        title: 'Building a Cohesive Brand & UI System From Day One',
        slug: 'building-cohesive-brand-ui-system',
        category: 'Design & UI/UX',
        author: 'Build Run Time Studio',
        publishedAt: '2026-12-10',
        readTime: '3 min read',
        coverImageUrl: '/images/apexgrid.webp',
        coverAlt: 'Minimal geometric brand identity showcase',
        excerpt:
          'How unifying typography, color tokens, and reusable components saves weeks across web, mobile, and pitch decks.',
        status: 'published',
        visible: true,
        contentHtml:
          '<h2>One visual language across every screen</h2><p>When startups hire separate vendors for logos, websites, and mobile apps, customers feel the mismatch immediately.</p><p>By defining shared spacing, color tokens, and component states early, your product scales consistently from landing page to production dashboard.</p>',
      },
      {
        id: 'workflow-automation-playbook',
        title: 'Automating Lead Routing & Client Onboarding in Small Teams',
        slug: 'automating-lead-routing-client-onboarding',
        category: 'Automation',
        author: 'Build Run Time Engineering',
        publishedAt: '2026-12-05',
        readTime: '5 min read',
        coverImageUrl: '/images/pulseflow.webp',
        coverAlt: 'Automation workflow motion graphic',
        excerpt:
          'Connect website contact forms directly to CRM pipelines, follow-up reminders, and invoice generation without manual spreadsheets.',
        status: 'published',
        visible: true,
        contentHtml:
          '<h2>Stop copying leads out of your inbox</h2><p>Manual lead tracking breaks the moment inquiries spike. Connecting your website form straight into a structured CRM pipeline ensures every inquiry gets an owner, a follow-up timer, and clean conversion tracking.</p>',
      },
    ],
  },
  contactSection: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    subtitle: 'Tell us what you’re working on and where you need a hand.',
    submitLabel: 'Continue to email',
  },
};

const SiteContentContext = createContext<DynamicSiteContent>(defaultDynamicSiteContent);

function resolveSiteContentUrl(): string {
  if (siteConfig.siteContentEndpoint) return siteConfig.siteContentEndpoint;
  const inquiryUrl = siteConfig.formEndpoint;
  if (inquiryUrl && inquiryUrl.includes('/api/v1/public/inquiries')) {
    return inquiryUrl.replace('/api/v1/public/inquiries', '/api/v1/public/site-content');
  }
  return '';
}

function sanitizePublicUrl(raw: unknown, { allowRelative = true } = {}): string {
  const value = String(raw || '').trim();
  if (!value) return '';
  if (allowRelative && value.startsWith('/') && !value.startsWith('//')) {
    return value;
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Reject unsafe protocols (javascript:, data:, vbscript:)
  }
  return '';
}

function sanitizeRemoteContent(
  prev: DynamicSiteContent,
  remote: Partial<DynamicSiteContent>,
): DynamicSiteContent {
  const rawHeroUrl = sanitizePublicUrl(remote.hero?.imageUrl, { allowRelative: true });
  const isLegacyHero =
    rawHeroUrl.endsWith('/orbit.webp') || rawHeroUrl.endsWith('/hero-tech-visual.jpg');
  const heroImageUrl = rawHeroUrl && !isLegacyHero ? rawHeroUrl : prev.hero.imageUrl;

  const portfolioItems = Array.isArray(remote.portfolioSection?.items)
    ? remote.portfolioSection.items.map((item) => ({
        ...item,
        imageUrl: sanitizePublicUrl(item.imageUrl, { allowRelative: true }) || '/images/velora.webp',
        projectUrl: sanitizePublicUrl(item.projectUrl, { allowRelative: false }),
      }))
    : prev.portfolioSection.items;

  const cleanEmail = String(remote.brand?.email || prev.brand.email).trim();
  const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)
    ? cleanEmail
    : prev.brand.email;

  const safeWhatsapp = String(remote.brand?.whatsappNumber ?? prev.brand.whatsappNumber).replace(
    /[^\d]/g,
    '',
  );

  const blogItems = Array.isArray(remote.blogSection?.items)
    ? remote.blogSection.items.map((post) => ({
        ...post,
        coverImageUrl:
          sanitizePublicUrl(post.coverImageUrl, { allowRelative: true }) || '/images/velora.webp',
        contentHtml: DOMPurify.sanitize(String(post.contentHtml || ''), {
          ALLOWED_TAGS: [
            'h1',
            'h2',
            'h3',
            'h4',
            'p',
            'br',
            'strong',
            'b',
            'em',
            'i',
            'u',
            's',
            'strike',
            'del',
            'blockquote',
            'pre',
            'code',
            'ul',
            'ol',
            'li',
            'hr',
            'a',
            'img',
            'table',
            'thead',
            'tbody',
            'tr',
            'th',
            'td',
            'span',
            'div',
          ],
          ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'style'],
          ALLOW_DATA_ATTR: false,
        }),
      }))
    : prev.blogSection.items;

  return {
    ...prev,
    ...remote,
    brand: {
      ...prev.brand,
      ...(remote.brand || {}),
      email: safeEmail,
      whatsappNumber: safeWhatsapp,
    },
    seo: { ...prev.seo, ...(remote.seo || {}) },
    hero: { ...prev.hero, ...(remote.hero || {}), imageUrl: heroImageUrl },
    about: { ...prev.about, ...(remote.about || {}) },
    servicesSection: { ...prev.servicesSection, ...(remote.servicesSection || {}) },
    portfolioSection: {
      ...prev.portfolioSection,
      ...(remote.portfolioSection || {}),
      items: portfolioItems,
    },
    processSection: { ...prev.processSection, ...(remote.processSection || {}) },
    blogSection: {
      ...prev.blogSection,
      ...(remote.blogSection || {}),
      items: blogItems,
    },
    contactSection: { ...prev.contactSection, ...(remote.contactSection || {}) },
  };
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<DynamicSiteContent>(defaultDynamicSiteContent);

  useEffect(() => {
    const url = resolveSiteContentUrl();
    if (!url) return;

    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8_000);

    fetch(url, { cache: 'no-store', signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        const remote = payload?.data?.content;
        if (!remote || cancelled) return;
        setContent((prev) => sanitizeRemoteContent(prev, remote));
      })
      .catch(() => {
        // Silently keep static defaults if CRM API is offline or times out
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
