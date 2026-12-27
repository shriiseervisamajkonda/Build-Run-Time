import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';

export function About() {
  const { about } = useSiteContent();

  return (
    <section id="about" className="section container-main grid gap-7 md:grid-cols-2 md:gap-16" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">{about.eyebrow}</p>
        <h2 className="section-title" id="about-title">
          {about.titleLead}<br /> {about.titleAccent}<span>.</span>
        </h2>
      </div>
      <div className="about-copy" id="why-us">
        {about.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
        <Link className="text-link" to="/contact">{about.ctaText} <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}
