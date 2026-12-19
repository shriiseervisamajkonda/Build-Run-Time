export const siteConfig = {
  companyName: 'Build Run Time',
  logoMarkPath: '/images/logo-mark.png',
  heroVisualPath: '/images/orbit.webp',

  // Verify the inbox before launch. Leave the WhatsApp number blank to hide that channel.
  email: 'hello@buildruntime.com',
  whatsappNumber: '', // Digits only, including country code
  // Optional JSON POST destination. Otherwise the inquiry opens as an email draft.
  formEndpoint: '',

  navLinks: [
    { label: 'Home', href: '#top' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
  ],
} as const;

export function buildWhatsAppUrl(message = "Hi Build Run Time! I'd like to discuss a project.") {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
