import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { brand, blogSection } = useSiteContent();

  let decodedSlug = '';
  try {
    decodedSlug = decodeURIComponent(slug || '');
  } catch {
    decodedSlug = '';
  }
  const post = blogSection.items.find(
    (item) => item.status !== 'draft' && item.visible !== false && item.slug === decodedSlug,
  );

  usePageSeo({
    title: post ? `${post.title} | ${brand.companyName}` : `Article Not Found | ${brand.companyName}`,
    description: post?.excerpt || 'Read engineering and design insights from Build Run Time.',
    canonicalPath: post ? `/blog/${post.slug}` : '/blog',
  });

  if (!post) {
    return (
      <div className="page-shell">
        <section className="section container-main">
          <Link className="text-link" to="/blog">
            <ArrowLeft size={18} /> Back to all articles
          </Link>
          <h1 className="section-title mt-6">
            Article not found<span>.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[#5b697c]">
            This article may have been moved or unpublished. Explore our latest notes from the studio.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <article className="section container-main blog-article-page">
        <Link className="text-link" to="/blog">
          <ArrowLeft size={18} /> Back to all articles
        </Link>

        <header className="blog-dialog-header mt-6">
          <p className="eyebrow">
            {post.category} · {post.readTime} · {post.publishedAt}
          </p>
          <h1>{post.title}</h1>
          <p className="blog-dialog-author">Written by {post.author}</p>
        </header>

        {post.coverImageUrl && (
          <img
            src={post.coverImageUrl}
            alt={post.coverAlt || post.title}
            className="blog-article-cover"
            width="1020"
            height="560"
            decoding="async"
          />
        )}

        <div
          className="doc-prose blog-article-body"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <div className="page-cta-band mt-12">
          <div>
            <p className="eyebrow">Work with us</p>
            <h2>Want us to apply these systems to your product?</h2>
            <p>Tell us about your website, app, or automation roadmap and we’ll respond directly.</p>
          </div>
          <Link className="button button-primary" to="/contact">
            Start a project <ArrowUpRight size={18} />
          </Link>
        </div>
      </article>
    </div>
  );
}
