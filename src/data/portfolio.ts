import type { ServiceId } from './services';

export const portfolioCategories = ['All', 'Websites', 'Mobile apps', 'Branding', 'Motion'] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];

export interface PortfolioProject {
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  service: ServiceId;
  scope: string;
  summary: string;
  imageUrl: string;
  alt: string;
  projectUrl?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: 'Velora',
    category: 'Websites',
    service: 'full-stack-web',
    scope: 'Analytics platform',
    summary: 'A dashboard for tracking subscription revenue. The team can compare monthly growth with customer churn, then dig into the figures behind each trend.',
    imageUrl: '/images/velora.webp',
    alt: 'Dark desktop dashboard with a purple revenue chart',
  },
  {
    title: 'Kinetix Pay',
    category: 'Mobile apps',
    service: 'mobile-app-development',
    scope: 'Mobile wallet',
    summary: 'A mobile wallet that puts balance, transfers, and recent purchases on one screen. A monthly spending view breaks down where the money went.',
    imageUrl: '/images/wallet.webp',
    alt: 'A mobile wallet and spending chart on two phones',
  },
  {
    title: 'ApexGrid',
    category: 'Branding',
    service: 'logo-brand-identity',
    scope: 'Brand identity',
    summary: 'A visual identity for a clean energy startup. The angular mountain mark pairs with a forest palette and contour lines across the website, stationery, and pitch deck.',
    imageUrl: '/images/apexgrid.webp',
    alt: 'White geometric mountain logo over forested peaks',
  },
  {
    title: 'Meridian',
    category: 'Websites',
    service: 'website-development',
    scope: 'E-commerce website',
    summary: 'A furniture store built around room photography. Customers can browse a collection, compare finishes, and choose a piece without losing sight of the room it fits into.',
    imageUrl: '/images/meridian.webp',
    alt: 'Furniture store homepage with an amber lounge chair',
  },
  {
    title: 'PulseFlow',
    category: 'Motion',
    service: 'video-motion-graphics',
    scope: 'Launch film concept',
    summary: 'A motion concept for a product launch. A continuous loop of glass and chrome leads into a series of feature reveals, with shorter edits for social posts.',
    imageUrl: '/images/pulseflow.webp',
    alt: 'PulseFlow title over colorful looping glass shapes',
  },
  {
    title: 'Stratos Summit',
    category: 'Branding',
    service: 'graphic-design',
    scope: 'Event graphics',
    summary: 'A conference identity that carries from event badges to the main stage. Bold stripes and contrasting colors help attendees spot speakers and find their way around.',
    imageUrl: '/images/stratos.webp',
    alt: 'Black and orange conference badges for Stratos Summit',
  },
];
