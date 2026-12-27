import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Contact } from '../components/Contact';
import { FaqList } from '../components/FaqList';
import { contactFaqs, contactNextSteps, studioMeta } from '../data/guideContent';
import { usePageSeo } from '../hooks/usePageSeo';

export function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialEmail = searchParams.get('email') || '';
  const [service, setService] = useState(initialService);

  useEffect(() => {
    const paramService = searchParams.get('service') || '';
    if (paramService !== service) {
      setService(paramService);
    }
  }, [searchParams]);

  const handleServiceChange = (nextService: string) => {
    setService(nextService);
    const nextParams = new URLSearchParams(searchParams);
    if (nextService) {
      nextParams.set('service', nextService);
    } else {
      nextParams.delete('service');
    }
    setSearchParams(nextParams, { replace: true });
  };

  usePageSeo({
    title: 'Contact Us for a Free Consultation | Build Run Time',
    description:
      'Tell us about your project and get a reply within 24 hours. Email or WhatsApp Build Run Time for a free consultation and a clear quote.',
    canonicalPath: '/contact',
    breadcrumbName: 'Contact',
    faqs: contactFaqs,
  });

  return (
    <div className="page-shell">
      <Contact
        service={service}
        initialEmail={initialEmail}
        onServiceChange={handleServiceChange}
      />

      <section className="section home-band-border" aria-labelledby="next-steps-title">
        <div className="container-main">
          <div className="section-row">
            <div>
              <p className="eyebrow">
                {studioMeta.location} · {studioMeta.hours}
              </p>
              <h2 className="section-title" id="next-steps-title">
                What happens after you reach out<span>.</span>
              </h2>
            </div>
          </div>

          <div className="directory-grid">
            {contactNextSteps.map((step, idx) => (
              <div key={step.title} className="directory-card">
                <span className="directory-eyebrow">0{idx + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqList
        id="contact-faq-title"
        eyebrow="Quick Answers"
        title="Before you send a brief"
        items={contactFaqs}
        ctaTo=""
        ctaLabel=""
      />
    </div>
  );
}
