import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Portfolio } from '../components/Portfolio';
import { usePageSeo } from '../hooks/usePageSeo';

export function WorkPage() {
  usePageSeo({
    title: 'Our Work and Projects | Build Run Time',
    description:
      'See projects built by Build Run Time: e-commerce stores, CRM systems, AI platforms, project management tools and more, built end to end.',
    canonicalPath: '/work',
    breadcrumbName: 'Work',
  });

  return (
    <div className="page-shell">
      <Portfolio />
      <section className="container-main page-cta-band" aria-label="Work inquiry">
        <div>
          <p className="eyebrow">Start Yours</p>
          <h2>Want your project here next?</h2>
          <p>
            Every build starts as a focused conversation. Tell us what you want to launch and we’ll map out how to build it cleanly.
          </p>
        </div>
        <Link className="button button-primary" to="/contact">
          Start a project <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
