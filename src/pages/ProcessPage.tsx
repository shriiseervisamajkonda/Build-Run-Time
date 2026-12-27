import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Process } from '../components/Process';
import {
  extendedProcessSteps,
  studioMeta,
  typicalTimelines,
  whatWeNeedFromYou,
} from '../data/guideContent';
import { usePageSeo } from '../hooks/usePageSeo';

export function ProcessPage() {
  usePageSeo({
    title: 'How We Work: Our Project Process | Build Run Time',
    description:
      'From discovery to launch and support, see our clear project process, typical timelines, and what we need from you to build your website or app.',
    canonicalPath: '/process',
    breadcrumbName: 'Process',
  });

  return (
    <div className="page-shell">
      <Process />

      <section className="section home-band-border" aria-labelledby="detailed-stages-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">Stage Outcomes</p>
              <h2 className="section-title" id="detailed-stages-title">
                What you receive at every stage<span>.</span>
              </h2>
            </div>
            <Link className="text-link" to="/pricing">
              See project packages <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="directory-grid">
            {extendedProcessSteps.map((step, idx) => (
              <div key={step.title} className="directory-card">
                <span className="directory-eyebrow">0{idx + 1} · {step.title}</span>
                <p className="mt-0 text-[#1f314d]">{step.detail}</p>
                <p className="mt-3 font-medium text-[#008694]">Outcome: {step.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-band-border" aria-labelledby="timelines-title">
        <div className="container-main grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="eyebrow">Typical Timelines</p>
            <h2 className="section-title" id="timelines-title">
              Built on schedule<span>.</span>
            </h2>
            <div className="timeline-table mt-6">
              {typicalTimelines.map(({ scope, duration }) => (
                <div key={scope} className="timeline-row">
                  <span>{scope}</span>
                  <strong>{duration}</strong>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Fast Kickoff</p>
            <h2 className="section-title">
              What we need from you<span>.</span>
            </h2>
            <div className="included-panel mt-6">
              <ul className="check-list">
                {whatWeNeedFromYou.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] text-[#5b697c]">
                Direct updates during {studioMeta.hours} ({studioMeta.location}).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main page-cta-band" aria-label="Kickoff call to action">
        <div>
          <p className="eyebrow">Ready for Step 01?</p>
          <h2>Start with a focused discovery conversation.</h2>
          <p>
            Bring your rough concept or technical spec—we’ll map the architecture, timeline, and budget cleanly.
          </p>
        </div>
        <Link className="button button-primary" to="/contact">
          Book discovery <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
