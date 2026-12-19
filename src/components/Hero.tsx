import { ArrowDown, ArrowUpRight, Mouse } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <img
        className="sky"
        src={siteConfig.heroVisualPath}
        width="1846"
        height="852"
        alt=""
        fetchPriority="high"
        decoding="sync"
      />
      <div className="container-main hero-inner">
        <div className="hero-copy">
          <p className="availability"><span />Available for new projects</p>
          <h1 id="hero-title">
            We build digital<br />
            <span>experiences.</span>
          </h1>
          <p className="hero-description">
            We design and develop websites, apps, and brand identities for startups and growing businesses.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Start a project <ArrowUpRight size={20} />
            </a>
            <a className="button button-outline" href="#work">
              View our work <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <a className="explore" href="#services">
          <Mouse size={19} strokeWidth={1.7} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
