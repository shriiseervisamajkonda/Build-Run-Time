import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { PortfolioMockup } from './PortfolioMockup';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface PortfolioProps {
  onInquireSimilar: (serviceLabel: string) => void;
}

export function Portfolio({ onInquireSimilar }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Work"
            title="Selected Projects & Creative Showcase"
            description="Explore how we bring websites, mobile apps, brand identities, graphics, and motion campaigns to life."
          />
        </Reveal>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1A1E4E] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-[#475569] hover:border-teal-300 hover:text-[#1A1E4E]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={(index % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_20px_50px_-18px_rgba(26,30,78,0.14)]">
                {/* Preview Surface */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative block h-52 w-full overflow-hidden border-b border-slate-100 text-left"
                >
                  <PortfolioMockup project={project} />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0D9488]">{project.category}</span>
                      <span className="font-mono text-[#64748B]">{project.year}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-[#1A1E4E] transition-colors group-hover:text-[#0D9488]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-[#2F4259] ring-1 ring-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#64748B]">{project.client}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A1E4E] transition-colors hover:text-[#0D9488]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-56 w-full border-b border-slate-100">
              <PortfolioMockup project={selectedProject} />
            </div>

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#1A1E4E] shadow-xs transition-colors hover:border-teal-300 hover:text-[#0D9488]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#0D9488] uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <span className="font-mono text-[#64748B]">
                  {selectedProject.client} • {selectedProject.year}
                </span>
              </div>

              <h3
                id="portfolio-modal-title"
                className="mt-2 text-2xl font-bold text-[#1A1E4E]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-teal-200/70 bg-teal-50/50 p-4">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                  aria-hidden="true"
                />
                <div className="text-sm text-[#1A1E4E]">
                  <span className="font-semibold">Outcome: </span>
                  {selectedProject.impact}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const matchedTag = selectedProject.tags[0] ?? 'Website Development';
                    setSelectedProject(null);
                    onInquireSimilar(matchedTag);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Build Something Similar</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {selectedProject.projectUrl && (
                  <a
                    href={selectedProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#1A1E4E] hover:border-teal-300 hover:text-[#0D9488]"
                  >
                    <span>Visit Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
