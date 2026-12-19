import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/site';
import { services, type ServiceId } from '../data/services';
import { Brand } from './Brand';

const currentYear = new Date().getFullYear();

export function Footer({ onSelectService }: { onSelectService: (service: ServiceId) => void }) {
  return (
    <footer className="container-main">
      <div className="footer-links">
        <div>
          <Brand />
          <p>Design &amp; development studio</p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          {siteConfig.navLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          <a href="#contact">Contact</a>
        </nav>
        <nav aria-label="Start a project">
          <h3>Services</h3>
          <div className="footer-services">
            {services.map(({ id, title }) => (
              <a href="#contact" key={id} onClick={() => onSelectService(id)}>{title}</a>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-base">
        <p>© {currentYear} {siteConfig.companyName}</p>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
