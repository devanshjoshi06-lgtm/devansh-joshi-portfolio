import React, { useState } from 'react';
import { person, quickStats } from '../content';
import { ArrowUpRight, Sparkles, MapPin } from 'lucide-react';
import { SoftwareLogo } from './SoftwareLogo';

const CORE_LOGOS = [
  { code: 'Ps', label: 'Adobe Photoshop' },
  { code: 'Ai', label: 'Adobe Illustrator' },
  { code: 'Id', label: 'Adobe InDesign' },
  { code: 'Lr', label: 'Adobe Lightroom' },
  { code: 'Cdr', label: 'CorelDRAW' },
];

export const QuickFacts: React.FC = () => {
  const [tiltIndex, setTiltIndex] = useState<number | null>(null);
  const [tiltStyle, setTiltStyle] = useState<{ [key: number]: { x: number; y: number } }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    setTiltIndex(idx);
    setTiltStyle((prev) => ({
      ...prev,
      [idx]: { x: x * 12, y: -y * 12 },
    }));
  };

  const handleMouseLeave = (idx: number) => {
    setTiltIndex(null);
    setTiltStyle((prev) => ({
      ...prev,
      [idx]: { x: 0, y: 0 },
    }));
  };

  return (
    <section className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-6 pb-10 select-none">
      {/* Studio Availability Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line/80 bg-field/80 px-5 py-3.5 shadow-sm backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-500 dark:text-emerald-400">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>{person.availability}</span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-1.5 font-sans text-sm font-medium text-mute">
            <MapPin className="size-3.5 text-disc" />
            <span>{person.location} · Open for Creative Projects</span>
          </span>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-disc px-5 py-2 font-mono text-xs font-bold tracking-wider text-white uppercase shadow-md transition-all hover:bg-disc/90 hover:scale-105 active:scale-95"
        >
          <Sparkles className="size-3.5" />
          <span>Hire Me</span>
          <ArrowUpRight className="size-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* 4 Clean Highlight Metric Tiles */}
      <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 perspective-1000">
        {quickStats.map((stat, i) => {
          const tilt = tiltStyle[i] || { x: 0, y: 0 };
          const isHovered = tiltIndex === i;

          return (
            <div
              key={i}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
              style={{
                transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) translateZ(${isHovered ? '8px' : '0px'})`,
                transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s ease-out',
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line/80 bg-field/70 p-5 sm:p-6 backdrop-blur-md cursor-pointer transition-shadow duration-300 hover:border-disc/50 hover:shadow-xl"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-disc">
                {stat.label}
              </span>

              <div className="mt-3">
                {stat.value === 'toolkit' ? (
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 py-0.5">
                    {CORE_LOGOS.map((app) => (
                      <SoftwareLogo key={app.code} code={app.code} size="sm" title={app.label} />
                    ))}
                  </div>
                ) : (
                  <div className="font-display text-2xl sm:text-3xl font-black tracking-tight text-ink group-hover:text-disc transition-colors">
                    {stat.value}
                  </div>
                )}
                <p className="mt-1.5 font-sans text-xs sm:text-sm text-mute leading-snug">
                  {stat.sub}
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-disc scale-x-0 transition-transform duration-300 group-hover:scale-x-100 origin-left" />
            </div>
          );
        })}
      </div>

      {/* Clean Single Kinetic Specialty Strip */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-line/70 bg-page/50 py-3 backdrop-blur-md">
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
        >
          <div className="animate-marquee flex items-center gap-10 font-display text-sm sm:text-base font-black uppercase tracking-wider text-ink/85 whitespace-nowrap">
            <span>✦ SOCIAL CREATIVES</span>
            <span className="text-disc">✦ BROCHURES & FLYERS</span>
            <span>✦ EVENT POSTERS</span>
            <span className="text-disc">✦ VISITING CARDS</span>
            <span>✦ PPT PRESENTATIONS</span>
            <span className="text-disc">✦ PHOTO RETOUCHING</span>
            <span>✦ VECTOR REDRAWING</span>
            <span>✦ SOCIAL CREATIVES</span>
            <span className="text-disc">✦ BROCHURES & FLYERS</span>
            <span>✦ EVENT POSTERS</span>
            <span className="text-disc">✦ VISITING CARDS</span>
          </div>
        </div>
      </div>
    </section>
  );
};
