import React, { useState } from 'react';
import { services } from '../content';
import { Sparkles, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0].id);
  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <section id="services" className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none">
      {/* Bold Highlighted Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
          <Sparkles className="size-3.5 text-disc" />
          <span>Capabilities</span>
        </div>
        <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
          DESIGN BUILT FOR <span className="text-stroke-disc">CLARITY</span> &amp;{' '}
          <span className="text-disc">IMPACT.</span>
        </h2>
        <p className="mt-0 sm:-mt-1 lg:-mt-1.5 font-sans text-xl sm:text-2xl lg:text-[1.65rem] xl:text-[1.75rem] leading-snug text-mute">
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
                className={`group relative flex flex-1 flex-col justify-center overflow-hidden rounded-3xl border p-5 sm:p-7 backdrop-blur-md transition-all duration-300 cursor-pointer active:scale-[0.985] ${
                  isActive
                    ? 'border-disc bg-field/95 shadow-xl -translate-y-0.5'
                    : 'border-line/70 bg-field/55 hover:border-ink/30 hover:bg-field/80'
                }`}
              >
                {isActive && <div className="pointer-events-none absolute top-0 left-0 h-full w-1.5 bg-disc" />}

                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <span className={`font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase ${isActive ? 'text-disc' : 'text-mute'}`}>
                    {service.number} // DISCIPLINE
                  </span>
                  <span className="shrink-0 rounded-full border border-line/70 bg-page/70 px-2.5 sm:px-3 py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-ink/80">
                    {service.timeline}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[1.35rem] sm:text-[2rem] lg:text-[2.2rem] font-black tracking-tight text-ink group-hover:text-disc transition-colors origin-left [transform:scaleX(1.04)_scaleY(1.06)] sm:[transform:scaleX(1.10)_scaleY(1.12)] pr-4 sm:pr-10">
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
          <div className="flex w-full flex-col justify-between rounded-3xl border border-line/80 bg-page/90 p-5 sm:p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2 border-b border-line/60 pb-4">
              <div className="flex min-w-0 items-center gap-2">
                <span className="size-2.5 shrink-0 rounded-full bg-red-400" />
                <span className="size-2.5 shrink-0 rounded-full bg-yellow-400" />
                <span className="size-2.5 shrink-0 rounded-full bg-emerald-400" />
                <span className="ml-1 sm:ml-2 truncate font-mono text-[11px] sm:text-xs font-bold text-ink uppercase">
                  STUDIO // {activeService.title}
                </span>
              </div>
              <span className="shrink-0 rounded-full border border-line bg-field px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] text-disc font-bold">
                LIVE ARTBOARD
              </span>
            </div>

            {/* Animated Visual Artboard Stage */}
            <div className="mt-5 sm:mt-6 flex-1 min-h-56 sm:min-h-72 xl:min-h-80 w-full rounded-2xl border border-line/60 bg-field/60 p-4 sm:p-6 relative flex items-center justify-center overflow-hidden">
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-field/80 px-3 sm:px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-medium text-ink"
                >
                  <CheckCircle2 className="size-3.5 text-disc shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5">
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

// --- VISUAL STUDIO ARTBOARDS WITH REAL PORTFOLIO WORK ---
const ARTBOARD_SHOWCASES: Record<
  string,
  {
    caption: string;
    glow: string;
    cards: { src: string; alt: string; aspect?: string }[];
  }
