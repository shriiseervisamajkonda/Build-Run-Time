import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Services } from '../components/Services';
import { addonServices, serviceDeliveryDetails } from '../data/guideContent';
import { usePageSeo } from '../hooks/usePageSeo';

export function ServicesPage() {
  usePageSeo({
    title: 'Services: Web, App, Design, Video & AI | Build Run Time',
    description:
      'Website development, app development, UI/UX, graphic design, video production, AI solutions and maintenance, all from one team. See what we offer.',
    canonicalPath: '/services',
    breadcrumbName: 'Services',
  });

  return (
    <div className="page-shell">
      <Services showAll />

      <section className="section home-band-border" aria-labelledby="specs-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">Scope &amp; Timelines</p>
              <h2 className="section-title" id="specs-title">
                What goes into each discipline<span>.</span>
              </h2>
            </div>
            <Link className="text-link" to="/pricing">
              View packages <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="specs-grid">
            {serviceDeliveryDetails.map((spec) => (
              <div key={spec.name} className="spec-card">
                <h3>{spec.name}</h3>
                <p className="spec-best">{spec.bestFor}</p>
                <p className="spec-meta">
                  <strong>Stack:</strong> {spec.tech}
                </p>
                <p className="spec-meta">
                  <strong>Typical timeline:</strong> {spec.timeline}
                </p>
                <ul className="check-list mt-4">
                  {spec.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-band-border" aria-labelledby="addons-services-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">Popular Add-Ons</p>
              <h2 className="section-title" id="addons-services-title">
                Add these to any build<span>.</span>
              </h2>
            </div>
          </div>
          <div className="directory-grid">
            {addonServices.map((addon) => (
              <Link
                key={addon.title}
                to={`/contact?service=${encodeURIComponent(addon.serviceId)}`}
                className="directory-card"
              >
                <ArrowUpRight className="service-arrow" size={20} />
                <h3>{addon.title}</h3>
                <p>{addon.detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main page-cta-band" aria-label="Project inquiry">
        <div>
          <p className="eyebrow">Custom Scope</p>
          <h2>Not sure which combination fits best?</h2>
          <p>
            Tell us your goal and we’ll recommend the leanest architecture, timeline, and package.
          </p>
        </div>
        <div className="cta-actions">
          <Link className="button button-primary" to="/contact">
            Discuss your project <ArrowUpRight size={18} />
          </Link>
          <Link className="button button-outline" to="/pricing">
            See pricing tiers
          </Link>
        </div>
      </section>
    </div>
  );
}
