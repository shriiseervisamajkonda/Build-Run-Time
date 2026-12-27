import { ArrowRight, CheckCircle2, Globe, Layers, Mail, PenTool, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export function HomePage() {
  const { seo, portfolioSection, contactSection } = useSiteContent();
  const [quickEmail, setQuickEmail] = useState('');
  const navigate = useNavigate();

  usePageSeo({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/',
  });

  const visibleProjects = portfolioSection.items.filter((item) => item.visible !== false);
  const firstWork = visibleProjects[0];
  const secondWork = visibleProjects[1];

  const handleQuickStart = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = quickEmail.trim();
    navigate(cleaned ? `/contact?email=${encodeURIComponent(cleaned)}` : '/contact');
  };

  return (
    <>
      <Hero />

      {/* 1. Selected Work — 2 Wide Light UI Mockups */}
      <section className="home-section container-main" aria-labelledby="home-work-title">
        <div className="home-head-split">
          <h2 className="home-h2" id="home-work-title">
            Selected work
          </h2>
          <p className="home-head-sub">
            A look at recent products we’ve designed and built with our partners.
          </p>
        </div>

        <div className="work-showcase-grid">
          <Link to="/work" className="work-showcase-card">
            <div className="work-frame tone-teal">
              <div className="mini-app">
                <div className="mini-app-top">
                  <span className="mini-logo-dot">
                    <i aria-hidden="true" /> {firstWork?.title || 'Platform Hub'}
                  </span>
                  <span className="mini-chip">Active Sprint</span>
                </div>
                <div className="mini-app-body">
                  <div className="mini-nav-col" aria-hidden="true">
                    <span className="on">Projects</span>
                    <span>Workflows</span>
                    <span>Team</span>
                    <span>Reports</span>
                  </div>
                  <div className="mini-main-col">
                    <div className="mini-main-bar">
                      <strong>Deliverables</strong>
                      <span>All active</span>
                    </div>
                    <div className="mini-progress-row">
                      <span>Website launch</span>
                      <div className="mini-track"><i style={{ width: '78%' }} /></div>
                      <b>78%</b>
                    </div>
                    <div className="mini-progress-row">
                      <span>Mobile app v2</span>
                      <div className="mini-track"><i style={{ width: '58%' }} /></div>
                      <b>58%</b>
                    </div>
                    <div className="mini-progress-row">
                      <span>Customer CRM</span>
                      <div className="mini-track"><i style={{ width: '92%' }} /></div>
                      <b>92%</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="work-showcase-meta">
              <div>
                <h3>{firstWork?.title || 'Client Operations & CRM'}</h3>
                <p>{firstWork?.scope || 'Multi-tenant product hub for fast-moving teams.'}</p>
              </div>
              <span className="work-link">
                View case study <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          <Link to="/work" className="work-showcase-card">
            <div className="work-frame tone-ice">
              <div className="mini-app">
                <div className="mini-app-top">
                  <span className="mini-logo-dot">
                    <i aria-hidden="true" /> {secondWork?.title || 'Analytics Suite'}
                  </span>
                  <span className="mini-chip">Live Data</span>
                </div>
                <div className="mini-app-analytics">
                  <div className="mini-chart-pane">
                    <p className="mini-chart-title">Growth velocity</p>
                    <svg viewBox="0 0 220 74" fill="none" className="w-full h-auto" aria-hidden="true">
                      <defs>
                        <linearGradient id="mini-curve-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#01b7be" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#01b7be" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 62 C36 58, 56 38, 92 44 C128 50, 152 18, 186 22 C202 24, 212 12, 220 8 L220 74 L0 74 Z"
                        fill="url(#mini-curve-fill)"
                      />
                      <path
                        d="M0 62 C36 58, 56 38, 92 44 C128 50, 152 18, 186 22 C202 24, 212 12, 220 8"
                        stroke="#0092a0"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="mini-kpi-stack">
                    <div className="mini-kpi">
                      <span>Conversion</span>
                      <strong>+28.4%</strong>
                    </div>
                    <div className="mini-kpi">
                      <span>Core Vitals</span>
                      <strong>99 / 100</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="work-showcase-meta">
              <div>
                <h3>{secondWork?.title || 'Mobile & Analytics Platform'}</h3>
                <p>{secondWork?.scope || 'Fast customer dashboards and responsive web apps.'}</p>
              </div>
              <span className="work-link">
                View case study <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 2. What We Do — 3-Column Bento Surface */}
      <section className="home-band-tint" aria-labelledby="home-whatwedo-title">
        <div className="container-main whatwedo-grid">
          <div className="whatwedo-intro">
            <h2 className="home-h2" id="home-whatwedo-title">
              What we do
            </h2>
            <p>
              End-to-end digital development for ambitious businesses, from first concept and brand design to scalable production launch.
            </p>
            <Link className="text-link mt-3" to="/pricing">
              Explore packages <ArrowRight size={16} />
            </Link>
          </div>

          <Link to="/services" className="whatwedo-card">
            <span className="whatwedo-icon" aria-hidden="true">
              <Layers size={20} />
            </span>
            <div>
              <h3>Product &amp; platform development</h3>
              <p>
                Custom websites, full-stack web apps, mobile apps, and AI workflows engineered for lasting speed.
              </p>
              <span className="work-link mt-4">
                Explore development <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          <Link to="/services" className="whatwedo-card">
            <span className="whatwedo-icon" aria-hidden="true">
              <PenTool size={20} />
            </span>
            <div>
              <h3>Brand identity, UI/UX &amp; video</h3>
              <p>
                Turn ideas into cohesive design systems, logos, promo videos, and clear customer journeys.
              </p>
              <span className="work-link mt-4">
                Explore strategy &amp; design <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Our Build Process — 3 Connected Visual Step Cards */}
      <section className="home-section container-main" aria-labelledby="home-process-title">
        <div className="home-head-split">
          <h2 className="home-h2" id="home-process-title">
            Our build process
          </h2>
          <p className="home-head-sub">
            A focused, collaborative approach that moves cleanly from rough idea to a product customers trust.
          </p>
        </div>

        <div className="process-visual-row">
          <Link to="/process" className="process-visual-card">
            <div className="process-scene tone-a">
              <div className="scene-card">
                <span className="scene-label">Discovery &amp; Scope</span>
                <div className="scene-nodes">
                  <span>Goals</span>
                  <ArrowRight size={12} />
                  <span>Sitemap</span>
                  <ArrowRight size={12} />
                  <span>Quote</span>
                </div>
              </div>
            </div>
            <div className="process-caption">
              <span className="step-num">1</span>
              <div>
                <h3>Define</h3>
                <p>Align on goals, users and clear outcomes.</p>
              </div>
            </div>
          </Link>

          <span className="process-connector" aria-hidden="true">
            <ArrowRight size={18} />
          </span>

          <Link to="/process" className="process-visual-card">
            <div className="process-scene tone-b">
              <div className="scene-card">
                <span className="scene-label">
                  <Sparkles size={12} /> Design &amp; Engineering
                </span>
                <div className="scene-bars">
                  <i style={{ width: '88%' }} />
                  <i style={{ width: '64%' }} />
                  <i style={{ width: '76%' }} />
                </div>
              </div>
            </div>
            <div className="process-caption">
              <span className="step-num">2</span>
              <div>
                <h3>Build</h3>
                <p>Design, develop and iterate together weekly.</p>
              </div>
            </div>
          </Link>

          <span className="process-connector" aria-hidden="true">
            <ArrowRight size={18} />
          </span>

          <Link to="/process" className="process-visual-card">
            <div className="process-scene tone-c">
              <div className="scene-card">
                <span className="scene-label">
                  <Globe size={12} /> Production Live
                </span>
                <div className="scene-live">
                  <CheckCircle2 size={15} />
                  <span>Domain · SSL · Support Ready</span>
                </div>
              </div>
            </div>
            <div className="process-caption">
              <span className="step-num">3</span>
              <div>
                <h3>Launch</h3>
                <p>Ship with confidence and grow continuously.</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Quick Email Start Banner */}
      <section className="container-main pb-16" aria-labelledby="home-cta-title">
        <div className="home-email-banner">
          <div>
            <h2 id="home-cta-title">Let’s build something together</h2>
            <p>{contactSection.subtitle} We’ll reply within 24 hours.</p>
          </div>
          <form className="banner-email-form" onSubmit={handleQuickStart}>
            <label htmlFor="home-quick-email" className="sr-only">
              Your email address
            </label>
            <div className="banner-input-wrap">
              <Mail size={16} aria-hidden="true" />
              <input
                id="home-quick-email"
                type="email"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                placeholder="Your email address"
              />
            </div>
            <button type="submit" className="button button-primary">
              Start a project <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
