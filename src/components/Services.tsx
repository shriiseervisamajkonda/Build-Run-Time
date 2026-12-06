import {
  ArrowRight,
  Award,
  Film,
  Globe,
  Layers,
  Palette,
  PenTool,
  Smartphone,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { services, type ServiceIconName } from '../data/services';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const serviceIconMap: Record<ServiceIconName, LucideIcon> = {
  globe: Globe,
  layers: Layers,
  smartphone: Smartphone,
  figma: PenTool,
  palette: Palette,
  award: Award,
  film: Film,
  terminal: Terminal,
  workflow: Workflow,
};

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Complete Technology & Creative Solutions Under One Roof"
            description="Every capability required to design, engineer, launch, and automate your digital presence—delivered with unified quality."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <Reveal key={service.id} delayMs={(index % 3) * 80}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_20px_48px_-18px_rgba(13,148,136,0.18)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200/70 bg-gradient-to-br from-teal-50 to-cyan-50 text-[#0D9488] transition-all duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-teal-gradient group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-[#1A1E4E]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-[#2F4259] ring-1 ring-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] transition-colors hover:text-[#1A1E4E]"
                    >
                      <span>Discuss this service</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
