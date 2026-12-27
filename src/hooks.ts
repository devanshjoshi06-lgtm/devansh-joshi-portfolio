import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Sizes the one-line headline to span its parent's width exactly from md breakpoint up.
 * Sets the calculated size as --mega on parent for responsive layout layering.
 */
export function useFitHeadline<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const wide = window.matchMedia('(min-width: 768px)');
    const PROBE = 100;

    const fit = () => {
      if (wide.matches) {
        el.style.fontSize = `${PROBE}px`;
        const styles = getComputedStyle(parent);
        const available = parent.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
        const natural = el.offsetWidth;
        if (natural > 0) {
          el.style.fontSize = `${(PROBE * available) / natural}px`;
        }
      } else {
        el.style.fontSize = '';
      }
      parent.style.setProperty('--mega', getComputedStyle(el).fontSize);
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  return ref;
}

const THEME_KEY = 'devansh-theme';

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved) return saved === 'dark';
    } catch {
      // fallback
    }
    return true; // Default to dark mode for the signature high-contrast portfolio aesthetic
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0e1015' : '#e8ebf1');
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  return [dark, () => setDark((d) => !d)] as const;
}

/**
 * Tracks cursor position relative to screen center (-1 to +1) in a ref and CSS variables
 * without triggering React re-renders on every pointer frame.
 */
export function useCursorParallax() {
  const coordsRef = useRef({ x: 0, y: 0, clientX: 0, clientY: 0 });

  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      coordsRef.current.x = x;
      coordsRef.current.y = y;
      coordsRef.current.clientX = e.clientX;
      coordsRef.current.clientY = e.clientY;
      root.style.setProperty('--cx', x.toFixed(4));
      root.style.setProperty('--cy', y.toFixed(4));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return coordsRef;
}
