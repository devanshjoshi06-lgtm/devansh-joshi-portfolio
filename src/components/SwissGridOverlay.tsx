import React, { useState, useEffect, useRef } from 'react';
import { Grid3X3, Eye, EyeOff, Crosshair, Scan, Sparkles, Columns3, LayoutGrid } from 'lucide-react';

type GridPreset = '12col' | 'golden' | 'modular';

interface HoveredMeta {
  tag: string;
  font: string;
  size: string;
  weight: string;
  box: string;
}

export const SwissGridOverlay: React.FC = () => {
  const [gridVisible, setGridVisible] = useState(false);
  const [preset, setPreset] = useState<GridPreset>('12col');
  const [xray, setXray] = useState(false);
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const [hoveredMeta, setHoveredMeta] = useState<HoveredMeta | null>(null);

  const xLineRef = useRef<HTMLDivElement>(null);
  const yLineRef = useRef<HTMLDivElement>(null);
  const xTickRef = useRef<HTMLDivElement>(null);
  const yTickRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const lastInspectRef = useRef(0);

  // Keyboard shortcut: 'G' toggles Swiss Grid, 'Escape' closes it
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        setGridVisible((v) => !v);
      } else if (e.key === 'Escape') {
        setGridVisible(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync X-Ray outline class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('swiss-xray', gridVisible && xray);
    return () => {
      document.documentElement.classList.remove('swiss-xray');
    };
  }, [gridVisible, xray]);

  // Track viewport size & live cursor crosshairs/element inspector only while grid is active
  useEffect(() => {
    if (!gridVisible) return;

    const updateSize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    updateSize();
    window.addEventListener('resize', updateSize);

    const handleMove = (e: PointerEvent) => {
      const cx = Math.round(e.clientX);
      const cy = Math.round(e.clientY);

      if (xLineRef.current) xLineRef.current.style.transform = `translate3d(0, ${cy}px, 0)`;
      if (yLineRef.current) yLineRef.current.style.transform = `translate3d(${cx}px, 0, 0)`;
      if (xTickRef.current) xTickRef.current.style.transform = `translate3d(${cx}px, 0, 0)`;
      if (yTickRef.current) yTickRef.current.style.transform = `translate3d(0, ${cy}px, 0)`;

      // Determine active 12-column index
      if (gridContainerRef.current) {
        const rect = gridContainerRef.current.getBoundingClientRect();
        if (cx >= rect.left && cx <= rect.right) {
          const colIdx = Math.min(11, Math.max(0, Math.floor(((cx - rect.left) / rect.width) * 12)));
          setActiveCol(colIdx);
        } else {
          setActiveCol(null);
        }
      }

      // Throttle element & typography inspection (~60ms)
      const now = performance.now();
      if (now - lastInspectRef.current > 60) {
        lastInspectRef.current = now;
        setMousePos({ x: cx, y: cy });

        const el = document.elementFromPoint(cx, cy) as HTMLElement | null;
        if (el) {
          const cs = window.getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          const primaryFont = cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim() || 'Inter';
          setHoveredMeta({
            tag: el.tagName.toLowerCase(),
            font: primaryFont,
            size: cs.fontSize,
            weight: cs.fontWeight,
            box: `${Math.round(rect.width)}×${Math.round(rect.height)}`,
          });
        }
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, [gridVisible]);

  const xTicks = Array.from({ length: Math.ceil(viewport.w / 100) + 1 }, (_, i) => i * 100);
  const yTicks = Array.from({ length: Math.ceil(viewport.h / 100) + 1 }, (_, i) => i * 100);

  return (
    <>
      {/* Floating Control Dock (Bottom-Right left of WhatsApp, hidden on phones) */}
      <div className="fixed bottom-5 right-18 z-[90] hidden md:flex flex-col items-end gap-2 select-none">
        {gridVisible && (
          <div className="flex items-center gap-1 rounded-full border border-red-500/40 bg-field/95 p-1 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setPreset('12col')}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                preset === '12col'
                  ? 'bg-red-500 text-white shadow-xs'
                  : 'text-ink/75 hover:text-red-500'
              }`}
              title="12-Column Editorial Grid"
            >
              <Columns3 className="size-3" />
              <span>12-Col</span>
            </button>
            <button
              type="button"
              onClick={() => setPreset('golden')}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                preset === 'golden'
                  ? 'bg-red-500 text-white shadow-xs'
                  : 'text-ink/75 hover:text-red-500'
              }`}
              title="Golden Ratio φ (1:1.618) Composition Guides"
            >
              <Sparkles className="size-3" />
              <span>Golden φ</span>
            </button>
            <button
              type="button"
              onClick={() => setPreset('modular')}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                preset === 'modular'
                  ? 'bg-red-500 text-white shadow-xs'
                  : 'text-ink/75 hover:text-red-500'
              }`}
              title="6×4 Bauhaus Modular Poster Grid"
            >
              <LayoutGrid className="size-3" />
              <span>Modular</span>
            </button>
            <div className="mx-0.5 h-3.5 w-px bg-line" />
            <button
              type="button"
              onClick={() => setXray((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                xray
                  ? 'bg-disc text-white shadow-xs'
                  : 'text-ink/75 hover:text-disc'
              }`}
              title="Toggle Figma-Style Element X-Ray Outlines"
            >
              <Scan className="size-3" />
              <span>X-Ray</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setGridVisible(!gridVisible)}
          className={`group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold tracking-wider uppercase shadow-xl backdrop-blur-xl transition-all duration-300 active:scale-95 cursor-pointer ${
            gridVisible
              ? 'border-red-500/80 bg-red-500/15 text-red-500 shadow-red-500/20'
              : 'border-line/80 bg-field/90 text-ink/80 hover:border-disc hover:text-disc hover:bg-field'
          }`}
          title="Toggle Swiss Design Inspector (Shortcut: G)"
        >
          <Grid3X3 className={`size-3.5 ${gridVisible ? 'animate-pulse text-red-500' : 'text-disc'}`} />
          <span>{gridVisible ? 'GRID: ACTIVE' : 'SWISS GRID'}</span>
          <span className="rounded bg-line/60 px-1 py-0.2 text-[9px] text-mute">G</span>
          {gridVisible ? <EyeOff className="size-3 text-red-500" /> : <Eye className="size-3 text-mute" />}
        </button>
      </div>

      {/* Swiss Design Inspector Overlay */}
      {gridVisible && (
        <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden select-none">
          {/* PRESET 1: 12-COLUMN EDITORIAL GRID + BASELINE */}
          {preset === '12col' && (
            <>
              <div className="mx-auto h-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
                <div
                  ref={gridContainerRef}
                  className="grid h-full grid-cols-6 sm:grid-cols-12 gap-3 sm:gap-4 border-x border-red-500/30"
                >
                  {[...Array(12)].map((_, i) => {
                    const isHoveredCol = activeCol === i;
                    return (
                      <div
                        key={i}
                        className={`relative h-full border-x transition-colors duration-150 flex flex-col justify-between p-1.5 pt-8 pb-8 ${
                          isHoveredCol
                            ? 'border-red-500/60 bg-red-500/[0.08]'
                            : 'border-red-500/20 bg-red-500/[0.025]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[9px] font-bold ${
                            isHoveredCol ? 'text-red-500' : 'text-red-500/60'
                          }`}
                        >
                          C_{String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[8px] text-red-500/40 text-center">
                          COL {i + 1}
                        </span>
                        <span className="font-mono text-[9px] text-red-500/60 text-right font-bold">
                          8.33%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* 24px Baseline Lines */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(239, 68, 68, 0.35) 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </>
          )}

          {/* PRESET 2: GOLDEN RATIO φ (1:1.618) + DIAGONAL ARMATURE */}
          {preset === 'golden' && (
            <div className="absolute inset-0">
              {/* Vertical Phi Lines */}
              {[23.6, 38.2, 50, 61.8, 76.4].map((pct) => (
                <div
                  key={`v-${pct}`}
                  className={`absolute top-0 bottom-0 w-px ${
                    pct === 38.2 || pct === 61.8
                      ? 'bg-red-500/55'
                      : pct === 50
                      ? 'bg-disc/40 border-l border-dashed border-disc/50'
                      : 'bg-red-500/25'
                  }`}
                  style={{ left: `${pct}%` }}
                >
                  <span className="absolute top-10 left-1.5 font-mono text-[9px] font-bold text-red-500/80">
                    φ {pct}%
                  </span>
                </div>
              ))}
              {/* Horizontal Phi Lines */}
              {[23.6, 38.2, 50, 61.8, 76.4].map((pct) => (
                <div
                  key={`h-${pct}`}
                  className={`absolute left-0 right-0 h-px ${
                    pct === 38.2 || pct === 61.8
                      ? 'bg-red-500/55'
                      : pct === 50
                      ? 'bg-disc/40'
                      : 'bg-red-500/25'
                  }`}
                  style={{ top: `${pct}%` }}
                >
                  <span className="absolute top-1 left-10 font-mono text-[9px] font-bold text-red-500/80">
                    {pct}%
                  </span>
                </div>
              ))}
              {/* Diagonal Harmonic Armature SVG */}
              <svg className="absolute inset-0 size-full" preserveAspectRatio="none">
                <line x1="0%" y1="0%" x2="100%" y2="100%" stroke="rgba(239,68,68,0.22)" strokeWidth="1" strokeDasharray="6 6" />
                <line x1="100%" y1="0%" x2="0%" y2="100%" stroke="rgba(239,68,68,0.22)" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="50%" cy="50%" r="160" fill="none" stroke="rgba(47,75,240,0.3)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>
          )}

          {/* PRESET 3: 6×4 MODULAR POSTER MATRIX */}
          {preset === 'modular' && (
            <div className="absolute inset-0 p-8 sm:p-10">
              <div className="grid size-full grid-cols-3 sm:grid-cols-6 grid-rows-4 gap-3">
                {[...Array(24)].map((_, idx) => {
                  const row = Math.floor(idx / 6) + 1;
                  const col = (idx % 6) + 1;
                  return (
                    <div
                      key={idx}
                      className="relative rounded-lg border border-red-500/30 bg-red-500/[0.02] p-2 flex flex-col justify-between"
                    >
                      <span className="font-mono text-[9px] font-bold text-red-500/65">
                        M_{row}.{col}
                      </span>
                      <span className="self-end font-mono text-[8px] text-red-500/40">
                        {Math.round(viewport.w / 6)}×{Math.round(viewport.h / 4)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(239, 68, 68, 0.55) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
            </div>
          )}

          {/* LIVE CURSOR HAIRLINE CROSSHAIRS */}
          <div
            ref={xLineRef}
            className="absolute inset-x-0 top-0 h-px bg-red-500/45 will-change-transform"
          />
          <div
            ref={yLineRef}
            className="absolute inset-y-0 left-0 w-px bg-red-500/45 will-change-transform"
          />

          {/* TOP PIXEL RULER */}
          <div className="absolute top-0 right-0 left-7 h-6 border-b border-red-500/30 bg-field/85 backdrop-blur-md">
            {xTicks.map((x) => (
              <div
                key={x}
                className="absolute top-0 bottom-0 border-l border-red-500/35 pl-1 font-mono text-[8px] leading-6 text-red-500/75"
                style={{ left: `${x}px` }}
              >
                {x}
              </div>
            ))}
            <div
              ref={xTickRef}
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 will-change-transform"
            />
          </div>

          {/* LEFT PIXEL RULER */}
          <div className="absolute top-6 bottom-0 left-0 w-7 border-r border-red-500/30 bg-field/85 backdrop-blur-md">
            {yTicks.map((y) => (
              <div
                key={y}
                className="absolute right-0 left-0 border-t border-red-500/35 pt-0.5 pl-0.5 font-mono text-[8px] text-red-500/75"
                style={{ top: `${y}px` }}
              >
                {y}
              </div>
            ))}
            <div
              ref={yTickRef}
              className="absolute right-0 left-0 h-0.5 bg-red-500 will-change-transform"
            />
          </div>

          {/* 4-CORNER PRINT CROP / REGISTRATION MARKS */}
          <span className="absolute top-7 left-8 font-mono text-xs text-red-500/70">+</span>
          <span className="absolute top-7 right-2 font-mono text-xs text-red-500/70">+</span>
          <span className="absolute bottom-2 left-8 font-mono text-xs text-red-500/70">+</span>

          {/* BOTTOM-LEFT CMYK PRESS CALIBRATION STRIP */}
          <div className="absolute bottom-4 left-10 flex items-center gap-1.5 rounded-full border border-red-500/35 bg-field/90 px-2.5 py-1 shadow-lg backdrop-blur-md">
            <span className="size-2.5 rounded-full bg-cyan-400" title="Cyan" />
            <span className="size-2.5 rounded-full bg-pink-500" title="Magenta" />
            <span className="size-2.5 rounded-full bg-yellow-400" title="Yellow" />
            <span className="size-2.5 rounded-full bg-ink" title="Key (Black)" />
            <span className="ml-1 font-mono text-[9px] font-bold tracking-wider text-ink/80">
              CMYK // 300DPI
            </span>
          </div>

          {/* TOP-LEFT LIVE TYPOGRAPHY & ELEMENT INSPECTOR HUD */}
          <div className="absolute top-20 left-10 max-w-xs rounded-2xl border border-red-500/40 bg-field/92 px-3.5 py-2.5 font-mono text-[10px] text-ink shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 font-bold text-red-500">
              <Crosshair className="size-3.5 animate-spin-slow" />
              <span>
                SWISS INSPECTOR //{' '}
                {preset === '12col' ? '12-COL' : preset === 'golden' ? 'GOLDEN φ' : 'MODULAR 6×4'}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-mute">
              <span>X: <strong className="text-ink">{mousePos.x}px</strong></span>
              <span>Y: <strong className="text-ink">{mousePos.y}px</strong></span>
              {preset === '12col' && activeCol !== null && (
                <span className="text-red-500 font-bold">
                  COL: C_{String(activeCol + 1).padStart(2, '0')}
                </span>
              )}
            </div>
            {hoveredMeta && (
              <div className="mt-2 border-t border-line pt-1.5 text-[9.5px] leading-relaxed">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-red-500/15 px-1.5 py-0.5 font-bold text-red-500">
                    &lt;{hoveredMeta.tag}&gt;
                  </span>
                  <span className="text-mute">{hoveredMeta.box}px</span>
                </div>
                <div className="mt-1 truncate text-ink/90">
                  {hoveredMeta.font} · {hoveredMeta.size} · w{hoveredMeta.weight}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
