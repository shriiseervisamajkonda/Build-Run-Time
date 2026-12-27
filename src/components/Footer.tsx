import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { studioMeta } from '../data/guideContent';
import { Brand } from './Brand';

const currentYear = new Date().getFullYear();

export function Footer() {
  const { brand, servicesSection } = useSiteContent();
  const visibleServices = servicesSection.items.filter((s) => s.visible !== false).slice(0, 4);

  return (
    <footer className="site-footer">
      <div className="container-main">
        <div className="footer-grid-5">
          <div className="footer-brand-col">
            <Brand />
            <p className="footer-brand-desc">{brand.tagline}</p>
          </div>

          <nav aria-label="Company links">
            <h3>COMPANY</h3>
            <Link to="/about">About</Link>
            <Link to="/work">Work</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/pricing">Pricing</Link>
          </nav>

          <nav aria-label="Services links">
            <h3>SERVICES</h3>
            {visibleServices.map(({ id, title }) => (
              <Link to={`/contact?service=${encodeURIComponent(id)}`} key={id}>
                {title}
              </Link>
            ))}
          </nav>

          <nav aria-label="Resources links">
            <h3>RESOURCES</h3>
            <Link to="/process">Process</Link>
            <Link to="/services">All services</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div>
            <h3>GET IN TOUCH</h3>
            <a className="footer-email-link" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>
            <p className="mt-2 text-xs text-[#647892]">{studioMeta.location}</p>
            <p className="mt-1 text-xs text-[#647892]">{studioMeta.hours}</p>
          </div>
        </div>

        <div className="footer-base">
          <p>© {currentYear} {brand.copyrightText}. All rights reserved.</p>
          <div className="footer-base-links">
            <Link to="/about">About</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Start a project</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
