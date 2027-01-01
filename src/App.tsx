import { useRef, useEffect } from 'react';
import { useTheme, useCursorParallax } from './hooks';
import Velaris from '@/components/ui/velaris';
import { Header } from './components/Header';
import { HeroAvatar } from './components/HeroAvatar';
import { HeroDesignCanvas } from './components/HeroDesignCanvas';
import { HeroHaziqContent } from './components/HeroHaziqContent';
import { HeroScrollIndicator } from './components/HeroScrollIndicator';
import { QuickFacts } from './components/QuickFacts';
import { ClientWordmarks } from './components/ClientWordmarks';
import { FeaturedWork } from './components/FeaturedWork';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { SwissGridOverlay } from './components/SwissGridOverlay';
import { WhatsAppFloatingButton } from './components/WhatsAppButton';

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const cursorRef = useCursorParallax();
  const ringRef = useRef<HTMLDivElement>(null);

  // Custom ring cursor behavior
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      ring.dataset.on = '1';
    };

    const onPointerDown = () => {
      if (ring) ring.dataset.held = '1';
    };

    const onPointerUp = () => {
      if (ring) ring.dataset.held = '';
    };

    const onMouseLeave = () => {
      if (ring) ring.dataset.on = '';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    document.body.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.body.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Global scroll-triggered pop-out reveal observer
  useEffect(() => {
    const revealImmediatelyIfVisible = (el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.setAttribute('data-revealed', 'true');
        return true;
      }
      return false;
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.setAttribute('data-revealed', 'true');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('[data-reveal]:not([data-revealed="true"])').forEach((el) => {
        if (!revealImmediatelyIfVisible(el)) {
          io.observe(el);
        }
      });
    };

    observeAll();

    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-[100svh] flex flex-col bg-page text-ink transition-colors duration-300 selection:bg-sun selection:text-ink">
      {/* Interactive Ring Cursor */}
      <div
        ref={ringRef}
        data-dark={dark ? '1' : '0'}
        aria-hidden="true"
        className="grab-ring hidden md:block"
      />

      {/* Swiss Typographic 12-Column Grid Overlay & Technical HUD */}
      <SwissGridOverlay />

      {/* Floating WhatsApp Direct Chat Button */}
      <WhatsAppFloatingButton />

      {/* Main Content */}
      <main className="relative flex-1">
        {/* --- HERO SECTION --- */}
        <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-between overflow-hidden pb-8 text-center">
          {/* Velaris Living WebGL Simplex-Noise Gradient Background */}
          <div
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            aria-hidden="true"
            style={{
              maskImage: dark
                ? 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, black 34%, black 86%, transparent 100%)'
                : 'linear-gradient(to bottom, rgba(0,0,0,0.32) 0%, black 34%, black 86%, transparent 100%)',
              WebkitMaskImage: dark
                ? 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, black 34%, black 86%, transparent 100%)'
                : 'linear-gradient(to bottom, rgba(0,0,0,0.32) 0%, black 34%, black 86%, transparent 100%)',
            }}
          >
            <Velaris
              height="100%"
              speed={1.0}
              grain={0.2}
              bg={dark ? '#0e1015' : '#d6e2fb'}
              vignetteColor={dark ? '#0a0c11' : '#c5d6fa'}
              glowStrength={dark ? 0.16 : 0.18}
              colors={
                dark
                  ? ['#1e3a8a', '#2539b8', '#0e7490', '#111827']
                  : ['#3b82f6', '#2563eb', '#06b6d4', '#6366f1']
              }
              className="absolute inset-0 size-full opacity-85 dark:opacity-50"
            />
          </div>

          {/* Subtle Ambient Radial Highlight */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-55"
            aria-hidden="true"
            style={{
              background: dark
                ? 'radial-gradient(circle at 50% 52%, rgba(37, 57, 184, 0.14) 0%, transparent 62%)'
                : 'radial-gradient(circle at 50% 52%, rgba(37, 99, 235, 0.18) 0%, rgba(59, 130, 246, 0.08) 45%, transparent 70%)',
            }}
          />

          {/* Interactive Design Animations Moving with Cursor across Entire Top */}
          <HeroDesignCanvas cursorRef={cursorRef} dark={dark} />

          {/* Floating Glassmorphic Rectangle Navbar Block */}
          <Header dark={dark} onToggleTheme={toggleTheme} />

          {/* Central Hero Stage: Top Bold Big Header + Avatar + Watermark */}
          <div className="relative my-auto flex w-full flex-col items-center justify-center pt-3 sm:pt-4 lg:pt-5 pb-1">
            {/* Top Marked Area: Headline + Body Text (Balanced breathing room below floating header bar) */}
            <div className="relative z-20 w-full text-center px-4 sm:px-6 mt-2 sm:mt-4 lg:mt-5 mb-2 sm:mb-3 select-none max-w-[1720px] mx-auto flex flex-col items-center">
              {/* Mobile Only: Top Announcement Pill from Left Flank */}
              <div className="lg:hidden mb-3 animate-hero-in">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-line/75 bg-field/75 px-3.5 py-1.5 shadow-xs backdrop-blur-md text-[12px] text-ink/90 transition-all active:scale-95"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-sans font-medium text-ink">
                    Available for Freelance Projects
                  </span>
                  <span className="text-mute group-hover:translate-x-0.5 transition-transform text-[10px]">→</span>
                </a>
              </div>

              <h1
                className="animate-hero-in font-black text-[clamp(1.85rem,7.6vw,3rem)] md:text-[clamp(2.2rem,5.4vw,6.2rem)] tracking-[-0.04em] uppercase whitespace-normal md:whitespace-nowrap md:w-fit text-ink leading-[1.06] md:leading-none py-1 md:py-0 mb-2 md:mb-0 transition-colors duration-300 text-balance md:[transform:scaleX(0.92)_scaleY(1.28)] [transform:scaleY(1.18)] origin-center"
                style={{ fontFamily: "'Rubik', 'Syne', sans-serif", animationDelay: '70ms' }}
              >
                <span>DESIGN THAT </span>
                <span
                  className="transition-all duration-300 inline-block px-0.5"
                  style={{
                    WebkitTextStroke: 'clamp(1.6px, 0.22vw, 2.2px) var(--disc)',
                    color: 'transparent',
                  }}
                >
                  MOVES
                </span>
                <span> WITH </span>
                <span className="transition-colors duration-300 text-disc">
                  PURPOSE.
                </span>
              </h1>
              <p
                className="animate-hero-in font-sans text-base sm:text-lg md:text-[clamp(15px,1.88vw,28px)] text-mute font-medium tracking-normal whitespace-normal md:whitespace-nowrap mt-1 md:mt-0.5 max-w-md sm:max-w-xl md:max-w-none text-balance"
                style={{ animationDelay: '140ms' }}
              >
                Crafting intentional brand identities, bespoke typography, and kinetic visual systems that elevate ambitious brands.
              </p>
            </div>

            {/* Centered Avatar Stage with Dimensional Backdrop Watermark directly behind it */}
            <div className="relative z-20 w-full flex items-center justify-center animate-hero-in" style={{ animationDelay: '190ms' }}>
              {/* Dimensional Backdrop Watermark positioned directly behind the avatar's shoulders & collar */}
              <div
                className="pointer-events-none absolute inset-x-0 top-[68%] sm:top-[70%] -translate-y-1/2 z-0 select-none overflow-hidden px-2 text-center transition-transform duration-300 ease-out"
                style={{
                  transform:
                    'translate3d(calc(-50% + calc(var(--cx, 0) * -20px)), calc(-50% + calc(var(--cy, 0) * -6px)), 0)',
                  left: '50%',
                  width: '100%',
                }}
              >
                <div
                  className="headline inline-block text-[clamp(2.8rem,11.5vw,8.2rem)] leading-none tracking-tight uppercase whitespace-nowrap transition-colors duration-300"
                  style={{
                    fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif",
                    color: dark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(0, 0, 0, 0.12)',
                  }}
                >
                  <span>DEVANSH JOSHI</span>
                </div>
              </div>

              {/* Centered Avatar: in foreground (relative z-10) */}
              <div className="relative z-10">
                <HeroAvatar cursorRef={cursorRef} />
              </div>
            </div>

            {/* Mobile / Tablet View (< lg): Centered Haziq-style greeting, Roles & CTAs */}
            <div
              className="relative z-20 mx-auto mt-2 mb-5 max-w-md px-4 text-center lg:hidden flex flex-col items-center animate-hero-in"
              style={{ animationDelay: '260ms' }}
            >
              {/* Stacked Roles from Left Flank rendered prominently on Mobile */}
              <div className="mb-2.5">
                <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-display text-[13px] sm:text-[15px] font-bold tracking-tight text-ink">
                  <span>Graphic Designer</span>
                  <span className="text-disc">•</span>
                  <span>Brand Designer</span>
                  <span className="text-disc">•</span>
                  <span>Visual Thinker</span>
                </span>
              </div>

              <h2 className="font-display text-[24px] sm:text-[28px] font-bold italic tracking-tight text-ink mb-1.5">
                I'm Devansh Joshi!
              </h2>
              <p className="font-sans text-[12.5px] sm:text-[14px] text-mute mb-4 max-w-xs sm:max-w-sm">
                Visual thinker and brand identity designer, starting, building and crafting high-impact visual languages and custom typography.
              </p>

              {/* Action Buttons: Message Me + Selected Projects Badge */}
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="#contact"
                  className="rounded-full bg-ink px-6 py-2.5 text-[13px] font-semibold text-page shadow-md transition-all hover:opacity-90 active:scale-95"
                >
                  Message me
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border border-line/75 bg-field/75 px-3.5 py-2 shadow-xs backdrop-blur-md text-[12px] font-medium text-ink transition-all active:scale-95"
                >
                  <span className="flex -space-x-1.5">
                    <span className="size-4.5 rounded-full bg-disc flex items-center justify-center text-[9px] font-bold text-white">
                      ✦
                    </span>
                    <span className="size-4.5 rounded-full bg-cyan-400 flex items-center justify-center text-[9px] font-black text-slate-900">
                      DJ
                    </span>
                    <span className="size-4.5 rounded-full bg-sun flex items-center justify-center text-[8.5px] font-bold text-slate-900">
                      40+
                    </span>
                  </span>
                  <span className="font-sans font-semibold text-ink">
                    Selected projects
                  </span>
                  <span className="text-mute text-[11px]">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Haziq Qasmi Hero Layout: Left Title & Right Greeting flanking Avatar */}
          <HeroHaziqContent />

          {/* Interactive Scroll Animation Design in Hero Blank Space */}
          <HeroScrollIndicator dark={dark} />

          {/* Bottom Gradient Fade Overlay: melts the bottom of the hero into the next page sheet */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-page/40 to-page z-25"
            aria-hidden="true"
          />
        </section>

        {/* --- NEW PAGE SHEET / CONTAINER (STARTS FROM BELOW WITH ELEVATED CURVED SURFACE) --- */}
        <div
          id="sheet-content"
          className="relative z-30 -mt-8 rounded-t-[36px] sm:rounded-t-[48px] border-t border-line/80 bg-field/85 shadow-[0_-25px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl transition-colors duration-300"
        >
          {/* Sleek Top Sheet Accent Pill / Handle */}
          <div
            className="mx-auto mt-4 h-1.5 w-12 rounded-full bg-line/60"
            aria-hidden="true"
          />

          {/* Live Status & Quick Stats Bar */}
          <div data-reveal="up">
            <QuickFacts />
          </div>

          {/* Client & Outlet Wordmarks */}
          <div data-reveal="up">
            <ClientWordmarks />
          </div>

          {/* Featured Graphic Design Case Studies */}
          <FeaturedWork />

          {/* Creative Capabilities & Services */}
          <div data-reveal="up">
            <ServicesSection />
          </div>

          {/* About Devansh & Design Philosophy */}
          <div data-reveal="up">
            <AboutSection />
          </div>

          {/* Career Journey & Milestones */}
          <div data-reveal="up">
            <ExperienceSection />
          </div>

          {/* Client Feedback & Testimonials */}
          <div data-reveal="up">
            <TestimonialsSection />
          </div>

          {/* Contact & Project Inquiry Footer */}
          <div data-reveal="up">
            <ContactSection />
          </div>
        </div>
      </main>
    </div>
  );
}
