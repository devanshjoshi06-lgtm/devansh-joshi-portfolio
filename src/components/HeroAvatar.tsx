import React, { useEffect, useRef, useState } from 'react';

interface HeroAvatarProps {
  cursorRef: React.MutableRefObject<{ x: number; y: number; clientX: number; clientY: number }>;
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({ cursorRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [jiggle, setJiggle] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const physRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    vx: 0,
    vy: 0,
    springing: false,
    lookX: 0,
    lookY: 0,
  });

  // Continuous 60/120fps GPU compositor loop: zero React renders during stretch or recoil
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let prevRx = 999;
    let prevRy = 999;
    let prevTx = 9999;
    let prevTy = 9999;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      const p = physRef.current;

      // Smooth cursor parallax follow
      const c = cursorRef.current;
      const lookEase = 1 - Math.exp(-20 * dt);
      p.lookX += (c.x - p.lookX) * lookEase;
      p.lookY += (c.y - p.lookY) * lookEase;

      if (isDraggingRef.current) {
        // Ultra-snappy exponential filter removes mouse polling steppiness without feeling heavy
        const dragEase = 1 - Math.exp(-52 * dt);
        p.curX += (p.targetX - p.curX) * dragEase;
        p.curY += (p.targetY - p.curY) * dragEase;
      } else if (p.springing) {
        // Original damped spring curve sub-stepped smoothly at 2.2x speed
        const totalTicks = dt * 60 * 2.2;
        const steps = Math.max(1, Math.ceil(totalTicks));
        const h = totalTicks / steps;

        for (let i = 0; i < steps; i++) {
          const ax = -p.curX * 0.28 - p.vx * 0.24;
          const ay = -p.curY * 0.28 - p.vy * 0.24;
          p.vx += ax * h;
          p.vy += ay * h;
          p.curX += p.vx * h;
          p.curY += p.vy * h;
        }

        if (Math.hypot(p.curX, p.curY) < 0.3 && Math.hypot(p.vx, p.vy) < 0.3) {
          p.curX = 0;
          p.curY = 0;
          p.vx = 0;
          p.vy = 0;
          p.springing = false;
        }
      }

      const el = containerRef.current;
      if (el) {
        const rotateX = p.lookY * -9;
        const rotateY = p.lookX * 13;
        const translateX = p.lookX * 16 + p.curX;
        const translateY = p.lookY * 10 + p.curY;
        if (
          Math.abs(rotateX - prevRx) > 0.002 ||
          Math.abs(rotateY - prevRy) > 0.002 ||
          Math.abs(translateX - prevTx) > 0.02 ||
          Math.abs(translateY - prevTy) > 0.02
        ) {
          prevRx = rotateX;
          prevRy = rotateY;
          prevTx = translateX;
          prevTy = translateY;
          el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [cursorRef]);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    physRef.current.springing = false;
    physRef.current.targetX = physRef.current.curX;
    physRef.current.targetY = physRef.current.curY;
    setHasInteracted(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    // Original tanh rubber-band curve
    const max = 75;
    const len = Math.hypot(dx, dy);
    const k = len > 0 ? (max * Math.tanh(len / max)) / len : 0;
    physRef.current.targetX = dx * k;
    physRef.current.targetY = dy * k;
  };

  const onPointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const p = physRef.current;
    // If it was just a tap with minimal movement, trigger a startled bounce
    if (Math.hypot(p.targetX, p.targetY) < 6 && Math.hypot(p.curX, p.curY) < 6) {
      setJiggle(true);
      setTimeout(() => setJiggle(false), 300);
      p.targetX = 0;
      p.targetY = 0;
      p.curX = 0;
      p.curY = 0;
      p.springing = false;
      return;
    }

    p.targetX = 0;
    p.targetY = 0;
    p.vx = -p.curX * 0.22;
    p.vy = -p.curY * 0.22;
    p.springing = true;
  };

  return (
    <div className="relative flex justify-center items-end">
      {/* 3D Interactive Avatar Container */}
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`group relative mx-auto aspect-square w-[min(82vw,330px)] cursor-grab touch-none select-none will-change-transform active:cursor-grabbing md:w-[min(40vw,560px)] xl:w-[min(38vw,575px)] ${
          jiggle ? 'animate-bounce' : ''
        }`}
        style={{
          transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0)',
        }}
      >
        {/* Subtle Ambient Backlight Glow (Pure Radial Gradient, no CSS blur bounding box) */}
        <div
          className="absolute inset-0 scale-125 pointer-events-none transition-transform duration-500 group-hover:scale-135"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 50% 55%, rgba(79, 117, 255, 0.14) 0%, rgba(79, 117, 255, 0.04) 38%, transparent 68%)',
          }}
        />

        {/* 100% Solid, Seamless 3D Avatar Cutout (GPU-promoted layer for zero mask-recomposite lag) */}
        <img
          src="/avatar/avatar_cutout.webp"
          alt="Devansh Joshi — A Visual Thinker"
          draggable={false}
          className="pointer-events-none relative z-20 h-full w-full object-contain object-bottom select-none will-change-transform"
          style={{
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
            maskImage:
              'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
          }}
        />

        {/* Playful Floating Hint (Fades after first pull/tap) */}
        {!hasInteracted && (
          <div className="pointer-events-none absolute top-1 -right-2 sm:top-4 sm:right-2 md:-right-6 z-30 rotate-6 font-serif text-[13px] sm:text-[clamp(15px,1.4vw,20px)] italic text-ink/80 transition-opacity duration-300">
            <span>pull or drag my face</span>
            <svg
              viewBox="0 0 60 40"
              className="mt-0.5 ml-3 sm:mt-1 sm:ml-4 h-5 w-8 sm:h-7 sm:w-10 text-sun"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M 6 6 Q 28 2 45 28" />
              <path d="M 37 26 L 46 29 L 46 20" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
