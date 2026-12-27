import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';

export function Blog() {
  const { blogSection } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState('All');

  const publishedPosts = blogSection.items.filter(
    (post) => post.status !== 'draft' && post.visible !== false,
  );
  const categories = ['All', ...Array.from(new Set(publishedPosts.map((p) => p.category)))];
  const posts = publishedPosts.filter(
    (post) => activeCategory === 'All' || post.category === activeCategory,
  );

  if (publishedPosts.length === 0) {
    return (
      <section id="blog" className="section container-main" aria-labelledby="blog-title">
        <p className="eyebrow">{blogSection.eyebrow}</p>
        <h2 id="blog-title" className="section-title">
          {blogSection.title}<span>.</span>
        </h2>
        <p className="mt-4 text-[#5b697c]">
          No articles have been published yet. Check back soon for studio engineering and design notes.
        </p>
      </section>
    );
  }

  return (
    <section id="blog" className="section container-main" aria-labelledby="blog-title">
      <div className="section-row">
        <div>
          <p className="eyebrow">{blogSection.eyebrow}</p>
          <h2 id="blog-title" className="section-title">
            {blogSection.title}<span>.</span>
          </h2>
        </div>

        <div className="filters" role="group" aria-label="Filter articles">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <article key={post.id} className="blog-card">
            <Link to={`/blog/${encodeURIComponent(post.slug)}`} className="blog-card-btn">
              <span className="blog-art">
                <img
                  src={post.coverImageUrl}
                  alt={post.coverAlt || post.title}
                  width="510"
                  height="340"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="blog-meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </span>
              <h3 className="blog-card-title">
                <span>{post.title}</span>
                <ArrowUpRight size={20} />
              </h3>
              <p className="blog-card-excerpt">{post.excerpt}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
