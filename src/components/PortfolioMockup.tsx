import { Play } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';

/**
 * Renders either the user's real `project.imageUrl` (when provided) or a
 * crisp, bespoke white/navy/teal agency mockup matched to the project category.
 */
export function PortfolioMockup({ project }: { project: PortfolioProject }) {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  switch (project.visualVariant) {
    case 'web-saas':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-teal-50/60 p-5">
          <div className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-teal-400" />
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>
              <span className="font-mono text-[10px] text-[#0D9488]">velora.cloud</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="h-1.5 w-8 rounded bg-slate-300" />
                <div className="mt-1.5 text-xs font-bold text-[#1A1E4E]">99.98%</div>
              </div>
              <div className="rounded-lg bg-teal-50/80 p-2">
                <div className="h-1.5 w-8 rounded bg-teal-300" />
                <div className="mt-1.5 text-xs font-bold text-[#0D9488]">+44%</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="h-1.5 w-8 rounded bg-slate-300" />
                <div className="mt-1.5 text-xs font-bold text-[#1A1E4E]">18ms</div>
              </div>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5 px-1">
              {[38, 54, 46, 72, 65, 88, 95].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-sm ${
                    i >= 5 ? 'bg-teal-gradient' : 'bg-[#1A1E4E]/15'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#2F4259]">
            <span>SaaS Web Dashboard</span>
            <span className="font-mono text-[#0D9488]">LIVE SYSTEM</span>
          </div>
        </div>
      );

    case 'mobile-fintech':
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white via-slate-50 to-cyan-50/70 p-5">
          <div className="relative flex h-44 w-28 flex-col justify-between rounded-[22px] border-2 border-[#1A1E4E] bg-white p-2.5 shadow-md">
            <div>
              <div className="mx-auto h-1 w-8 rounded-full bg-slate-200" />
              <div className="mt-2.5 rounded-xl bg-navy-teal-gradient p-2.5 text-white">
                <div className="text-[8px] opacity-80">Total Balance</div>
                <div className="mt-0.5 text-xs font-bold">$24,890</div>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                <span className="h-1.5 w-12 rounded bg-slate-200" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-[#1A1E4E]" />
                <span className="h-1.5 w-10 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'branding-identity':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-slate-50/80 to-teal-50/50 p-5">
          <div className="grid flex-1 grid-cols-2 gap-3">
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1E4E] text-white">
                <div className="h-5 w-5 rotate-45 rounded-xs border-2 border-[#14B8A6]" />
              </div>
              <span className="mt-2 font-mono text-[10px] font-semibold tracking-widest text-[#1A1E4E]">
                APEXGRID
              </span>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-[10px] font-semibold text-[#475569]">Color System</div>
              <div className="flex gap-1.5">
                <span className="h-6 flex-1 rounded-md bg-[#1A1E4E]" />
                <span className="h-6 flex-1 rounded-md bg-[#0D9488]" />
                <span className="h-6 flex-1 rounded-md bg-[#06B6D4]" />
              </div>
              <div className="text-[10px] font-mono text-[#0D9488]">Aa Bb Cc</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#2F4259]">
            <span>Identity &amp; Guidelines</span>
            <span className="font-mono text-[#0D9488]">BRAND KIT</span>
          </div>
        </div>
      );

    case 'web-commerce':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-cyan-50/50 p-5">
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wide text-[#1A1E4E]">MERIDIAN</span>
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[9px] font-semibold text-[#0D9488]">
                99 Perf
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-lg border border-slate-100 bg-slate-50/70 p-2">
                  <div className="h-10 rounded-md bg-gradient-to-br from-teal-100/70 to-slate-200/70" />
                  <div className="mt-2 h-1.5 w-10 rounded bg-[#1A1E4E]/25" />
                  <div className="mt-1 h-1.5 w-6 rounded bg-[#0D9488]/50" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#2F4259]">
            <span>Headless Storefront</span>
            <span className="font-mono text-[#0D9488]">2.1x CHECKOUT</span>
          </div>
        </div>
      );

    case 'video-reel':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-teal-50/40 to-slate-100/80 p-5">
          <div className="relative flex flex-1 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-gradient text-white shadow-md transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </div>
            <div className="mt-3 flex w-full items-center gap-2">
              <span className="font-mono text-[10px] text-[#1A1E4E]">00:18</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-teal-gradient" />
              </div>
              <span className="font-mono text-[10px] text-[#64748B]">01:00</span>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#2F4259]">
            <span>Kinetic UI Reel</span>
            <span className="font-mono text-[#0D9488]">4K 60FPS</span>
          </div>
        </div>
      );

    case 'graphic-campaign':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-slate-50 to-teal-50/60 p-5">
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col justify-between rounded-xl bg-[#1A1E4E] p-3.5 text-white">
              <span className="font-mono text-[9px] text-teal-300">SUMMIT 2026</span>
              <div>
                <div className="text-xs font-bold leading-tight">Build Future Systems</div>
                <div className="mt-1 h-1 w-10 rounded-full bg-teal-400" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex-1 rounded-xl border border-teal-200 bg-teal-50/70 p-2" />
              <div className="flex-1 rounded-xl border border-slate-200 bg-white p-2" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#2F4259]">
            <span>Campaign Asset Suite</span>
            <span className="font-mono text-[#0D9488]">140+ ASSETS</span>
          </div>
        </div>
      );
  }
}
