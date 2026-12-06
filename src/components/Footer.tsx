import { Mail, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { services } from '../data/services';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const socialIcons: Record<'linkedin' | 'github' | 'instagram' | 'twitter', ReactNode> = {
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

export function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (Pure white background keeps uploaded logo crisp & untouched) */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-block" aria-label={`${siteConfig.companyName} top`}>
              <img
                src={siteConfig.logoPath}
                alt={siteConfig.logoAlt}
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
              Build Run Time is an IT and digital creative agency partnering with businesses,
              startups, and individuals to engineer high-impact websites, apps, designs, and
              automation.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex items-center gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#2F4259] transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:text-[#0D9488]"
                >
                  {socialIcons[social.handle]}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-[#1A1E4E] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#475569] transition-colors hover:text-[#0D9488]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-[#1A1E4E] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-sm text-[#475569] transition-colors hover:text-[#0D9488]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-[#1A1E4E] uppercase">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#475569]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#0D9488]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#0D9488]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>WhatsApp ({siteConfig.phoneDisplay})</span>
              </a>
              <p className="pt-1 text-xs text-[#64748B]">{siteConfig.location}</p>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-[#64748B] sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#2F4259]">
            Designed &amp; Engineered by {siteConfig.companyName}
          </p>
        </div>
      </div>
    </footer>
  );
}
