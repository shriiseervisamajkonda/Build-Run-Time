import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { About } from '../components/About';
import { aboutExtended, studioMeta } from '../data/guideContent';
import { whyChooseUsPillars } from '../data/pillars';
import { usePageSeo } from '../hooks/usePageSeo';

export function AboutPage() {
  usePageSeo({
    title: 'About Us | Build Run Time Digital Agency',
    description:
      'Meet Build Run Time, a team of developers and designers building websites, apps, brands and videos for startups and small businesses across India.',
    canonicalPath: '/about',
    breadcrumbName: 'About',
  });

  return (
    <div className="page-shell">
      <About />

      <section className="section home-band-border" aria-labelledby="story-title">
        <div className="container-main grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="section-title" id="story-title">
              One brand, not stitched-together vendors<span>.</span>
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[#4f5f76]">{aboutExtended.story}</p>
            <div className="founder-card mt-6">
              <p className="directory-eyebrow">Studio Leadership · {studioMeta.location}</p>
              <h3>{studioMeta.founder.name}</h3>
              <p>{studioMeta.founder.role}</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="directory-card">
              <span className="directory-eyebrow">Mission</span>
              <h3>Clear value, shipped on time</h3>
              <p>{aboutExtended.mission}</p>
            </div>
            <div className="directory-card">
              <span className="directory-eyebrow">Vision</span>
              <h3>Long-term digital partners</h3>
              <p>{aboutExtended.vision}</p>
            </div>
            <div className="included-panel">
              <p className="directory-eyebrow">Our Commitments</p>
              <ul className="check-list">
                {aboutExtended.commitments.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-band-border" aria-labelledby="pillars-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">Why Choose Us</p>
              <h2 id="pillars-title" className="section-title">
                Built on craft &amp; accountability<span>.</span>
              </h2>
            </div>
            <Link className="text-link" to="/process">
              See how we deliver <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="directory-grid">
            {whyChooseUsPillars.map(({ title, detail }, idx) => (
              <div key={title} className="directory-card">
                <span className="directory-eyebrow">0{idx + 1}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
