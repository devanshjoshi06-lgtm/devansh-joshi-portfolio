import React from 'react';

export const HeroHaziqContent: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-[clamp(16px,4vw,64px)] pt-5 sm:pt-7 lg:pt-9 overflow-hidden">
      {/* ========================================================= */}
      {/* LEFT FLANK: "New" Pill + 3-Line Stacked Title + Work Link */}
      {/* ========================================================= */}
      <div
        className="pointer-events-auto hidden lg:flex flex-col items-start text-left max-w-[340px] transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--cx, 0) * -10px), calc(var(--cy, 0) * -8px), 0)',
        }}
      >
        {/* Top Announcement Pill */}
        <a
          href="#contact"
          className="group inline-flex items-center gap-2.5 rounded-full border border-line/75 bg-field/75 px-3.5 py-1.5 shadow-sm backdrop-blur-md text-[13px] text-ink/90 transition-all hover:bg-field hover:scale-[1.03] active:scale-95"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-sans font-medium text-[12.5px] text-ink">
            Available for Freelance Projects
          </span>
          <span className="text-mute group-hover:translate-x-0.5 transition-transform">→</span>
        </a>

        {/* Primary Stacked Title (3 Lines Bold Display) */}
        <h2 className="font-display text-[28px] xl:text-[34px] font-bold leading-[1.12] tracking-tight text-ink mt-5 mb-5 select-none">
          <span className="block text-ink">Graphic Designer</span>
          <span className="block text-ink">Brand Designer</span>
          <span className="block text-ink">Visual Thinker</span>
        </h2>

        {/* Bottom Social Proof / Work Pill */}
        <a
          href="#work"
          className="group inline-flex items-center gap-2.5 rounded-full border border-line/75 bg-field/75 px-4 py-2 shadow-sm backdrop-blur-md text-[13px] font-medium text-ink transition-all hover:bg-field hover:scale-[1.03] active:scale-95"
        >
          {/* Micro Avatars / Stack */}
          <span className="flex -space-x-1.5">
            <span className="size-5 rounded-full bg-disc flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
              ✦
            </span>
            <span className="size-5 rounded-full bg-cyan-400 flex items-center justify-center text-[10px] font-black text-slate-900 shadow-xs">
              DJ
            </span>
            <span className="size-5 rounded-full bg-sun flex items-center justify-center text-[9px] font-bold text-slate-900 shadow-xs">
              40+
            </span>
          </span>
          <span className="font-sans text-[12.5px] font-semibold text-ink">
            Selected projects
          </span>
          <span className="text-mute group-hover:translate-x-0.5 transition-transform">→</span>
        </a>
      </div>

      {/* ========================================================= */}
      {/* RIGHT FLANK: "I'm Devansh Joshi!" + Bio + Action CTAs    */}
      {/* ========================================================= */}
      <div
        className="pointer-events-auto hidden lg:flex flex-col items-start text-left max-w-[340px] xl:max-w-[360px] transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--cx, 0) * 10px), calc(var(--cy, 0) * -8px), 0)',
        }}
      >
        {/* Italic Bold Greeting Header */}
        <h1 className="font-display text-[28px] xl:text-[34px] font-bold italic tracking-tight text-ink mb-3 select-none">
          I'm Devansh Joshi!
        </h1>

        {/* Bio Subtitle */}
        <p className="font-sans text-[13.5px] xl:text-[14.5px] font-normal leading-relaxed text-mute mb-6 text-pretty">
          Visual thinker and brand identity designer, starting, building and crafting high-impact visual languages and custom typography.
        </p>

        {/* Action CTA Pill Button */}
        <div className="flex flex-col items-start gap-2.5 w-full sm:w-auto">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-2.5 text-[13.5px] font-semibold text-page shadow-md transition-all hover:opacity-90 hover:scale-[1.03] active:scale-95"
          >
            Message me
          </a>
        </div>
      </div>
    </div>
  );
};