> = {
  'brand-identity': {
    caption: 'SOCIAL POSTS · EMAILERS · PPT DECKS',
    glow: 'bg-disc/20',
    cards: [
      { src: '/work/big-media/social-post-1/1.jpg', alt: 'B.I.G Media — Power Creator Awards' },
      { src: '/work/harjai-ai/social-post-1/1.jpg', alt: 'Harjai.AI — Meet Stella' },
      { src: '/work/harjai-technologies/mail-creative-1/1.jpg', alt: 'Harjai Technologies — MRM Mailer' },
    ],
  },
  packaging: {
    caption: 'BROCHURES · FLYERS · VISITING CARDS',
    glow: 'bg-[#f2b31b]/20',
    cards: [
      { src: '/work/harjai-technologies/brochure-1/1.jpg', alt: 'Harjai Capabilities Brochure', aspect: 'aspect-[3/4]' },
      { src: '/work/bombay-coffee/moodboard/10.jpg', alt: 'Bombay Coffee Co. — Visiting Card & Packaging', aspect: 'aspect-[16/10]' },
      { src: '/work/harjai-technologies/brochure-2/1.jpg', alt: 'Harjai IT Staffing Brochure', aspect: 'aspect-[3/4]' },
    ],
  },
  typography: {
    caption: 'EVENT POSTERS · BOOTH WALLS · CERTIFICATES',
    glow: 'bg-cyan-500/20',
    cards: [
      { src: '/work/harjai-technologies/social-post-6/1.jpg', alt: 'SHRM Tech 2026 Exhibitor Poster' },
      { src: '/work/harjai-ai/wall-design-1/1.jpg', alt: 'Harjai.AI — Expo Booth Backdrop' },
      { src: '/work/harjai-talent/wall-design-1/1.jpg', alt: 'Harjai Talent — Building Teams Wall' },
    ],
  },
  retouch: {
    caption: 'CUTOUTS · PRODUCT COMPOSITES · VECTOR REDRAWS',
    glow: 'bg-emerald-500/20',
    cards: [
      { src: '/work/big-media/social-post-1/2.jpg', alt: 'B.I.G Media — Power Creator Portrait Retouch' },
      { src: '/work/bombay-coffee/moodboard/6.gif', alt: 'Bombay Coffee Co. — 3D Jar Composite', aspect: 'aspect-video' },
      { src: '/work/big-media/social-post-2/2.jpg', alt: 'B.I.G Media — Creator Spotlight Composite' },
    ],
  },
};

const ServiceLiveArtboard: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const showcase = ARTBOARD_SHOWCASES[serviceId] || ARTBOARD_SHOWCASES['brand-identity'];
  const [left, center, right] = showcase.cards;

  return (
    <div
      key={serviceId}
      className="group/artboard relative size-full flex flex-col items-center justify-between py-2 select-none"
    >
      {/* Ambient Studio Glow & Subtle Shimmer */}
      <div
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-56 rounded-full ${showcase.glow} blur-3xl transition-transform duration-700 group-hover/artboard:scale-125`}
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
        <div className="h-full w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-foil-shimmer" />
      </div>

      {/* Floating 3-Piece Real Work Collage */}
      <div className="relative z-10 flex w-full items-center justify-center gap-2.5 sm:gap-5 my-auto px-1 sm:px-2">
        {/* Left Tilted Artwork */}
        <div className="w-20 sm:w-32 md:w-36 -rotate-6 translate-y-2 transition-all duration-500 group-hover/artboard:-rotate-10 group-hover/artboard:-translate-x-2">
          <div className="animate-float">
            <div className="overflow-hidden rounded-lg sm:rounded-xl border border-white/15 bg-[#0e121d] shadow-2xl ring-1 ring-black/20">
              <img
                src={left.src}
                alt={left.alt}
                className={`w-full ${left.aspect || 'aspect-square'} object-cover`}
              />
            </div>
          </div>
        </div>

        {/* Center Focal Artwork */}
        <div className="relative z-20 w-36 sm:w-52 md:w-56 transition-all duration-500 group-hover/artboard:scale-105 group-hover/artboard:-translate-y-1">
          <div className="animate-float" style={{ animationDelay: '0.6s' }}>
            <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-disc/45 bg-[#0b101b] shadow-[0_22px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15">
              <img
                src={center.src}
                alt={center.alt}
                className={`w-full ${center.aspect || 'aspect-square'} object-cover`}
              />
            </div>
          </div>
        </div>

        {/* Right Tilted Artwork */}
        <div className="w-20 sm:w-32 md:w-36 rotate-6 translate-y-2 transition-all duration-500 group-hover/artboard:rotate-10 group-hover/artboard:translate-x-2">
          <div className="animate-float" style={{ animationDelay: '1.2s' }}>
            <div className="overflow-hidden rounded-lg sm:rounded-xl border border-white/15 bg-[#0e121d] shadow-2xl ring-1 ring-black/20">
              <img
                src={right.src}
                alt={right.alt}
                className={`w-full ${right.aspect || 'aspect-square'} object-cover`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Discipline Caption */}
      <span className="relative z-10 mt-3 font-mono text-[11px] font-semibold text-mute uppercase tracking-widest text-center">
        {showcase.caption}
      </span>
    </div>
  );
};
