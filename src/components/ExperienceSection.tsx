import React from 'react';
import { experience, education } from '../content';
import { Briefcase, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none">
      {/* Bold Highlighted Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
          <Briefcase className="size-3.5 text-disc" />
          <span>Experience &amp; Education</span>
        </div>
        <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
          WHERE I’VE <span className="text-stroke-disc">SHAPED</span>{' '}
          <span className="text-disc">BRANDS.</span>
        </h2>
        <p className="mt-0 sm:-mt-1 lg:-mt-1.5 font-sans text-xl sm:text-2xl lg:text-[1.65rem] xl:text-[1.75rem] leading-snug text-mute">
          Agency, corporate, and studio roles delivering brand creatives across Mumbai.
        </p>
      </div>

      {/* 3-Column Visual Work Experience Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {experience.map((item, idx) => (
          <div
            key={idx}
            data-reveal="pop"
            style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-[0.985] ${
              item.active
                ? 'border-disc/70 bg-gradient-to-br from-disc/10 via-field/90 to-field/80 shadow-lg'
                : 'border-line/80 bg-field/70 hover:border-ink/30'
            }`}
          >
            <div>
              {/* Top Period + Active Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-bold ${
                    item.active
                      ? 'bg-disc text-white shadow-sm'
                      : 'border border-line/70 bg-page/80 text-disc'
                  }`}
                >
                  {item.active && (
                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                  <span>{item.period}</span>
                </span>

                <span className="inline-flex items-center gap-1 font-mono text-xs text-mute">
                  <MapPin className="size-3 text-disc" />
                  <span>{item.location}</span>
                </span>
              </div>

              {/* Company & Role */}
              <div className="mt-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-mute">
                  {item.role}
                </span>
                <h3 className="mt-1 font-display text-xl sm:text-[2rem] lg:text-[2.2rem] font-black tracking-tight text-ink group-hover:text-disc transition-colors origin-left [transform:scaleX(1.04)_scaleY(1.08)] sm:[transform:scaleX(1.10)_scaleY(1.12)] pr-4 sm:pr-8">
                  {item.company}
                </h3>
              </div>

              {/* Crisp 1-Sentence Summary */}
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-ink/85">
                {item.summary}
              </p>
            </div>

            {/* Clean Focus Tags */}
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line/50 pt-5">
              {item.highlights.map((h, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-page/75 px-3 py-1 font-mono text-xs font-medium text-ink"
                >
                  <CheckCircle2 className="size-3.5 text-disc shrink-0" />
                  <span>{h}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Horizontal Education & Training Bar */}
      <div className="mt-8 rounded-3xl border border-line/80 bg-field/65 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-disc mb-5">
          <GraduationCap className="size-4" />
          <span>Academic &amp; Design Foundation</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {education.map((edu, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-line/70 bg-page/70 p-5 transition-all hover:border-disc/40"
            >
              <span className="font-mono text-xs font-bold text-disc">
                {edu.period}
              </span>
              <h4 className="mt-2 font-display text-lg sm:text-xl font-black text-ink">
                {edu.title}
              </h4>
              <span className="mt-1 font-sans text-sm text-mute">
                {edu.institution}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
