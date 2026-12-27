import { Blog } from '../components/Blog';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export function BlogPage() {
  const { brand } = useSiteContent();

  usePageSeo({
    title: `Blog & Insights | ${brand.companyName}`,
    description:
      'Engineering guides, design system notes, and digital automation insights published by the Build Run Time studio team.',
    canonicalPath: '/blog',
    breadcrumbName: 'Blog',
  });

  return (
    <div className="page-shell">
      <Blog />
    </div>
  );
}
