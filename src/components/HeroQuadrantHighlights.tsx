import React from 'react';

interface HeroQuadrantHighlightsProps {
  cursor: { x: number; y: number };
}

export const HeroQuadrantHighlights: React.FC<HeroQuadrantHighlightsProps> = ({ cursor }) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {/* 1. TOP-LEFT MARKED AREA: Specialization */}
      <div
        className="pointer-events-auto absolute top-[14%] sm:top-[16%] left-[2%] sm:left-[3%] xl:left-[5%] w-[min(88vw,290px)] xl:w-[320px] hidden md:flex flex-col gap-1.5 rounded-2xl border border-line/75 bg-field/80 p-4 xl:p-5 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.03] hover:border-disc/50 hover:bg-field/95 hover:shadow-[0_8px_30px_rgba(47,75,240,0.18)]"
        style={{
          transform: `translate3d(${cursor.x * -12}px, ${cursor.y * -10}px, 0)`,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-disc shadow-[0_0_6px_rgba(47,75,240,0.8)]" />
          <span className="font-mono text-[10px] xl:text-[11px] font-bold tracking-widest text-disc uppercase">
            01 // SPECIALIZATION
          </span>
        </div>
        <h3 className="font-display text-[15px] xl:text-[17px] font-bold leading-snug tracking-tight text-ink">
          Brand Identity & 3D Systems
        </h3>
        <p className="font-sans text-[12px] xl:text-[12.5px] leading-relaxed text-mute">
          Comprehensive visual languages, bespoke brand marks, and scalable digital design systems.
        </p>
      </div>

      {/* 2. TOP-RIGHT MARKED AREA: Design Rigor & Typography */}
      <div
        className="pointer-events-auto absolute top-[14%] sm:top-[16%] right-[2%] sm:right-[3%] xl:right-[5%] w-[min(88vw,290px)] xl:w-[320px] hidden md:flex flex-col gap-1.5 rounded-2xl border border-line/75 bg-field/80 p-4 xl:p-5 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.03] hover:border-disc/50 hover:bg-field/95 hover:shadow-[0_8px_30px_rgba(47,75,240,0.18)]"
        style={{
          transform: `translate3d(${cursor.x * 12}px, ${cursor.y * -10}px, 0)`,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
          <span className="font-mono text-[10px] xl:text-[11px] font-bold tracking-widest text-disc uppercase">
            02 // DESIGN RIGOR
          </span>
        </div>
        <h3 className="font-display text-[15px] xl:text-[17px] font-bold leading-snug tracking-tight text-ink">
          100% Vector Precision & Custom Type
        </h3>
        <p className="font-sans text-[12px] xl:text-[12.5px] leading-relaxed text-mute">
          Every bezier curve, optical kerning metric, and tactile layout engineered with mathematical care.
        </p>
      </div>

      {/* 3. BOTTOM-LEFT MARKED AREA: Track Record & Proof */}
      <div
        className="pointer-events-auto absolute bottom-[18%] sm:bottom-[16%] left-[2%] sm:left-[3%] xl:left-[5%] w-[min(88vw,290px)] xl:w-[320px] hidden lg:flex flex-col gap-1.5 rounded-2xl border border-line/75 bg-field/80 p-4 xl:p-5 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.03] hover:border-disc/50 hover:bg-field/95 hover:shadow-[0_8px_30px_rgba(47,75,240,0.18)]"
        style={{
          transform: `translate3d(${cursor.x * -10}px, ${cursor.y * 10}px, 0)`,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
          <span className="font-mono text-[10px] xl:text-[11px] font-bold tracking-widest text-disc uppercase">
            03 // PROVEN IMPACT
          </span>
        </div>
        <h3 className="font-display text-[15px] xl:text-[17px] font-bold leading-snug tracking-tight text-ink">
          40+ Global Brands · $22M+ Raised
        </h3>
        <p className="font-sans text-[12px] xl:text-[12.5px] leading-relaxed text-mute">
          Empowering early-stage founders and modern institutions to command industry authority.
        </p>
      </div>

      {/* 4. BOTTOM-RIGHT MARKED AREA: Current Availability */}
      <div
        className="pointer-events-auto absolute bottom-[18%] sm:bottom-[16%] right-[2%] sm:right-[3%] xl:right-[5%] w-[min(88vw,290px)] xl:w-[320px] hidden lg:flex flex-col gap-1.5 rounded-2xl border border-line/75 bg-field/80 p-4 xl:p-5 text-left shadow-lg backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.03] hover:border-disc/50 hover:bg-field/95 hover:shadow-[0_8px_30px_rgba(47,75,240,0.18)]"
        style={{
          transform: `translate3d(${cursor.x * 10}px, ${cursor.y * 10}px, 0)`,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)] animate-pulse" />
          <span className="font-mono text-[10px] xl:text-[11px] font-bold tracking-widest text-disc uppercase">
            04 // AVAILABILITY
          </span>
        </div>
        <h3 className="font-display text-[15px] xl:text-[17px] font-bold leading-snug tracking-tight text-ink">
          Booking Q1 2027 Worldwide
        </h3>
        <p className="font-sans text-[12px] xl:text-[12.5px] leading-relaxed text-mute">
          Open for selective visual identity projects, packaging direction, and bespoke typographic craft.
        </p>
      </div>
    </div>
  );
};
