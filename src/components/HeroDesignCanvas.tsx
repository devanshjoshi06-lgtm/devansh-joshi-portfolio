import React, { useEffect, useRef } from 'react';

interface HeroDesignCanvasProps {
  cursorRef: React.MutableRefObject<{ x: number; y: number; clientX: number; clientY: number }>;
  dark: boolean;
}

interface GridRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface TrailNode {
  x: number;
  y: number;
  alpha: number;
}

export const HeroDesignCanvas: React.FC<HeroDesignCanvasProps> = ({ cursorRef, dark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  const ripplesRef = useRef<GridRipple[]>([]);
  const trailRef = useRef<TrailNode[]>([]);
  const mouseStateRef = useRef({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    speed: 0,
    distSinceRipple: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Interactive click shockwave
    const handleClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      ripplesRef.current.push({
        x: clickX,
        y: clickY,
        radius: 10,
        maxRadius: Math.max(width, height) * 0.7,
        alpha: 1.0,
        speed: 9,
      });
    };

    window.addEventListener('click', handleClick);

    let time = 0;

    const render = () => {
      time += 0.022;
      ctx.clearRect(0, 0, width, height);

      // Current relative mouse position
      let mouseX = width / 2;
      let mouseY = height / 2;
      const ms = mouseStateRef.current;

      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const cx = cursorRef.current.clientX;
        const cy = cursorRef.current.clientY;
        mouseX = cx - rect.left;
        mouseY = cy - rect.top;

        if (spotlightRef.current && (ms.prevX !== mouseX || ms.prevY !== mouseY)) {
          spotlightRef.current.style.transform = `translate3d(${mouseX - 325}px, ${mouseY - 325}px, 0)`;
        }
      }

      const dx = mouseX - ms.prevX;
      const dy = mouseY - ms.prevY;
      ms.speed = Math.hypot(dx, dy);
      ms.distSinceRipple += ms.speed;
      ms.prevX = mouseX;
      ms.prevY = mouseY;
      ms.x = mouseX;
      ms.y = mouseY;

      // Add mouse position to fading trail
      if (ms.speed > 1.5) {
        trailRef.current.push({ x: mouseX, y: mouseY, alpha: 0.8 });
      }

      // Decay trail points
      for (let i = trailRef.current.length - 1; i >= 0; i--) {
        trailRef.current[i].alpha *= 0.91;
        if (trailRef.current[i].alpha < 0.03) {
          trailRef.current.splice(i, 1);
        }
      }

      // Limit trail length
      if (trailRef.current.length > 25) {
        trailRef.current.splice(0, trailRef.current.length - 25);
      }

      // Trigger automatic light wave ripple when cursor moves quickly
      if (ms.speed > 15 && ms.distSinceRipple > 90 && ripplesRef.current.length < 5) {
        ms.distSinceRipple = 0;
        ripplesRef.current.push({
          x: mouseX,
          y: mouseY,
          radius: 12,
          maxRadius: Math.min(width, height) * 0.45,
          alpha: 0.75,
          speed: ms.speed * 0.28 + 4.5,
        });
      }

      // Update ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const rp = ripplesRef.current[i];
        rp.radius += rp.speed;
        rp.alpha *= 0.96;

        if (rp.alpha <= 0.015 || rp.radius >= rp.maxRadius) {
          ripplesRef.current.splice(i, 1);
        }
      }

      // -------------------------------------------------------------
      // ENHANCED SWISS DESIGN MATRIX GRID (Precision Dots + Crosshairs)
      // -------------------------------------------------------------
      const gridSpacing = 36;
      const cols = Math.ceil(width / gridSpacing) + 1;
      const rows = Math.ceil(height / gridSpacing) + 1;
      const cursorInfluenceRadius = 210;

      // Active nodes within cursor range to connect with laser filaments
      const activeNodes: { x: number; y: number; alpha: number; scale: number }[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const gx = c * gridSpacing;
          const gy = r * gridSpacing;

          // Harmonic breathing wave across the field (subtle, soft wave)
          const wave =
            Math.sin(gx * 0.007 + time) * 0.006 +
            Math.cos(gy * 0.007 + time * 0.8) * 0.006;

          const dist = Math.hypot(gx - mouseX, gy - mouseY);

          // Check trail proximity (glowing memory after mouse moves away)
          let trailGlow = 0;
          for (let t = 0; t < trailRef.current.length; t++) {
            const tp = trailRef.current[t];
            const tDist = Math.hypot(gx - tp.x, gy - tp.y);
            if (tDist < 75) {
              trailGlow = Math.max(trailGlow, (1 - tDist / 75) * tp.alpha);
            }
          }

          let dotRadius = dark ? 0.85 : 1.05;
          let dotAlpha = (dark ? 0.035 : 0.14) + wave;
          let dotColor = dark ? '255, 255, 255' : '18, 20, 27';
          let offsetX = 0;
          let offsetY = 0;
          let isCrosshair = (c % 4 === 0) && (r % 4 === 0);

          // Proximity to cursor: magnetic shift, scale and illuminate
          if (dist < cursorInfluenceRadius) {
            const factor = Math.pow(1 - dist / cursorInfluenceRadius, 1.6);
            dotRadius = (dark ? 0.85 : 1.05) + factor * (dark ? 2.0 : 2.3);
            dotAlpha = (dark ? 0.035 : 0.14) + factor * (dark ? 0.32 : 0.58);

            // High-contrast ink & cobalt in light mode; subtle cyan & cobalt in dark mode
            dotColor = dark
              ? (factor > 0.5 ? '34, 211, 238' : '47, 75, 240')
              : (factor > 0.5 ? '29, 78, 216' : '18, 20, 27');

            // Subtle magnetic pull toward cursor
            const angle = Math.atan2(mouseY - gy, mouseX - gx);
            const pull = factor * 8;
            offsetX = Math.cos(angle) * pull;
            offsetY = Math.sin(angle) * pull;

            if (factor > 0.32) {
              activeNodes.push({
                x: gx + offsetX,
                y: gy + offsetY,
                alpha: factor,
                scale: dotRadius,
              });
            }
          }

          // Apply trail memory glow
          if (trailGlow > 0.05) {
            dotAlpha = Math.min(dotAlpha + trailGlow * (dark ? 0.22 : 0.38), dark ? 0.45 : 0.72);
            dotRadius = Math.max(dotRadius, (dark ? 0.85 : 1.05) + trailGlow * 1.4);
            dotColor = dark ? '34, 211, 238' : '29, 78, 216';
          }

          // Grid dots pulse with passing ripple waves
          for (let k = 0; k < ripplesRef.current.length; k++) {
            const rp = ripplesRef.current[k];
            const distToWave = Math.abs(Math.hypot(gx - rp.x, gy - rp.y) - rp.radius);
            const waveWidth = 55;

            if (distToWave < waveWidth) {
              const rFactor = Math.cos((distToWave / waveWidth) * (Math.PI / 2)) * rp.alpha;
              dotAlpha = Math.min(dotAlpha + rFactor * (dark ? 0.28 : 0.45), dark ? 0.5 : 0.78);
              dotRadius = Math.max(dotRadius, 1.1 + rFactor * 1.8);
              dotColor = dark ? '34, 211, 238' : '29, 78, 216';
            }
          }

          const finalX = gx + offsetX;
          const finalY = gy + offsetY;
          const maxStrokeAlpha = dark ? 0.5 : 0.78;
          const maxFillAlpha = dark ? 0.45 : 0.75;

          // Render crosshairs at major grid intersections, dots elsewhere
          if (isCrosshair) {
            const crossSize = 2.0 + (dotRadius - 0.85) * 1.2;
            ctx.beginPath();
            ctx.moveTo(finalX - crossSize, finalY);
            ctx.lineTo(finalX + crossSize, finalY);
            ctx.moveTo(finalX, finalY - crossSize);
            ctx.lineTo(finalX, finalY + crossSize);
            ctx.strokeStyle = `rgba(${dotColor}, ${Math.min(maxStrokeAlpha, Math.max(0, dotAlpha * 1.0))})`;
            ctx.lineWidth = dark ? 0.75 : 0.9;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(finalX, finalY, Math.max(0.5, dotRadius), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${dotColor}, ${Math.min(maxFillAlpha, Math.max(0, dotAlpha))})`;
            ctx.fill();
          }
        }
      }

      // -------------------------------------------------------------
      // TACTILE LASER FILAMENTS (Connective Grid Web Under Cursor)
      // Delicate lines connecting adjacent active grid points
      // -------------------------------------------------------------
      ctx.save();
      for (let i = 0; i < activeNodes.length; i++) {
        for (let j = i + 1; j < activeNodes.length; j++) {
          const n1 = activeNodes[i];
          const n2 = activeNodes[j];
          const d = Math.hypot(n1.x - n2.x, n1.y - n2.y);

          // Connect strictly adjacent horizontal, vertical, or diagonal grid nodes
          if (d > 20 && d < gridSpacing * 1.55) {
            const lineAlpha = (1 - d / (gridSpacing * 1.55)) * Math.min(n1.alpha, n2.alpha) * 0.16;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = dark
              ? `rgba(34, 211, 238, ${lineAlpha})`
              : `rgba(29, 78, 216, ${Math.min(0.55, lineAlpha * 1.65)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', handleClick);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [dark, cursorRef]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Deep Ambient Multi-Stage Aurora Glow behind Avatar */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: dark
            ? 'radial-gradient(ellipse 900px 600px at 50% 50%, rgba(47, 75, 240, 0.22) 0%, rgba(124, 58, 237, 0.1) 45%, transparent 75%)'
            : 'radial-gradient(ellipse 900px 600px at 50% 50%, rgba(47, 75, 240, 0.1) 0%, rgba(124, 58, 237, 0.04) 45%, transparent 75%)',
        }}
      />

      {/* 2. Interactive Matrix Mesh Canvas (Subtle in dark mode, clear ink-contrast in light mode) */}
      <canvas ref={canvasRef} className={`absolute inset-0 size-full ${dark ? 'opacity-65' : 'opacity-90'}`} />

      {/* 3. Interactive Chromatic Cursor Spotlight (GPU-composited transform, zero gradient repaint) */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute top-0 left-0 size-[650px] rounded-full will-change-transform"
        style={{
          transform: 'translate3d(calc(50vw - 325px), calc(50vh - 325px), 0)',
          background: dark
            ? 'radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, rgba(47, 75, 240, 0.18) 30%, rgba(124, 58, 237, 0.04) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(34, 211, 238, 0.07) 0%, rgba(47, 75, 240, 0.1) 30%, transparent 70%)',
        }}
      />
    </div>
  );
};
