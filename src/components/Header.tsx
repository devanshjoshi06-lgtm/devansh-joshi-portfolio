import React, { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, person } from '../content';

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ dark, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [hoveredRect, setHoveredRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    opacity: number;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget;
    const navEl = navRef.current;
    if (navEl) {
      const navBox = navEl.getBoundingClientRect();
      const targetBox = target.getBoundingClientRect();
      setHoveredRect({
        left: targetBox.left - navBox.left,
        top: targetBox.top - navBox.top,
        width: targetBox.width,
        height: targetBox.height,
        opacity: 1,
      });
      if (!isHovering) {
        setIsHovering(true);
        setTimeout(() => setHasMoved(true), 30);
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setHasMoved(false);
    setHoveredRect((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <header className="relative z-50 w-full px-2.5 sm:px-3.5 pt-2.5 pb-2 select-none">
      {/* Floating Curved Rectangle Bar Spanning Full Width (Marked Red Lines) */}
      <div
        className="mx-auto flex w-full items-center justify-between rounded-2xl border px-3.5 sm:px-8 py-2.5 sm:py-3 transition-all duration-300"
        style={{
          background: dark
            ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(14, 16, 21, 0.52) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(246, 247, 250, 0.65) 100%)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
          borderColor: dark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(18, 20, 27, 0.12)',
          boxShadow: dark
            ? 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.22), 0 12px 32px -4px rgba(0, 0, 0, 0.45)'
            : 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.85), 0 12px 32px -4px rgba(0, 0, 0, 0.08)',
        }}
      >
        {/* Left Column: Logo & Name */}
        <div className="flex items-center justify-start shrink-0 sm:min-w-[160px] lg:min-w-[200px]">
          <a
            href="#"
            className="group flex items-center gap-2 sm:gap-2.5 font-display transition-transform hover:scale-[1.02] shrink-0"
          >
            <img
              src={dark ? '/logo.png' : '/logo-light.png'}
              alt="Devansh Joshi Logo"
              className="h-7 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span
              className="font-bold text-[18px] sm:text-[22px] tracking-tight text-ink whitespace-nowrap"
              style={{ fontFamily: "'Satoshi', ui-sans-serif, system-ui, sans-serif" }}
            >
              {person.name}
            </span>
          </a>
        </div>

        {/* Center Column: Grouped Nav Links Near Each Other with Sliding Glass Pill (Desktop) */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          onMouseLeave={handleMouseLeave}
          className="relative hidden sm:flex items-center justify-center gap-1 sm:gap-2 p-1 rounded-full"
        >
          {/* Animated Sliding Magnetic Glass Highlight Pill */}
          <div
            className="pointer-events-none absolute rounded-full"
            style={{
              left: `${hoveredRect.left}px`,
              top: `${hoveredRect.top}px`,
              width: `${hoveredRect.width}px`,
              height: `${hoveredRect.height}px`,
              opacity: hoveredRect.opacity,
              transform: hoveredRect.opacity ? 'scale(1)' : 'scale(0.92)',
              transition: hasMoved
                ? 'left 260ms cubic-bezier(0.16, 1, 0.3, 1), width 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease, transform 180ms ease'
                : 'opacity 180ms ease, transform 180ms ease',
              background: dark
                ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(79, 117, 255, 0.22) 100%)'
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(230, 238, 255, 0.85) 100%)',
              borderColor: dark ? 'rgba(79, 117, 255, 0.45)' : 'rgba(79, 117, 255, 0.35)',
              borderWidth: '1px',
              borderStyle: 'solid',
              boxShadow: dark
                ? 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.35), 0 0 18px -2px rgba(79, 117, 255, 0.45), 0 4px 12px rgba(0,0,0,0.3)'
                : 'inset 0 1px 1px 0 rgba(255, 255, 255, 1), 0 0 16px -2px rgba(79, 117, 255, 0.3), 0 4px 10px rgba(0,0,0,0.06)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            {/* Neon Underline Laser Accent on Active/Hovered Pill */}
            <div className="absolute -bottom-[1px] inset-x-2.5 h-[2px] rounded-full bg-disc shadow-[0_0_8px_var(--disc)]" />
          </div>

          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={handleMouseEnter}
              className="relative z-10 rounded-full px-3.5 sm:px-4 py-1.5 font-creative text-[12px] lg:text-[13px] font-bold tracking-[0.12em] text-mute uppercase transition-all duration-200 hover:text-ink active:scale-95 shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Column: Theme Toggle + Mobile Menu Trigger */}
        <div className="flex items-center justify-end gap-2 shrink-0 sm:min-w-[160px] lg:min-w-[200px]">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={dark}
            aria-label="Toggle dark/light mode"
            className="flex h-7 w-12 sm:w-13 items-center rounded-full bg-sun/90 p-0.5 shadow-inner transition-colors duration-300 hover:bg-sun"
          >
            <span
              className={`size-6 rounded-full bg-ink shadow-md transition-transform duration-300 ease-out ${
                dark ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="flex sm:hidden size-8 items-center justify-center rounded-full border border-line/80 bg-page/75 text-ink backdrop-blur-md transition-all duration-200 hover:bg-field active:scale-95"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Expandable Frosted Glass Menu Dropdown */}
      <div
        className={`sm:hidden mx-auto w-full max-w-full overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen
            ? 'mt-2 max-h-96 opacity-100 translate-y-0'
            : 'mt-0 max-h-0 opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div
          className="rounded-2xl border p-3"
          style={{
            background: dark
              ? 'rgba(15, 17, 23, 0.94)'
              : 'rgba(255, 255, 255, 0.96)',
            backdropFilter: 'blur(28px) saturate(190%)',
            WebkitBackdropFilter: 'blur(28px) saturate(190%)',
            borderColor: dark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(18, 20, 27, 0.14)',
            boxShadow: dark
              ? '0 16px 36px -4px rgba(0, 0, 0, 0.6), inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)'
              : '0 16px 36px -4px rgba(0, 0, 0, 0.12), inset 0 1px 1px 0 rgba(255, 255, 255, 0.8)',
          }}
        >
          <div className="flex flex-col gap-1">
            {nav.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  transitionDelay: mobileMenuOpen ? `${idx * 35}ms` : '0ms',
                }}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 font-creative text-[13px] font-bold tracking-[0.12em] text-ink uppercase transition-all hover:bg-disc/10 active:bg-disc/15 active:scale-[0.99]"
              >
                <span>{item.label}</span>
                <span className="text-disc text-xs">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
