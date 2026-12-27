import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { FaqItem } from '../hooks/usePageSeo';

interface FaqListProps {
  id?: string;
  eyebrow?: string;
  title: string;
  items: readonly FaqItem[];
  ctaTo?: string;
  ctaLabel?: string;
}

export function FaqList({
  id = 'faq-title',
  eyebrow = 'Common questions',
  title,
  items,
  ctaTo = '/contact',
  ctaLabel = 'Ask a question',
}: FaqListProps) {
  return (
    <section className="section home-band-border" aria-labelledby={id}>
      <div className="container-main faq-split">
        <div className="faq-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title" id={id}>
            {title}
            <span>.</span>
          </h2>
          <p className="faq-sub">
            Clear answers about timelines, ownership, launch support, and how we quote projects.
          </p>
          {ctaTo && ctaLabel && (
            <Link className="text-link mt-4" to={ctaTo}>
              {ctaLabel}
            </Link>
          )}
        </div>

        <div className="faq-list">
          {items.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary className="faq-summary">
                <span>{faq.question}</span>
                <ChevronDown className="faq-chevron" size={20} aria-hidden="true" />
              </summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
