import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent, type DynamicPortfolioItem } from '../context/SiteContentContext';
import { portfolioCategories, type PortfolioCategory } from '../data/portfolio';

export function Portfolio() {
  const { portfolioSection } = useSiteContent();
  const [category, setCategory] = useState<PortfolioCategory>('All');
  const [selected, setSelected] = useState<DynamicPortfolioItem>();
  const dialog = useRef<HTMLDialogElement>(null);

  const visibleProjects = portfolioSection.items.filter((item) => item.visible !== false);
  const projects = visibleProjects.filter((item) => category === 'All' || item.category === category);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container-main">
        <div className="section-row">
          <div>
            <p className="eyebrow">{portfolioSection.eyebrow}</p>
            <h2 id="work-title" className="section-title">{portfolioSection.title}<span>.</span></h2>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {portfolioCategories.map((label) => (
              <button
                type="button"
                key={label}
                onClick={() => setCategory(label)}
                aria-pressed={category === label}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <button
              key={project.title}
              type="button"
              className="project"
              aria-haspopup="dialog"
              onClick={() => setSelected(project)}
            >
              <span className="project-art">
                <img src={project.imageUrl} width="510" height="510" alt={project.alt} loading="lazy" decoding="async" />
              </span>
              <span className="project-title">{project.title}<ArrowUpRight size={22} /></span>
              <span className="project-scope">{project.scope}</span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-name"
        onClose={() => setSelected(undefined)}
        onClick={(event) => {
          if (event.currentTarget === event.target) dialog.current?.close();
        }}
      >
        <button type="button" className="dialog-close" aria-label="Close project" onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
        {selected && (
          <div className="dialog-layout">
            <img src={selected.imageUrl} alt={selected.alt} width="510" height="510" decoding="async" />
            <div className="dialog-info">
              <p className="eyebrow">{selected.scope}</p>
              <h3 id="project-name">{selected.title}</h3>
              <p>{selected.summary}</p>
              <Link
                to={`/contact?service=${encodeURIComponent(selected.service)}`}
                className="button button-primary"
                onClick={() => dialog.current?.close()}
              >
                Start a similar project <ArrowUpRight size={18} />
              </Link>
              {selected.projectUrl && (
                <a className="text-link" href={selected.projectUrl} target="_blank" rel="noopener noreferrer">
                  Visit project <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
