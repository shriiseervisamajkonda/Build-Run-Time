import {
  Clock,
  Cpu,
  Headphones,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { whyChooseUsItems, type ReasonIconName } from '../data/whyChooseUs';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const reasonIconMap: Record<ReasonIconName, LucideIcon> = {
  sparkles: Sparkles,
  cpu: Cpu,
  shield: ShieldCheck,
  users: Users,
  headphones: Headphones,
  clock: Clock,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built for Reliability, Speed, and Long-Term Trust"
            description="We combine senior engineering discipline with thoughtful creative execution so every launch creates lasting value."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsItems.map((item, index) => {
            const Icon = reasonIconMap[item.icon];
            return (
              <Reveal key={item.id} delayMs={(index % 3) * 80}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_16px_40px_-18px_rgba(26,30,78,0.12)]">
                  {/* Subtle top accent bar on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-teal-gradient transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] transition-colors duration-300 group-hover:bg-teal-gradient group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1E4E]">{item.title}</h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
