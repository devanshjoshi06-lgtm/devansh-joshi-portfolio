import React, { useState } from 'react';
import { services } from '../content';
import { Sparkles, ArrowUpRight, CheckCircle2, Box, Activity, Layers } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0].id);
  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <section id="services" className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none">
      {/* Bold Highlighted Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
            <Sparkles className="size-3.5 text-disc" />
            <span>Capabilities</span>
          </div>
          <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
            DESIGN BUILT FOR <span className="text-stroke-disc">CLARITY</span> &amp;{' '}
            <span className="text-disc">IMPACT.</span>
          </h2>
        </div>
        <p className="max-w-md font-sans text-sm sm:text-base text-mute">
          Select a discipline below to inspect the live studio preview and core deliverables.
        </p>
      </div>

      {/* Creative 2-Column Studio Lab */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: 4 Clean Interactive Discipline Cards (Short, Scannable) */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
          {services.map((service) => {
            const isActive = activeServiceId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveServiceId(service.id)}
                onClick={() => setActiveServiceId(service.id)}
                className={`group relative flex flex-1 flex-col justify-center overflow-hidden rounded-3xl border p-6 sm:p-7 backdrop-blur-md transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-disc bg-field/95 shadow-xl -translate-y-0.5'
                    : 'border-line/70 bg-field/55 hover:border-ink/30 hover:bg-field/80'
                }`}
              >
                {isActive && <div className="pointer-events-none absolute top-0 left-0 h-full w-1.5 bg-disc" />}

                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-xs font-bold tracking-widest uppercase ${isActive ? 'text-disc' : 'text-mute'}`}>
                    {service.number} // DISCIPLINE
                  </span>
                  <span className="rounded-full border border-line/70 bg-page/70 px-3 py-0.5 font-mono text-[11px] font-medium text-ink/80">
                    {service.timeline}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl sm:text-[1.85rem] lg:text-[2rem] font-black tracking-tight text-ink group-hover:text-disc transition-colors origin-left [transform:scaleX(1.05)_scaleY(1.12)] pr-6">
                  {service.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm sm:text-base text-mute leading-relaxed">
                  {service.tagline}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right: Dynamic Visual Studio Artboard + 4 Clean Deliverables */}
        <div className="flex lg:col-span-6">
          <div className="flex w-full flex-col justify-between rounded-3xl border border-line/80 bg-page/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-line/60 pb-4">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-400" />
                <span className="size-2.5 rounded-full bg-yellow-400" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs font-bold text-ink uppercase">
                  STUDIO // {activeService.title}
                </span>
              </div>
              <span className="rounded-full border border-line bg-field px-2.5 py-0.5 font-mono text-[11px] text-disc font-bold">
                LIVE ARTBOARD
              </span>
            </div>

            {/* Animated Visual Artboard Stage */}
            <div className="mt-6 flex-1 min-h-64 sm:min-h-72 xl:min-h-80 w-full rounded-2xl border border-line/60 bg-field/60 p-6 relative flex items-center justify-center overflow-hidden">
              <ServiceLiveArtboard serviceId={activeServiceId} />
            </div>

            <p className="mt-5 font-sans text-sm sm:text-base text-ink/90">
              {activeService.desc}
            </p>

            {/* 4 Clean Deliverable Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeService.deliverables.map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-field/80 px-3.5 py-1.5 font-mono text-xs font-medium text-ink"
                >
                  <CheckCircle2 className="size-3.5 text-disc" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-5">
              <div className="flex items-center gap-2 font-mono text-xs text-mute">
                <Layers className="size-4 text-disc" />
                <span>Turnaround: <strong className="text-ink">{activeService.timeline}</strong></span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-disc px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-disc/90 hover:scale-105 active:scale-95"
              >
                <span>Start Project</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- VISUAL STUDIO ARTBOARDS ---
const ServiceLiveArtboard: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  switch (serviceId) {
    case 'brand-identity':
      return (
        <div className="relative size-full flex flex-col items-center justify-center text-center">
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-px bg-disc/25 border-dashed" />
          <div className="absolute inset-y-8 left-1/2 -translate-x-1/2 w-px bg-disc/25 border-dashed" />
          <div className="relative z-10 flex items-center gap-6 sm:gap-8">
            <div className="size-16 rounded-2xl bg-disc flex items-center justify-center shadow-xl animate-pulse-glow">
              <span className="font-display font-black text-white text-2xl">DJ</span>
            </div>
            <div className="size-12 rounded-xl border-2 border-disc bg-page flex items-center justify-center">
              <span className="font-display font-bold text-disc text-base">DJ</span>
            </div>
            <div className="size-9 rounded-lg bg-page border border-line flex items-center justify-center">
              <span className="font-mono font-bold text-xs text-ink">1:1</span>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2.5">
            <span className="size-5 rounded-md bg-[#4f75ff]" />
            <span className="size-5 rounded-md bg-[#00f0ff]" />
            <span className="size-5 rounded-md bg-[#f2b31b]" />
            <span className="size-5 rounded-md bg-[#eef0f5]" />
          </div>
          <span className="mt-2.5 font-mono text-xs text-mute uppercase tracking-widest">
            SOCIAL POSTS · EMAILERS · PPT DECKS
          </span>
        </div>
      );

    case 'packaging':
      return (
        <div className="relative size-full flex flex-col items-center justify-center">
          <div className="relative size-40 border-2 border-dashed border-[#f2b31b]/60 rounded-2xl flex items-center justify-center p-4 overflow-hidden bg-black/50 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f2b31b]/25 to-transparent animate-foil-shimmer" />
            <div className="text-center relative z-10">
              <Box className="size-11 text-[#f2b31b] mx-auto animate-float-slow" />
              <span className="mt-2 block font-serif italic text-sm font-bold text-[#f2b31b]">
                Print Ready CMYK
              </span>
              <span className="font-mono text-[10px] text-white/75 uppercase">
                300 DPI + BLEEDS
              </span>
            </div>
          </div>
          <span className="mt-3 font-mono text-xs text-mute uppercase tracking-widest">
            BROCHURES · FLYERS · VISITING CARDS
          </span>
        </div>
      );

    case 'typography':
      return (
        <div className="relative size-full flex flex-col items-center justify-center">
          <div className="absolute inset-x-6 top-8 border-b border-disc/40 font-mono text-[9px] text-disc text-right">CAP-HEIGHT</div>
          <div className="absolute inset-x-6 top-24 border-b border-sun/40 font-mono text-[9px] text-sun text-right">X-HEIGHT</div>
          <div className="absolute inset-x-6 bottom-12 border-b border-emerald-500/40 font-mono text-[9px] text-emerald-500 text-right">BASELINE</div>
          <div className="relative z-10 text-center">
            <span className="font-display text-6xl sm:text-7xl font-black text-ink tracking-tight">
              Aa &amp; <span className="text-disc">Q</span>
            </span>
            <div className="mt-2 font-mono text-xs text-mute">
              EVENT POSTERS · CERTIFICATES · PDF LAYOUTS
            </div>
          </div>
        </div>
      );

    case 'retouch':
      return (
        <div className="relative size-full flex flex-col items-center justify-center">
          <div className="relative size-36 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-disc/40 animate-spin-slow" />
            <div className="absolute inset-3 rounded-full border border-cyan-400/50 border-dashed animate-spin-slow [animation-direction:reverse]" />
            <div className="size-16 rounded-full bg-gradient-to-tr from-disc to-cyan-400 shadow-2xl flex items-center justify-center animate-pulse-glow">
              <Activity className="size-7 text-white" />
            </div>
          </div>
          <span className="mt-3 font-mono text-xs text-mute uppercase tracking-widest">
            CUTOUTS · TEXT REMOVAL · VECTOR REDRAWS
          </span>
        </div>
      );

    default:
      return null;
  }
};
