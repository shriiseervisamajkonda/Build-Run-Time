import { ArrowRight, BarChart2, Layers, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { HeroShowcase } from './HeroShowcase';

const heroPillars = [
  { icon: Zap, label: 'Product strategy' },
  { icon: Layers, label: 'Design & build' },
  { icon: BarChart2, label: 'Launch & scale' },
] as const;

export function Hero() {
  const { brand, hero } = useSiteContent();
  const customImage = hero.imageUrl.trim();

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-main hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">A DIGITAL &amp; SOFTWARE DEVELOPMENT STUDIO</p>
          <h1>
            {hero.headlineLead}
            <br />
            {hero.headlineAccent}
          </h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">
              {hero.primaryCtaText} <ArrowRight size={17} />
            </Link>
            <Link className="button button-outline" to="/work">
              {hero.secondaryCtaText}
            </Link>
          </div>
          <ul className="hero-pillars" aria-label="Core studio focus">
            {heroPillars.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-stage">
          {customImage ? (
            <div className="hero-custom-frame">
              <img
                src={customImage}
                alt={`${brand.companyName} visual showcase`}
                width="1200"
                height="900"
                fetchPriority="high"
                loading="eager"
              />
            </div>
          ) : (
            <HeroShowcase />
          )}
        </div>
      </div>
    </section>
  );
}
