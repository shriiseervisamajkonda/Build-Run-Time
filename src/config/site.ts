function normalizeApiRoot(raw?: string): string {
  return (raw || '')
    .trim()
    .replace(/\/api\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

const apiRoot = normalizeApiRoot(import.meta.env.VITE_API_URL);

export const siteConfig = {
  companyName: 'Build Run Time',
  siteUrl:
    import.meta.env.VITE_SITE_URL ||
    'https://buildruntimes.vercel.app',
  logoMarkPath: '/images/logo-mark.png',
  heroVisualPath: '',
  ogImagePath: '/images/og-cover.jpg',

  // Verify the inbox before launch. Leave the WhatsApp number blank to hide that channel.
  email: 'hello@buildruntime.com',
  whatsappNumber: '', // Digits only, including country code

  // Code appends /api/v1/public/* onto the base VITE_API_URL from env; empty falls back to email draft.
  formEndpoint: apiRoot ? `${apiRoot}/api/v1/public/inquiries` : '',
  siteContentEndpoint: apiRoot ? `${apiRoot}/api/v1/public/site-content` : '',

  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Process', href: '/process' },
  ],
} as const;

export function buildWhatsAppUrl(message = "Hi Build Run Time! I'd like to discuss a project.") {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
