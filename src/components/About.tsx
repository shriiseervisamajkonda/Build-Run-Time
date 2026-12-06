import { Building2, Rocket, UserCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const audienceCards = [
  {
    step: '01',
    title: 'Growing Businesses',
    desc: 'Modernizing websites, automating operations, and unifying digital branding to drive measurable revenue.',
    icon: Building2,
  },
  {
    step: '02',
    title: 'Ambitious Startups',
    desc: 'Rapidly validating MVPs, crafting scalable full-stack platforms, and launching investor-ready brand identities.',
    icon: Rocket,
  },
  {
    step: '03',
    title: 'Creators & Individuals',
    desc: 'Building distinctive personal brands, custom portfolios, mobile tools, and crisp motion content that stands out.',
    icon: UserCheck,
  },
];

const agencyHighlights = [
  { value: '9+', label: 'Integrated Tech & Creative Services' },
  { value: '100%', label: 'Custom-Engineered Solutions' },
  { value: '4-Step', label: 'Transparent Delivery Workflow' },
];

export function About() {
  return (
    <section id="about" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="Where Engineering Precision Meets Creative Craft."
              description="Build Run Time is a multidisciplinary technology and digital creative agency focused on building meaningful digital experiences that solve real problems."
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
              <p>
                Too many organizations are forced to split their vision across disconnected
                freelancers—one vendor for code, another for design, and a third for video or
                automation. At <strong className="font-semibold text-[#1A1E4E]">Build Run Time</strong>,
                software engineering and visual creativity operate as a single unified team.
              </p>
              <p>
                Whether you are launching a venture from scratch, scaling a full-stack web or
                mobile product, or elevating your brand identity, we pair clean architecture with
                purposeful design so every touchpoint feels fast, cohesive, and trustworthy.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8">
              {agencyHighlights.map((item) => (
                <div key={item.label}>
                  <div className="text-2xl font-extrabold tracking-tight text-[#1A1E4E] sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#475569] sm:text-sm">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Audience Cards */}
          <div className="space-y-4 lg:col-span-6">
            {audienceCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.step} delayMs={index * 90}>
                  <div className="group relative flex items-start gap-5 rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_16px_40px_-16px_rgba(26,30,78,0.12)]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-200/70 bg-gradient-to-br from-teal-50 to-cyan-50 text-[#0D9488] transition-colors duration-300 group-hover:border-transparent group-hover:bg-teal-gradient group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#0D9488]">
                          {card.step}
                        </span>
                        <h3 className="text-lg font-bold text-[#1A1E4E]">{card.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                        {card.desc}
                      </p>
                    </div>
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
