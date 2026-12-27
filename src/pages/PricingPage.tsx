import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaqList } from '../components/FaqList';
import {
  addonServices,
  includedInEveryProject,
  pricingFaqs,
  pricingPlans,
  quoteProcessSteps,
} from '../data/guideContent';
import { usePageSeo } from '../hooks/usePageSeo';

export function PricingPage() {
  usePageSeo({
    title: 'Pricing and Packages | Build Run Time',
    description:
      'Simple starting packages for websites, apps and design. See what is included in every plan, optional add-ons, how quotes work, and answers to common questions.',
    canonicalPath: '/pricing',
    breadcrumbName: 'Pricing',
    faqs: pricingFaqs,
  });

  return (
    <div className="page-shell">
      <section className="section container-main" aria-labelledby="pricing-title">
        <div className="section-row">
          <div>
            <p className="eyebrow">Packages & Quotes</p>
            <h1 className="section-title" id="pricing-title">
              Clear scopes, built around your goals<span>.</span>
            </h1>
          </div>
          <Link className="text-link" to="/contact">
            Request a custom quote <ArrowUpRight size={18} />
          </Link>
        </div>

        <p className="max-w-2xl text-[17px] leading-relaxed text-[#4f5f76]">
          Every project receives a written scope, fixed milestone schedule, and transparent quote before kickoff—with zero hidden extras.
        </p>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card${plan.featured ? ' pricing-card-featured' : ''}`}
            >
              <p className="directory-eyebrow">{plan.audience}</p>
              <div className="pricing-head">
                <h2>{plan.name}</h2>
                <span className="pricing-badge">{plan.priceLabel}</span>
              </div>
              <p className="pricing-summary">{plan.summary}</p>
              <ul className="check-list">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={`/contact?service=${encodeURIComponent(plan.serviceId)}`}
                className={`button ${plan.featured ? 'button-primary' : 'button-outline'} mt-auto w-full justify-center`}
              >
                {plan.ctaText} <ArrowUpRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section home-band-border" aria-labelledby="included-pricing-title">
        <div className="container-main grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="eyebrow">Included by Default</p>
            <h2 className="section-title" id="included-pricing-title">
              Included in every plan<span>.</span>
            </h2>
            <ul className="check-list mt-6">
              {includedInEveryProject.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Transparent Billing</p>
            <h2 className="section-title">
              How our quotes work<span>.</span>
            </h2>
            <ol className="numbered-list mt-6">
              {quoteProcessSteps.map((step, idx) => (
                <li key={step}>
                  <span aria-hidden="true">0{idx + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section home-band-border" aria-labelledby="addons-pricing-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">Optional Extras</p>
              <h2 className="section-title" id="addons-pricing-title">
                Add-ons & extras<span>.</span>
              </h2>
            </div>
            <Link className="text-link" to="/services">
              Explore all services <ArrowUpRight size={18} />
            </Link>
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

      <FaqList
        id="pricing-faq-title"
        title="Pricing & quote questions"
        items={pricingFaqs}
        ctaLabel="Get an exact quote"
      />
    </div>
  );
}
