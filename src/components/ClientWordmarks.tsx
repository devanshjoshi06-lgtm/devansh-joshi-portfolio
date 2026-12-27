import React from 'react';
import { clientLogos } from '../content';

export const ClientWordmarks: React.FC = () => {
  // Duplicate logos for smooth, uninterrupted infinite marquee
  const trackLogos = [...clientLogos, ...clientLogos];

  return (
    <section className="relative z-20 border-y border-line/70 bg-page/30 py-9 backdrop-blur-xs overflow-hidden select-none">
      {/* Section Subheading & Micro Header */}
      <div className="mx-auto max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 text-center mb-5">
        <p className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-mute">
          Brands Worked With
        </p>
      </div>

      {/* Infinite Scrolling Logo Marquee with Left & Right Gradient Fade Masks */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div className="animate-marquee flex items-center py-2">
          {/* Primary Track */}
          <div className="flex items-center gap-14 sm:gap-20 md:gap-24 pr-14 sm:pr-20 md:pr-24 shrink-0">
            {trackLogos.map((client, index) => (
              <div
                key={`track-a-${client.name}-${index}`}
                className="group flex shrink-0 items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
                title={client.name}
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="h-7 sm:h-9 md:h-10 w-auto max-w-[140px] sm:max-w-[170px] object-contain filter opacity-75 group-hover:opacity-100 dark:brightness-0 dark:invert dark:opacity-70 group-hover:dark:opacity-100 transition-all duration-200"
                />
              </div>
            ))}
          </div>

          {/* Duplicate Track for Seamless Loop */}
          <div
            className="flex items-center gap-14 sm:gap-20 md:gap-24 pr-14 sm:pr-20 md:pr-24 shrink-0"
            aria-hidden="true"
          >
            {trackLogos.map((client, index) => (
              <div
                key={`track-b-${client.name}-${index}`}
                className="group flex shrink-0 items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={client.src}
                  alt=""
                  className="h-7 sm:h-9 md:h-10 w-auto max-w-[140px] sm:max-w-[170px] object-contain filter opacity-75 group-hover:opacity-100 dark:brightness-0 dark:invert dark:opacity-70 group-hover:dark:opacity-100 transition-all duration-200"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
