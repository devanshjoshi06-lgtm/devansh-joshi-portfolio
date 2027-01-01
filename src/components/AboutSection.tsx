import React, { useState } from 'react';
import { person, tools, interests } from '../content';
import { User, MapPin, Heart, Type, RotateCcw, Wrench } from 'lucide-react';
import { SoftwareLogo } from './SoftwareLogo';

export const AboutSection: React.FC = () => {
  // Playable Brand Headline Tester
  const [testText, setTestText] = useState('DEVANSH JOSHI');
  const [fontWeight, setFontWeight] = useState(900);
  const [letterSpacing, setLetterSpacing] = useState(-1);

  return (
    <section id="about" className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none">
      {/* Bold Highlighted Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
          <User className="size-3.5 text-disc" />
          <span>The Designer</span>
        </div>
        <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
          MEET THE <span className="text-stroke-disc">VISUAL</span>{' '}
          <span className="text-disc">THINKER.</span>
        </h2>
        <p className="mt-0 sm:-mt-1 lg:-mt-1.5 font-sans text-xl sm:text-2xl lg:text-[1.65rem] xl:text-[1.75rem] leading-snug text-mute">
          Clear typography, colorful creative tools, and disciplined studio craft based in Mumbai.
        </p>
      </div>

      {/* BENTO ROW 1: Interactive Type Preview (7 cols) + Software Arsenal (5 cols) */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Top Left: Interactive Type Preview */}
        <div className="lg:col-span-7 rounded-3xl border border-line/80 bg-field/75 p-6 sm:p-8 backdrop-blur-xl shadow-lg flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/50 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-xl bg-disc text-white shadow-sm">
                <Type className="size-4" />
              </span>
              <div>
                <span className="block font-display text-base sm:text-lg font-bold text-ink leading-tight">
                  Interactive Type Preview
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-mute">
                  Click &amp; Type Any Word Live
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs text-mute">
              <label className="flex items-center gap-2">
                <span>Weight</span>
                <input
                  type="range"
                  min="400"
                  max="900"
                  step="100"
                  value={fontWeight}
                  onChange={(e) => setFontWeight(Number(e.target.value))}
                  className="w-20 accent-disc cursor-pointer"
                />
              </label>
              <label className="hidden sm:flex items-center gap-2">
                <span>Track</span>
                <input
                  type="range"
                  min="-3"
                  max="10"
                  value={letterSpacing}
                  onChange={(e) => setLetterSpacing(Number(e.target.value))}
                  className="w-20 accent-disc cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setTestText('DEVANSH JOSHI');
                  setFontWeight(900);
                  setLetterSpacing(-1);
                }}
                className="rounded-full border border-line bg-page p-1.5 hover:text-disc transition-colors cursor-pointer"
                title="Reset type preview"
              >
                <RotateCcw className="size-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-[170px] rounded-2xl border border-line/60 bg-page/90 px-4 py-8 flex items-center justify-center overflow-hidden">
            <input
              type="text"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              style={{
                fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)',
                fontWeight,
                letterSpacing: `${letterSpacing}px`,
                transform: 'scaleX(1.11) scaleY(1.14)',
              }}
              className="w-full bg-transparent text-center font-display uppercase text-ink outline-none placeholder:text-mute/40"
              placeholder="TYPE YOUR BRAND..."
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] sm:text-[11px] text-mute pt-1">
            <span>RALEWAY DISPLAY · A–Z / 0–9</span>
            <span className="text-disc font-bold">WEIGHT {fontWeight} · TRACK {letterSpacing}PX</span>
          </div>
        </div>

        {/* Top Right: Authentic Colorful Adobe & Corel Software Dock */}
        <div className="lg:col-span-5 rounded-3xl border border-line/80 bg-field/75 p-5 sm:p-8 backdrop-blur-xl shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-mute">
              <Wrench className="size-4 text-disc" />
              <span>Software Arsenal</span>
            </div>
            <span className="font-mono text-xs font-bold text-disc">DAILY TOOLS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
            {tools.map((tool) => (
              <div
                key={tool.short}
                className="group flex items-center gap-3.5 rounded-2xl border border-line/70 bg-page/80 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md"
              >
                <SoftwareLogo code={tool.short} size="md" title={tool.name} />
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold text-ink truncate">
                    {tool.name}
                  </div>
                  <div className="font-sans text-xs text-mute truncate">
                    {tool.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BENTO ROW 2: Designer Spotlight / Turning Raw Ideas (7 cols) + Creative Fuel & Interests (5 cols) */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bottom Left: Crisp Designer Spotlight Card */}
        <div className="lg:col-span-7 flex flex-col justify-center overflow-hidden rounded-3xl border border-line/80 bg-field/75 p-6 sm:p-9 backdrop-blur-xl shadow-lg">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-disc/15 border border-disc/30 px-3.5 py-1 font-mono text-xs font-bold text-disc">
                <MapPin className="size-3.5" />
                <span>{person.location}</span>
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl sm:text-[2.5rem] lg:text-[2.95rem] font-black tracking-tight text-ink leading-[1.2] origin-left [transform:scaleX(1.04)_scaleY(1.08)] sm:[transform:scaleX(1.09)_scaleY(1.12)] pr-4 sm:pr-10">
              Turning raw ideas into <span className="text-disc">clean, unforgettable</span> brand visuals.
            </h3>

            <p className="mt-3 font-sans text-base sm:text-lg leading-relaxed text-ink/85">
              {person.shortBio}
            </p>
          </div>
        </div>

        {/* Bottom Right: Tactile Interests Bento Grid */}
        <div className="lg:col-span-5 rounded-3xl border border-line/80 bg-field/75 p-6 sm:p-8 backdrop-blur-xl shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-mute">
              <Heart className="size-4 text-disc" />
              <span>Creative Fuel &amp; Interests</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1">
            {interests.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col items-center justify-center rounded-2xl border border-line/70 bg-page/75 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-disc/50 hover:bg-page"
              >
                <span className="text-3xl transition-transform duration-200 group-hover:scale-125">
                  {item.emoji}
                </span>
                <span className="mt-2 font-display text-sm sm:text-base font-bold text-ink group-hover:text-disc transition-colors">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
