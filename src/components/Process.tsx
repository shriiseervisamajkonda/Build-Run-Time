import { Compass, Hammer, Map, Rocket } from 'lucide-react';
import { processSteps } from '../data/process';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const stepIcons = [Compass, Map, Hammer, Rocket];

export function Process() {
  return (
    <section id="process" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Work Process"
            title="A Clear Four-Step Path From Idea to Launch"
            description="Predictable milestones, transparent communication, and rigorous quality checks at every stage."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-11 hidden h-0.5 bg-gradient-to-r from-[#1A1E4E]/15 via-[#0D9488]/45 to-[#06B6D4]/25 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, idx) => {
              const Icon = stepIcons[idx] ?? Compass;
              return (
                <Reveal key={item.step} delayMs={idx * 90}>
                  <div className="group relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_18px_44px_-18px_rgba(13,148,136,0.18)]">
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-200/80 bg-white text-[#0D9488] shadow-xs transition-all duration-300 group-hover:border-transparent group-hover:bg-teal-gradient group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-slate-200 transition-colors group-hover:text-teal-500/50">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#1A1E4E]">{item.title}</h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#0D9488]">{item.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
