import React, { useEffect, useRef, useState } from 'react';
import { dampValue } from '../utils/scrollTimeline';

/**
 * Global SVG Filter Definitions for the Liquid Motion System:
 * - #somir-gooey: Fluid chrome cohesion filter for organic accent elements
 * - #somir-liquid-distort: Subtle organic surface ripple displacement
 */
export function LiquidSvgFilters() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        <filter id="somir-gooey">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

        <filter id="somir-liquid-distort" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.025"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Subtle mouse-following iridescent liquid refraction aura.
 * Uses direct DOM transform updates (zero React re-renders) and pauses cleanly when idle
 * or when prefers-reduced-motion is enabled.
 */
export function LiquidCursorAura() {
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const target = { x: window.innerWidth * 0.65, y: window.innerHeight * 0.45 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;
    let lastTime = performance.now();
    let active = false;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      current.x = dampValue(current.x, target.x, 7.5, dt);
      current.y = dampValue(current.y, target.y, 7.5, dt);

      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${current.x - 220}px, ${current.y - 220}px, 0)`;
      }

      const dx = Math.abs(target.x - current.x);
      const dy = Math.abs(target.y - current.y);
      if (dx > 0.4 || dy > 0.4) {
        rafId = requestAnimationFrame(step);
      } else {
        active = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (auraRef.current) {
        auraRef.current.style.opacity = '1';
      }
      if (!active) {
        active = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const handlePointerLeave = () => {
      if (auraRef.current) {
        auraRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        background:
          'radial-gradient(circle at 38% 38%, rgba(0, 123, 167, 0.14) 0%, rgba(255, 45, 149, 0.07) 42%, rgba(10, 10, 10, 0) 72%)',
      }}
    />
  );
}

/**
 * Fluid iridescent liquid-chrome section transition ribbon.
 */
export function LiquidSectionTransition({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-6 select-none ${flip ? 'scale-x-[-1]' : ''}`}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16"
      >
        <defs>
          <linearGradient id="somirWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0" />
            <stop offset="28%" stopColor="#007BA7" stopOpacity="0.65" />
            <stop offset="52%" stopColor="#F5F5F7" stopOpacity="0.4" />
            <stop offset="76%" stopColor="#FF2D95" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="somirWaveFill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#007BA7" stopOpacity="0" />
            <stop offset="45%" stopColor="#007BA7" stopOpacity="0.06" />
            <stop offset="68%" stopColor="#FF2D95" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#FF2D95" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 44C210 10 420 68 720 36C1020 4 1230 58 1440 24V72H0V44Z"
          fill="url(#somirWaveFill)"
        />
        <path
          d="M0 44C210 10 420 68 720 36C1020 4 1230 58 1440 24"
          stroke="url(#somirWaveStroke)"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle: string;
}

/**
 * Zero-Broken-Image resilient image wrapper with luxury dark obsidian fallback.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={`flex items-center justify-center bg-gradient-to-br from-[#0F1820] via-[#111114] to-[#1D0F18] p-6 text-center ${className}`}
      >
        <div className="space-y-2">
          <div className="mx-auto h-10 w-10 rounded-full border border-[#007BA7]/50 bg-[#0A0A0A]/80" />
          <p className="font-display text-xs tracking-[0.2em] text-[#8E8E98] uppercase">
            {fallbackTitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
