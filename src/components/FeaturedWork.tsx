import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  brandShowcases,
  workPieces,
  BrandShowcase,
  WorkPiece,
  WorkType,
} from '../content';
import {
  ArrowUpRight,
  FolderGit2,
  X,
  Check,
  Eye,
  Layers,
  Palette,
  Type,
  Building2,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

type ViewMode = 'brand' | 'type';

const isVideoSrc = (src: string) => /\.(mp4|webm|mov)(\?|$)/i.test(src);

const WORK_TYPES: ('All' | WorkType)[] = [
  'All',
  'Brand Identity',
  'Social Media Posts',
  'Brochures & Print',
  'Wall Designs',
  'Mailers & Decks',
  'Event Posters',
];

export const FeaturedWork: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('brand');
  const [selectedType, setSelectedType] = useState<'All' | WorkType>('All');
  const [activeBrand, setActiveBrand] = useState<BrandShowcase | null>(null);
  const [modalTypeFilter, setModalTypeFilter] = useState<'All' | WorkType>('All');
  const [previewState, setPreviewState] = useState<{
    piece: WorkPiece;
    brand: BrandShowcase;
    slideIndex: number;
  } | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [cardTilt, setCardTilt] = useState<{ [key: string]: { x: number; y: number } }>({});

  const filteredPieces = useMemo(() => {
    if (selectedType === 'All') return workPieces;
    return workPieces.filter((p) => p.type === selectedType);
  }, [selectedType]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { All: workPieces.length };
    for (const p of workPieces) {
      counts[p.type] = (counts[p.type] || 0) + 1;
    }
    return counts;
  }, []);

  const brandPiecesMap = useMemo(() => {
    const map: Record<string, WorkPiece[]> = {};
    for (const p of workPieces) {
      if (!map[p.brandId]) map[p.brandId] = [];
      map[p.brandId].push(p);
    }
    return map;
  }, []);

  const openBrandModal = (brand: BrandShowcase, initialType: 'All' | WorkType = 'All') => {
    setActiveBrand(brand);
    setModalTypeFilter(initialType);
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>, id: string) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    setCardTilt((prev) => ({
      ...prev,
      [id]: { x: x * 8, y: -y * 8 },
    }));
  };

  const handleCardMouseLeave = (id: string) => {
    setHoveredCardId(null);
    setCardTilt((prev) => ({
      ...prev,
      [id]: { x: 0, y: 0 },
    }));
  };

  useEffect(() => {
    if (!activeBrand && !previewState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewState) {
          setPreviewState(null);
        } else {
          setActiveBrand(null);
        }
        return;
      }
      if (previewState) {
        const slides =
          previewState.piece.gallery && previewState.piece.gallery.length > 0
            ? previewState.piece.gallery
            : previewState.piece.image
              ? [previewState.piece.image]
              : [];
        if (slides.length > 1) {
          if (e.key === 'ArrowRight') {
            setPreviewState((prev) =>
              prev ? { ...prev, slideIndex: (prev.slideIndex + 1) % slides.length } : null
            );
          } else if (e.key === 'ArrowLeft') {
            setPreviewState((prev) =>
              prev
                ? { ...prev, slideIndex: (prev.slideIndex - 1 + slides.length) % slides.length }
                : null
            );
          }
        }
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeBrand, previewState]);

  const activeBrandPieces = activeBrand ? brandPiecesMap[activeBrand.id] || [] : [];
  const activeBrandTypes: ('All' | WorkType)[] = [
    'All',
    ...Array.from(new Set(activeBrandPieces.map((p) => p.type))),
  ];
  const visibleModalPieces =
    modalTypeFilter === 'All'
      ? activeBrandPieces
      : activeBrandPieces.filter((p) => p.type === modalTypeFilter);

  return (
    <section
      id="work"
      className="relative z-30 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 sm:py-20 select-none"
    >
      {/* Editorial Section Header + Dual-View Toggle */}
      <div data-reveal="up" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
            <FolderGit2 className="size-3.5 text-disc" />
            <span>Selected Work</span>
          </div>
          <h2 className="mt-3 font-headline text-4xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] font-black uppercase tracking-[-0.03em] text-ink leading-[0.98]">
            WORK THAT <span className="text-stroke-disc">COMMANDS</span>{' '}
            <span className="text-disc">ATTENTION.</span>
          </h2>
        </div>

        {/* Dual View Switcher: By Brand vs By Work Type */}
        <div className="flex flex-col items-start lg:items-end gap-3 shrink-0 w-full sm:w-auto">
          <div className="inline-flex w-full sm:w-auto items-center justify-center gap-1 sm:gap-1.5 rounded-2xl border border-line/80 bg-field/85 p-1.5 backdrop-blur-md shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('brand')}
              className={`flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl px-3 sm:px-4 py-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${
                viewMode === 'brand'
                  ? 'bg-disc text-white shadow-md'
                  : 'text-mute hover:text-ink hover:bg-page/60'
              }`}
            >
              <Building2 className="size-3.5 shrink-0" />
              <span>By Brand ({brandShowcases.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('type')}
              className={`flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl px-3 sm:px-4 py-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${
                viewMode === 'type'
                  ? 'bg-disc text-white shadow-md'
                  : 'text-mute hover:text-ink hover:bg-page/60'
              }`}
            >
              <LayoutGrid className="size-3.5 shrink-0" />
              <span>By Work Type ({workPieces.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Bar when viewing By Work Type */}
      {viewMode === 'type' && (
        <div className="mt-7 flex flex-wrap items-center gap-2 rounded-2xl border border-line/70 bg-field/70 p-2 backdrop-blur-md">
          {WORK_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                selectedType === type
                  ? 'bg-disc text-white shadow-md'
                  : 'text-mute hover:text-ink hover:bg-page/60'
              }`}
            >
              <span>{type}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  selectedType === type
                    ? 'bg-white/20 text-white'
                    : 'bg-page text-ink/70'
                }`}
              >
                {typeCounts[type] || 0}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* VIEW 1: BRAND-WISE SHOWCASE (Minimalist Showstopper Grid, Exact 1–6 Sequence) */}
      {viewMode === 'brand' && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 perspective-1000">
          {brandShowcases.map((brand, idx) => {
            const tilt = cardTilt[brand.id] || { x: 0, y: 0 };
            const isHovered = hoveredCardId === brand.id;

            // Balanced Asymmetric Editorial Spans across 6 cards (7+5, 5+7, 7+5)
            const colSpanClass =
              idx === 0 || idx === 3 || idx === 4 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <div
                key={brand.id}
                data-reveal="pop"
                style={{ transitionDelay: `${(idx % 2) * 110}ms` }}
                className={colSpanClass}
              >
                <article
                  onClick={() => openBrandModal(brand)}
                  onMouseEnter={() => setHoveredCardId(brand.id)}
                  onMouseMove={(e) => handleCardMouseMove(e, brand.id)}
                  onMouseLeave={() => handleCardMouseLeave(brand.id)}
                  style={{
                    transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) translateZ(${
                      isHovered ? '10px' : '0px'
                    })`,
                    transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.45s ease-out',
                  }}
                  className="h-full group relative flex flex-col overflow-hidden rounded-3xl border border-line/80 bg-field/70 backdrop-blur-md cursor-pointer transition-all duration-300 hover:border-disc/50 hover:shadow-2xl active:scale-[0.99]"
                >
                {/* Edge-to-Edge Showstopper Artboard Stage */}
                <div className="relative h-64 sm:h-84 lg:h-[24rem] w-full overflow-hidden bg-[#080b12]">
                  {brand.coverImage ? (
                    <img
                      src={brand.coverImage}
                      alt={brand.name}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <BrandArtboardPreview brand={brand} />
                  )}

                  {/* Subtle Hover Explore Pill (Compact always-available hint on mobile, full center pill on hover) */}
                  <div className="pointer-events-none absolute inset-0 z-30 flex items-end justify-center pb-4 sm:pb-5 bg-gradient-to-t from-black/45 sm:from-black/55 via-transparent to-transparent opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/95 px-3.5 sm:px-4 py-1.5 sm:py-2 font-mono text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-950 shadow-2xl uppercase backdrop-blur-md">
                      <Eye className="size-3 sm:size-3.5 text-disc" />
                      <span>Explore Works</span>
                    </span>
                  </div>
                </div>

                {/* Minimalist Footer Bar: Brand Name + Arrow Only */}
                <div className="flex items-center justify-between gap-3 sm:gap-4 border-t border-line/60 px-5 py-4 sm:px-7 sm:py-5">
                  <h3 className="min-w-0 font-display text-[1.35rem] sm:text-[1.95rem] font-black tracking-tight text-ink group-hover:text-disc transition-colors origin-left [transform:scaleX(1.04)_scaleY(1.08)] sm:[transform:scaleX(1.10)_scaleY(1.12)] pr-3 sm:pr-5">
                    {brand.name}
                  </h3>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-page border border-line/70 text-ink transition-all duration-300 group-hover:bg-disc group-hover:text-white group-hover:border-disc group-hover:rotate-12">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </article>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: WORK-TYPE GALLERY ACROSS ALL BRANDS (Clean Minimalist Cards) */}
      {viewMode === 'type' && (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPieces.map((piece, idx) => {
            const parentBrand = brandShowcases.find((b) => b.id === piece.brandId);
            if (!parentBrand) return null;

            return (
              <div
                key={piece.id}
                data-reveal="pop"
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
              >
                <article
                  onClick={() => openBrandModal(parentBrand, piece.type)}
                  className="h-full group relative flex flex-col overflow-hidden rounded-3xl border border-line/80 bg-field/70 backdrop-blur-md cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-disc/50 hover:shadow-2xl"
                >
                {/* Clean Artwork Stage */}
                <div className="relative h-64 w-full overflow-hidden bg-[#0b0e17]">
                  {piece.image ? (
                    <>
                      <img
                        src={piece.image}
                        alt={piece.title}
                        className="size-full object-contain bg-[#140e12] transition-transform duration-500 group-hover:scale-105"
                      />
                      {piece.gallery && piece.gallery.length > 1 && (
                        <span className="absolute top-3 right-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-md">
                          1 / {piece.gallery.length}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewState({ piece, brand: parentBrand, slideIndex: 0 });
                        }}
                        aria-label={`Full preview ${piece.title}`}
                        title="Full Preview"
                        className="absolute top-3 left-3 z-20 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[10px] font-bold text-white border border-white/15 backdrop-blur-md opacity-90 hover:opacity-100 hover:bg-disc transition-all cursor-pointer"
                      >
                        <Maximize2 className="size-3" />
                        <span>Full Preview</span>
                      </button>
                    </>
                  ) : (
                    <WorkPiecePreview piece={piece} brand={parentBrand} />
                  )}
                </div>

                {/* Minimalist Footer: Title + Arrow */}
                <div className="flex items-center justify-between gap-3 border-t border-line/60 px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg sm:text-xl font-black tracking-tight text-ink group-hover:text-disc transition-colors">
                      {piece.title}
                    </h3>
                    <span className="font-mono text-[11px] font-medium text-mute">
                      {piece.brandName}
                    </span>
                  </div>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-page border border-line/70 text-ink transition-all group-hover:bg-disc group-hover:text-white group-hover:border-disc">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </article>
              </div>
            );
          })}
        </div>
      )}

      {/* --- BRAND SHOWCASE MODAL (ALL WORKS FOR SELECTED BRAND) --- */}
      {activeBrand &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md transition-all cursor-pointer select-none"
            onClick={() => setActiveBrand(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-line/80 bg-field shadow-2xl p-5 sm:p-9 text-ink cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveBrand(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 flex size-9 items-center justify-center rounded-full border border-line bg-page text-ink hover:bg-line/40 active:scale-95 transition-all cursor-pointer"
                aria-label="Close Brand Showcase"
              >
                <X className="size-4" />
              </button>

              {/* Brand Header */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-disc px-3 py-1 font-mono text-xs font-bold text-white uppercase">
                  {activeBrand.order} // BRAND SHOWCASE
                </span>
                <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mute">
                  {activeBrand.role} · {activeBrand.year}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-ink">
                    {activeBrand.name}
                  </h2>
                  <p className="mt-1.5 font-sans text-base text-mute max-w-2xl">
                    {activeBrand.desc}
                  </p>
                </div>
                <div className="shrink-0 flex items-center justify-center">
                  <img
                    src={activeBrand.logo}
                    alt={activeBrand.name}
                    className="h-16 sm:h-20 w-auto max-w-[280px] object-contain dark:brightness-0 dark:invert dark:opacity-95 transition-all duration-200"
                  />
                </div>
              </div>

              {/* SEAMLESS GAPLESS VERTICAL MOODBOARD (e.g. Bombay Coffee Co.) */}
              {activeBrand.moodboard && activeBrand.moodboard.length > 0 ? (
                <div className="mt-6 flex flex-col gap-0 overflow-hidden rounded-2xl border border-line/60 bg-[#2b1810]">
                  {activeBrand.moodboard.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${activeBrand.name} Moodboard — Section ${idx + 1}`}
                      onClick={() =>
                        setPreviewState({
                          piece: {
                            id: `${activeBrand.id}-moodboard`,
                            brandId: activeBrand.id,
                            brandName: activeBrand.name,
                            type: 'Brand Identity',
                            title: `${activeBrand.name} — Brand Moodboard`,
                            year: activeBrand.year,
                            desc: activeBrand.desc,
                            image: activeBrand.moodboard![0],
                            gallery: activeBrand.moodboard,
                          },
                          brand: activeBrand,
                          slideIndex: idx,
                        })
                      }
                      className="block w-full h-auto m-0 p-0 cursor-zoom-in"
                    />
                  ))}
                </div>
              ) : (
                <>
                  {/* In-Modal Filter by Deliverable Type */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-line/60 py-4">
                    <span className="mr-1 font-mono text-[11px] font-bold text-mute uppercase flex items-center gap-1.5">
                      <Layers className="size-3.5 text-disc" />
                      <span>Deliverables:</span>
                    </span>
                    {activeBrandTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setModalTypeFilter(type)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          modalTypeFilter === type
                            ? 'bg-disc text-white shadow-xs'
                            : 'border border-line bg-page text-mute hover:text-ink'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  {/* Brand Deliverables Grid */}
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {visibleModalPieces.map((piece) => (
                      <div
                        key={piece.id}
                        className="rounded-2xl border border-line/70 bg-page/60 overflow-hidden flex flex-col"
                      >
                        <ModalPieceVisual
                          piece={piece}
                          brand={activeBrand}
                          onOpenPreview={(slideIndex) =>
                            setPreviewState({ piece, brand: activeBrand, slideIndex })
                          }
                        />
                        <div className="px-4 py-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] font-bold text-disc uppercase tracking-wider">
                            {piece.type}
                          </span>
                          <span className="font-mono text-[10.5px] text-mute">{piece.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Typography & Swatches */}
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line/60 bg-page/50 p-5">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-mute uppercase">
                        <Type className="size-3.5 text-disc" />
                        <span>Typography &amp; Tools</span>
                      </div>
                      <p className="mt-2 font-display text-lg font-bold text-ink">
                        {activeBrand.typography}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeBrand.tools.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line bg-field px-2.5 py-0.5 font-mono text-[10.5px] text-mute"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line/60 bg-page/50 p-5">
                      <div className="flex items-center justify-between font-mono text-xs font-bold text-mute uppercase">
                        <span className="flex items-center gap-2">
                          <Palette className="size-3.5 text-disc" />
                          <span>Brand Palette</span>
                        </span>
                        {copiedHex && (
                          <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
                            <Check className="size-3" /> Copied {copiedHex}
                          </span>
                        )}
                      </div>
                      <div
                        className={`mt-3 grid gap-2 ${
                          activeBrand.colors.length === 3 ? 'grid-cols-3' : 'grid-cols-4'
                        }`}
                      >
                        {activeBrand.colors.map((c, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleCopyHex(c.hex)}
                            className="group flex flex-col items-center gap-1 rounded-xl border border-line/60 p-2 hover:border-disc cursor-pointer"
                          >
                            <div
                              className="size-6 rounded-md border border-white/10"
                              style={{ backgroundColor: c.hex }}
                            />
                            <span className="font-mono text-[10px] font-semibold text-ink">
                              {c.hex}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-4 border-t border-line/60 pt-5">
                <a
                  href="#contact"
                  onClick={() => setActiveBrand(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-disc px-6 py-2.5 font-mono text-xs font-bold tracking-wider text-white uppercase hover:bg-disc/90 active:scale-95 transition-all"
                >
                  <span>Request Similar Design</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* --- FULL-SCREEN ARTWORK LIGHTBOX PREVIEW --- */}
      {previewState &&
        typeof document !== 'undefined' &&
        (() => {
          const { piece, brand, slideIndex } = previewState;
          const slides =
            piece.gallery && piece.gallery.length > 0
              ? piece.gallery
              : piece.image
                ? [piece.image]
                : [];
          if (slides.length === 0) return null;
          const total = slides.length;
          const safeIndex = Math.min(slideIndex, total - 1);
          const activeSrc = slides[safeIndex];

          return createPortal(
            <div
              className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8 backdrop-blur-xl select-none"
              onClick={() => setPreviewState(null)}
              role="dialog"
              aria-modal="true"
              aria-label={`Full Preview — ${piece.title}`}
            >
              {/* Top Bar */}
              <div
                className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between gap-4 z-20"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-disc px-3.5 py-1 font-mono text-[11px] font-bold text-white uppercase">
                    {brand.name}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white/90 uppercase">
                    {piece.type}
                  </span>
                  {total > 1 && (
                    <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] font-bold text-white">
                      {safeIndex + 1} / {total}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewState(null)}
                  aria-label="Close Full Preview"
                  className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Full-Resolution Artwork Stage */}
              <div
                className="relative flex max-h-[82vh] max-w-[92vw] items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {isVideoSrc(activeSrc) ? (
                  <video
                    src={activeSrc}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[82vh] max-w-[92vw] w-auto h-auto rounded-xl object-contain shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
                  />
                ) : (
                  <img
                    src={activeSrc}
                    alt={`${piece.title} — Full Preview ${safeIndex + 1} of ${total}`}
                    className="max-h-[82vh] max-w-[92vw] w-auto h-auto rounded-xl object-contain shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
                  />
                )}

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewState((prev) =>
                          prev ? { ...prev, slideIndex: (safeIndex - 1 + total) % total } : null
                        )
                      }
                      aria-label="Lightbox previous slide"
                      className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 flex size-10 sm:size-11 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-disc hover:border-disc active:scale-95 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewState((prev) =>
                          prev ? { ...prev, slideIndex: (safeIndex + 1) % total } : null
                        )
                      }
                      aria-label="Lightbox next slide"
                      className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 flex size-10 sm:size-11 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-disc hover:border-disc active:scale-95 transition-all cursor-pointer"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Pagination Dots */}
              {total > 1 && (
                <div
                  className="mt-4 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-md"
                  onClick={(e) => e.stopPropagation()}
                >
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setPreviewState((prev) => (prev ? { ...prev, slideIndex: idx } : null))
                      }
                      aria-label={`Lightbox go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>,
            document.body
          );
        })()}
    </section>
  );
};

// --- BESPOKE STUDIO SHOWSTOPPER ARTBOARD COMPOSITIONS ---
const BrandArtboardPreview: React.FC<{ brand: BrandShowcase }> = ({ brand }) => {
  switch (brand.id) {
    case 'big-media':
      return (
        <div className="relative size-full overflow-hidden bg-[#18181b] select-none flex items-center justify-center px-5 py-6">
          {/* Matte Charcoal Studio Backdrop */}
          <img
            src="/work/big-media/thumb/bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Warm Orange & Amber Studio Spotlights */}
          <div className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 size-72 rounded-full bg-[#f06f33]/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 -left-10 size-56 rounded-full bg-[#f06f33]/18 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 -right-10 size-56 rounded-full bg-[#f59e0b]/15 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-foil-shimmer" />
          </div>

          {/* 3-Column Composition: Left Card · Center Logo · Right Card */}
          <div className="relative z-10 flex w-full max-w-[660px] items-center justify-between gap-2 sm:gap-4">
            {/* Left Social Card: Power Creator Awards */}
            <div className="relative flex-1 max-w-[200px] sm:max-w-[220px] -rotate-6 -translate-y-1 transition-all duration-500 ease-out group-hover:-rotate-10 group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float">
                <div className="overflow-hidden rounded-xl border border-[#f06f33]/35 bg-[#121216] shadow-[0_22px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/10 transition-all duration-500 group-hover:border-[#f06f33]/75 group-hover:shadow-[0_25px_60px_rgba(240,111,51,0.28)]">
                  <img
                    src="/work/big-media/thumb/post-1.jpg"
                    alt="B.I.G Media — Power Creator Awards"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Center Brand Wordmark */}
            <div className="relative z-20 flex shrink-0 flex-col items-center justify-center px-1 sm:px-3 transition-transform duration-500 ease-out group-hover:scale-110">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[#f06f33]/25 blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
              <img
                src="/work/big-media/thumb/logo.png"
                alt="B.I.G Media"
                className="relative h-9 sm:h-16 lg:h-[4.5rem] w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
              />
            </div>

            {/* Right Social Card: Creator of the Month */}
            <div className="relative flex-1 max-w-[200px] sm:max-w-[220px] rotate-6 translate-y-1 transition-all duration-500 ease-out group-hover:rotate-10 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float" style={{ animationDelay: '1.15s' }}>
                <div className="overflow-hidden rounded-xl border border-[#f59e0b]/35 bg-[#121216] shadow-[0_22px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/10 transition-all duration-500 group-hover:border-[#f59e0b]/75 group-hover:shadow-[0_25px_60px_rgba(245,158,11,0.25)]">
                  <img
                    src="/work/big-media/thumb/post-2.jpg"
                    alt="B.I.G Media — Creator of the Month"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'bombay-coffee':
      return (
        <div className="relative size-full overflow-hidden bg-[#e0b385] select-none flex flex-col items-center justify-between pt-5 pb-4 px-5">
          {/* Warm Crema Background Layer */}
          <img
            src="/work/bombay-coffee/thumb/bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Subtle Studio Vignette & Deep Espresso Horizon Curve */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(255,244,230,0.45)_0%,rgba(56,29,18,0.16)_70%,rgba(56,29,18,0.34)_100%)]" />
          <div className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 h-36 w-[135%] rounded-[100%] bg-[#381d12]/90 shadow-[0_-12px_40px_rgba(56,29,18,0.35)] transition-transform duration-700 group-hover:translate-y-1" />

          {/* Animated Warm Gold Ambient Aura Behind Jars */}
          <div className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 size-64 rounded-full bg-[radial-gradient(circle,rgba(255,236,214,0.65)_0%,rgba(224,179,133,0)_70%)] blur-xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Foil Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-foil-shimmer" />
          </div>

          {/* Top Hero Brand Wordmark */}
          <div className="relative z-10 flex flex-col items-center transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]">
            <img
              src="/work/bombay-coffee/thumb/logo.png"
              alt="Bombay Coffee Co."
              className="h-10 sm:h-14 w-auto object-contain drop-shadow-[0_6px_14px_rgba(56,29,18,0.18)]"
            />
          </div>

          {/* Floating Coffee Packaging Jars Duo */}
          <div className="relative z-10 mt-1 flex items-end justify-center gap-3 sm:gap-5">
            {/* Left Jar: Iconic Espresso */}
            <div className="relative flex flex-col items-center transition-all duration-500 ease-out -rotate-6 translate-y-1 group-hover:-rotate-12 group-hover:-translate-x-3 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float">
                <img
                  src="/work/bombay-coffee/thumb/iconic-espresso.png"
                  alt="Bombay Coffee Co. Iconic Espresso"
                  className="h-28 sm:h-44 lg:h-48 w-auto object-contain drop-shadow-[0_18px_28px_rgba(24,10,5,0.48)]"
                />
              </div>
              <div className="mt-1 h-2.5 w-16 sm:w-20 rounded-full bg-black/45 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-black/35" />
            </div>

            {/* Right Jar: Mocha Reserve */}
            <div className="relative flex flex-col items-center transition-all duration-500 ease-out rotate-6 -translate-y-1 group-hover:rotate-12 group-hover:translate-x-3 group-hover:-translate-y-3 group-hover:scale-110">
              <div className="animate-float" style={{ animationDelay: '1.1s' }}>
                <img
                  src="/work/bombay-coffee/thumb/mocha-reserve.png"
                  alt="Bombay Coffee Co. Mocha Reserve"
                  className="h-28 sm:h-44 lg:h-48 w-auto object-contain drop-shadow-[0_20px_30px_rgba(24,10,5,0.55)]"
                />
              </div>
              <div className="mt-1 h-2.5 w-16 sm:w-20 rounded-full bg-black/45 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-black/35" />
            </div>
          </div>

          {/* Subtle Flavor Tags on Espresso Horizon */}
          <div className="relative z-10 flex items-center gap-2 opacity-90 transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-0.5">
            <span className="rounded-full border border-[#e0b385]/40 bg-[#2a140c]/85 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#fbe4cd] uppercase backdrop-blur-sm">
              Iconic Espresso
            </span>
            <span className="rounded-full border border-[#e0b385]/40 bg-[#2a140c]/85 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#e0b385] uppercase backdrop-blur-sm">
              Mocha Reserve
            </span>
          </div>
        </div>
      );

    case 'harjai-technologies':
      return (
        <div className="relative size-full overflow-hidden bg-white select-none flex items-center justify-center px-6 py-5">
          {/* Subtle Corporate-Blue Dot Matrix & Ambient Glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 76, 156, 0.28) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="pointer-events-none absolute -top-12 -right-12 size-64 rounded-full bg-[#0f4c9c]/12 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 size-56 rounded-full bg-[#38bdf8]/15 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-foil-shimmer" />
          </div>

          {/* Balanced 2-Column Editorial Composition: Brand Logo + Showcased Poster */}
          <div className="relative z-10 flex w-full max-w-[640px] items-center justify-center gap-4 sm:gap-10">
            {/* Left Column: Prominent Harjai Technologies Wordmark */}
            <div className="flex flex-col items-start justify-center transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:scale-[1.04]">
              <img
                src="/work/harjai-technologies/thumb/logo.png"
                alt="Harjai Technologies"
                className="h-9 sm:h-16 lg:h-[4.25rem] w-auto object-contain drop-shadow-[0_6px_16px_rgba(15,76,156,0.14)]"
              />
              <div className="mt-3 flex items-center gap-2">
                <span className="h-1 w-8 sm:w-10 rounded-full bg-[#0f4c9c] transition-all duration-500 group-hover:w-14" />
                <span className="h-1 w-3 sm:w-4 rounded-full bg-[#38bdf8]" />
              </div>
            </div>

            {/* Right Column: Floating Layered SHRM Tech 2026 Poster */}
            <div className="relative transition-all duration-500 ease-out rotate-3 group-hover:rotate-6 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:scale-105">
              {/* Offset Depth Frame */}
              <div className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-2.5 sm:translate-y-2.5 rounded-2xl bg-[#0f4c9c]/12 border border-[#0f4c9c]/20 transition-transform duration-500 group-hover:translate-x-3.5 group-hover:translate-y-3.5" />

              <div className="animate-float">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1026] shadow-[0_22px_50px_rgba(15,76,156,0.24)] ring-1 ring-slate-900/5 transition-all duration-500 group-hover:border-[#0f4c9c]/45 group-hover:shadow-[0_28px_60px_rgba(15,76,156,0.36)]">
                  <img
                    src="/work/harjai-technologies/thumb/design-2.jpg"
                    alt="Harjai Technologies — SHRM Tech 2026"
                    className="size-36 sm:size-52 lg:size-56 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'harjai-talent':
      return (
        <div className="relative size-full overflow-hidden bg-[#014489] select-none flex flex-col items-center justify-between pt-5 pb-4 px-5">
          {/* Deep Corporate Blue Backdrop */}
          <img
            src="/work/harjai-talent/thumb/bg.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />

          {/* Subtle Dot Grid & Luminous Sky/Emerald Spotlights */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="pointer-events-none absolute -top-12 -left-10 size-64 rounded-full bg-[#38bdf8]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 -right-10 size-64 rounded-full bg-[#10b981]/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-foil-shimmer" />
          </div>

          {/* Top Center Crisp White Brand Logo */}
          <div className="relative z-10 flex flex-col items-center transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.05]">
            <img
              src="/work/harjai-talent/thumb/logo.png"
              alt="Harjai Talent"
              className="h-9 sm:h-13 lg:h-14 w-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
            />
          </div>

          {/* Floating 2-Card Showcase */}
          <div className="relative z-10 flex w-full max-w-[440px] items-center justify-center gap-3 sm:gap-5 my-auto">
            {/* Left Card: Why Companies Trust Harjai Talent */}
            <div className="relative flex-1 max-w-[140px] sm:max-w-[200px] -rotate-6 translate-y-1 transition-all duration-500 ease-out group-hover:-rotate-10 group-hover:-translate-x-2.5 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float">
                <div className="overflow-hidden rounded-2xl border border-[#38bdf8]/40 bg-[#081a30] shadow-[0_22px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition-all duration-500 group-hover:border-[#38bdf8]/80 group-hover:shadow-[0_25px_60px_rgba(56,189,248,0.35)]">
                  <img
                    src="/work/harjai-talent/thumb/design-1.jpg"
                    alt="Why Companies Trust Harjai Talent"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Card: Top Hiring Trends */}
            <div className="relative flex-1 max-w-[140px] sm:max-w-[200px] rotate-6 -translate-y-1 transition-all duration-500 ease-out group-hover:rotate-10 group-hover:translate-x-2.5 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float" style={{ animationDelay: '1.0s' }}>
                <div className="overflow-hidden rounded-2xl border border-[#38bdf8]/40 bg-[#081a30] shadow-[0_22px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15 transition-all duration-500 group-hover:border-[#38bdf8]/80 group-hover:shadow-[0_25px_60px_rgba(56,189,248,0.35)]">
                  <img
                    src="/work/harjai-talent/thumb/design-2.jpg"
                    alt="Top Hiring Trends Shaping Tech Recruitment"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'harjai-ai':
      return (
        <div className="relative size-full overflow-hidden bg-[#014489] select-none flex flex-col items-center justify-between pt-5 pb-4 px-5">
          {/* Deep Corporate Blue Backdrop */}
          <img
            src="/work/harjai-ai/thumb/bg.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />

          {/* Futuristic Cyber Grid & Cyan/Violet AI Spotlights */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.32) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div className="pointer-events-none absolute -top-12 right-0 size-64 rounded-full bg-[#06b6d4]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 left-0 size-64 rounded-full bg-[#8b5cf6]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-foil-shimmer" />
          </div>

          {/* Top Center Crisp White Brand Logo + AI Pulse */}
          <div className="relative z-10 flex items-center gap-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.05]">
            <img
              src="/work/harjai-ai/thumb/logo.png"
              alt="Harjai.AI"
              className="h-9 sm:h-13 lg:h-14 w-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
            />
            <span className="size-2.5 rounded-full bg-[#22d3ee] shadow-[0_0_12px_#22d3ee] animate-pulse" />
          </div>

          {/* Floating 2-Card AI Showcase */}
          <div className="relative z-10 flex w-full max-w-[440px] items-center justify-center gap-3 sm:gap-5 my-auto">
            {/* Left Card: SHRM Tech — Meet Stella */}
            <div className="relative flex-1 max-w-[140px] sm:max-w-[200px] -rotate-6 translate-y-1 transition-all duration-500 ease-out group-hover:-rotate-10 group-hover:-translate-x-2.5 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float">
                <div className="overflow-hidden rounded-2xl border border-[#22d3ee]/45 bg-[#090d24] shadow-[0_22px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/15 transition-all duration-500 group-hover:border-[#22d3ee]/85 group-hover:shadow-[0_25px_60px_rgba(34,211,238,0.35)]">
                  <img
                    src="/work/harjai-ai/thumb/design-1.jpg"
                    alt="Harjai.AI — Meet Stella"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Card: Reinvent Hiring with AI */}
            <div className="relative flex-1 max-w-[140px] sm:max-w-[200px] rotate-6 -translate-y-1 transition-all duration-500 ease-out group-hover:rotate-10 group-hover:translate-x-2.5 group-hover:-translate-y-2 group-hover:scale-105">
              <div className="animate-float" style={{ animationDelay: '1.0s' }}>
                <div className="overflow-hidden rounded-2xl border border-[#a855f7]/45 bg-[#090d24] shadow-[0_22px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/15 transition-all duration-500 group-hover:border-[#a855f7]/85 group-hover:shadow-[0_25px_60px_rgba(168,85,247,0.35)]">
                  <img
                    src="/work/harjai-ai/thumb/design-2.jpg"
                    alt="Harjai.AI — Reinvent Hiring with AI"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'harjai-global-gurukul':
    default:
      return (
        <div className="relative size-full overflow-hidden bg-white select-none flex items-center justify-center px-6 py-5">
          {/* Subtle Academic-Blue Dot Matrix & Ambient Glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage: 'radial-gradient(rgba(3, 78, 162, 0.28) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="pointer-events-none absolute -top-12 -right-12 size-64 rounded-full bg-[#034ea2]/12 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 size-56 rounded-full bg-[#38bdf8]/15 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Diagonal Specular Shimmer Sweep */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="h-full w-28 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-foil-shimmer" />
          </div>

          {/* Balanced 2-Column Editorial Composition: Brand Logo + Showcased Poster */}
          <div className="relative z-10 flex w-full max-w-[640px] items-center justify-center gap-4 sm:gap-10">
            {/* Left Column: Prominent HGG Wordmark */}
            <div className="flex flex-col items-start justify-center transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:scale-[1.04]">
              <img
                src="/work/hgg/thumb/logo.png"
                alt="HGG — Harjai Global Gurukul"
                className="h-10 sm:h-18 lg:h-20 w-auto object-contain drop-shadow-[0_6px_16px_rgba(3,78,162,0.14)]"
              />
              <div className="mt-3 flex items-center gap-2">
                <span className="h-1 w-8 sm:w-10 rounded-full bg-[#034ea2] transition-all duration-500 group-hover:w-14" />
                <span className="h-1 w-3 sm:w-4 rounded-full bg-[#38bdf8]" />
              </div>
            </div>

            {/* Right Column: Floating Layered Campaign Poster */}
            <div className="relative transition-all duration-500 ease-out rotate-3 group-hover:rotate-6 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:scale-105">
              {/* Offset Depth Frame */}
              <div className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-2.5 sm:translate-y-2.5 rounded-2xl bg-[#034ea2]/12 border border-[#034ea2]/20 transition-transform duration-500 group-hover:translate-x-3.5 group-hover:translate-y-3.5" />

              <div className="animate-float">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_22px_50px_rgba(3,78,162,0.22)] ring-1 ring-slate-900/5 transition-all duration-500 group-hover:border-[#034ea2]/45 group-hover:shadow-[0_28px_60px_rgba(3,78,162,0.34)]">
                  <img
                    src="/work/hgg/thumb/design-1.jpg"
                    alt="HGG — Study in India Campaign"
                    className="size-36 sm:size-52 lg:size-56 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
};

// --- INDIVIDUAL WORK PIECE ARTBOARD FALLBACK ---
const WorkPiecePreview: React.FC<{ piece: WorkPiece; brand: BrandShowcase }> = ({
  piece,
  brand,
}) => {
  return (
    <div
      className="relative size-full flex flex-col items-center justify-center overflow-hidden rounded-xl border bg-[#0d101a] p-4 text-center"
      style={{
        borderColor: `${brand.accent}40`,
        background: `linear-gradient(135deg, ${brand.accent}20 0%, #0d101a 65%)`,
      }}
    >
      <div className="rounded-xl border border-white/15 bg-white/95 px-4 py-2 shadow-md">
        <img
          src={brand.logo}
          alt={brand.name}
          className="h-6 w-auto max-w-[120px] object-contain"
        />
      </div>
      <span
        className="mt-3 font-mono text-[10px] font-bold uppercase tracking-widest"
        style={{ color: brand.accent }}
      >
        {piece.type}
      </span>
      <span className="mt-1 font-display text-sm font-bold text-white/90 line-clamp-1 px-2">
        {piece.title}
      </span>
    </div>
  );
};

// --- MODAL PIECE VISUAL (SUPPORTS ORDERED CAROUSEL SLIDES + FULL PREVIEW TRIGGER) ---
const ModalPieceVisual: React.FC<{
  piece: WorkPiece;
  brand: BrandShowcase;
  onOpenPreview: (slideIndex: number) => void;
}> = ({ piece, brand, onOpenPreview }) => {
  const slides = piece.gallery && piece.gallery.length > 0 ? piece.gallery : piece.image ? [piece.image] : [];
  const [slideIndex, setSlideIndex] = useState(0);

  if (slides.length === 0) {
    return (
      <div className="h-44 sm:h-48 w-full border-b border-line/60 bg-page/90 flex items-center justify-center p-4">
        <WorkPiecePreview piece={piece} brand={brand} />
      </div>
    );
  }

  const total = slides.length;
  const activeSrc = slides[Math.min(slideIndex, total - 1)];

  return (
    <div
      onClick={() => onOpenPreview(slideIndex)}
      className="group/preview relative aspect-square w-full border-b border-line/60 bg-[#140e12] overflow-hidden select-none cursor-zoom-in"
      title="Click to view full preview"
    >
      {isVideoSrc(activeSrc) ? (
        <video
          src={activeSrc}
          controls
          playsInline
          preload="metadata"
          onClick={(e) => e.stopPropagation()}
          className="size-full object-contain"
        />
      ) : (
        <img
          src={activeSrc}
          alt={`${piece.title} — Slide ${slideIndex + 1} of ${total}`}
          className="size-full object-contain transition-transform duration-300 group-hover/preview:scale-[1.02]"
        />
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenPreview(slideIndex);
        }}
        aria-label={`Full preview ${piece.title}`}
        className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[10px] font-bold text-white border border-white/15 backdrop-blur-md opacity-85 group-hover/preview:opacity-100 hover:bg-disc transition-all cursor-pointer"
      >
        <Maximize2 className="size-3" />
        <span>Full Preview</span>
      </button>

      {total > 1 && (
        <>
          <span className="absolute top-3 right-3 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-md">
            {slideIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIndex((i) => (i - 1 + total) % total);
            }}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white border border-white/15 backdrop-blur-md hover:bg-black active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIndex((i) => (i + 1) % total);
            }}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white border border-white/15 backdrop-blur-md hover:bg-black active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>

          <div
            className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1.5 backdrop-blur-md ${
              isVideoSrc(activeSrc) ? 'bottom-14' : 'bottom-3'
            }`}
          >
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
