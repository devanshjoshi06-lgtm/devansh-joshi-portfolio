import React, { useEffect, useState } from 'react';

interface HeroScrollIndicatorProps {
  dark?: boolean;
}

export const HeroScrollIndicator: React.FC<HeroScrollIndicatorProps> = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollClick = () => {
    const target = document.getElementById('sheet-content') || document.getElementById('work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 0.75, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`relative z-30 flex flex-col items-center justify-center transition-all duration-500 ease-out ${
        scrolled ? 'pointer-events-none opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Clickable Interactive Scroll Pill */}
      <button
        type="button"
        onClick={handleScrollClick}
        aria-label="Scroll down to explore projects"
        className="group relative flex items-center gap-3 rounded-full border border-line/80 bg-field/80 px-4 py-2 shadow-xs backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-disc/50 hover:bg-field hover:shadow-[0_4px_22px_rgba(47,75,240,0.22)] active:scale-95 cursor-pointer"
      >
        {/* Animated Mouse Icon with Sliding Neon Bead */}
        <div className="relative flex h-5 w-3.5 items-start justify-center rounded-full border border-ink/40 p-0.5 transition-colors group-hover:border-disc">
          <div className="size-1 rounded-full bg-disc shadow-[0_0_8px_rgba(47,75,240,0.9)] animate-scroll-bead" />
        </div>

        {/* Kinetic Label */}
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-mute uppercase transition-colors group-hover:text-ink">
          Scroll to explore
        </span>

        {/* Dual Animated Downward Chevrons */}
        <div className="flex flex-col items-center -space-y-1.5 pt-0.5 animate-chevron-float">
          <svg
            className="size-3 text-mute/80 transition-colors group-hover:text-disc"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.5 4.5L6 8L9.5 4.5" />
          </svg>
          <svg
            className="size-3 text-mute/40 transition-colors group-hover:text-disc"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.5 4.5L6 8L9.5 4.5" />
          </svg>
        </div>
      </button>

      {/* Luminous Vertical Light Rail connecting toward the sheet */}
      <div className="relative mt-2.5 h-7 sm:h-9 w-[1.5px] overflow-hidden rounded-full bg-line/40">
        <div className="absolute inset-x-0 h-5 w-full rounded-full bg-gradient-to-b from-transparent via-disc to-transparent animate-scroll-rail shadow-[0_0_8px_rgba(47,75,240,0.8)]" />
      </div>
    </div>
  );
};
