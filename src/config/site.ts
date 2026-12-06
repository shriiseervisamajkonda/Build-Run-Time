/**
 * Central agency configuration.
 * Update contact channels, social profiles, and optional form endpoint here.
 */
export const siteConfig = {
  companyName: 'Build Run Time',
  tagline: 'IT & Digital Creative Agency',
  logoPath: '/images/logo.png',
  logoAlt: 'Build Run Time official logo',
  logoMarkPath: '/images/logo-mark.png',
  logoMarkAlt: 'Build Run Time BR monogram mark',
  heroVisualPath: '/images/hero-tech-visual.jpg',
  heroVisualAlt: 'Minimal Build Run Time technology and creative studio visual',

  // Contact channels (replace with your production phone/email/handles)
  email: 'hello@buildruntime.com',
  phoneDisplay: '+91 98765 43210',
  whatsappNumber: '919876543210', // Digits only with country code for wa.me links
  whatsappPrefill:
    "Hi Build Run Time team! I'd like to discuss a digital project with you.",

  /**
   * Optional: Set a Web3Forms, Formspree, or custom backend POST URL to submit
   * leads directly from the Contact form without opening a mail/WhatsApp client.
   * Leave empty ('') to validate and offer one-click WhatsApp / Email handoff.
   */
  formEndpoint: '',

  location: 'Remote-First • Global Delivery',
  responseSla: 'Replies within 4 business hours',

  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'linkedin' as const },
    { label: 'GitHub', href: 'https://github.com', handle: 'github' as const },
    { label: 'Instagram', href: 'https://instagram.com', handle: 'instagram' as const },
    { label: 'X / Twitter', href: 'https://x.com', handle: 'twitter' as const },
  ],

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? siteConfig.whatsappPrefill);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
