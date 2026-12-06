import { ArrowRight, Code2, Cpu, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      {/* Clean masked architectural grid on pure white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]"
      />
      {/* Ultra-subtle teal ambient corner wash (keeps canvas predominantly pure white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-teal-100/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-teal-gradient" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide text-[#1A1E4E] uppercase">
                Technology &amp; Digital Creative Agency
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1A1E4E] sm:text-5xl lg:text-[3.4rem]">
              We Build Digital Experiences That{' '}
              <span className="text-teal-gradient">Move Businesses Forward.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#475569] sm:text-xl">
              From powerful websites and mobile applications to creative designs and digital
              solutions, we turn your ideas into reality.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(13,148,136,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgba(13,148,136,0.55)]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-[#1A1E4E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D9488] hover:bg-teal-50/40 hover:text-[#0D9488]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Minimal capability strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-100 pt-7 text-sm font-medium text-[#475569]">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                <span>Web, Mobile &amp; Software</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                <span>UI/UX, Brand &amp; Motion</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                <span>Digital Automation</span>
              </div>
            </div>
          </div>

          {/* Right Prominent Logo + Minimal Tech-Inspired Generated Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-xl select-none">
              {/* Generated white-canvas 3D architectural visual, edge-feathered into #FFFFFF */}
              <img
                src={siteConfig.heroVisualPath}
                alt={siteConfig.heroVisualAlt}
                width={1200}
                height={896}
                className="h-auto w-full object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_96%_94%_at_50%_50%,#000_78%,transparent_100%)]"
              />

              {/* Untouched official BR monogram mark centered inside the 26.8% inner medallion */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <img
                  src={siteConfig.logoMarkPath}
                  alt={siteConfig.logoMarkAlt}
                  width={320}
                  height={213}
                  className="h-auto w-[25%] max-w-[144px] translate-y-[4%] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
