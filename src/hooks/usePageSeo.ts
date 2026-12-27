import { useEffect } from 'react';
import { siteConfig } from '../config/site';

export interface FaqItem {
  question: string;
  answer: string;
}

interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  breadcrumbName?: string;
  faqs?: readonly FaqItem[];
}

/**
 * Keeps document title, meta description, social preview tags, canonical URL,
 * and route-scoped BreadcrumbList / FAQPage JSON-LD synchronized per page.
 */
export function usePageSeo({
  title,
  description,
  canonicalPath = '/',
  breadcrumbName,
  faqs,
}: PageSeoOptions) {
  useEffect(() => {
    const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
    const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${baseUrl}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.href = canonicalUrl;

    const graph: Record<string, unknown>[] = [];

    if (cleanPath !== '/' && breadcrumbName) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: breadcrumbName, item: canonicalUrl },
        ],
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    let script = document.querySelector<HTMLScriptElement>('script[data-route-schema="true"]');
    if (graph.length > 0) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-route-schema', 'true');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    } else if (script) {
      script.remove();
    }

    return () => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-route-schema="true"]');
      if (existing) existing.remove();
    };
  }, [title, description, canonicalPath, breadcrumbName, faqs]);
}
