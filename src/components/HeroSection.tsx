import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { ResilientImage } from './LiquidMotionSystem';

export function HeroSection() {
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!portraitLayerRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      portraitLayerRef.current.style.transform = `translate3d(${nx * -12}px, ${ny * -10}px, 0) scale(1.02)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const handleCtaPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setCtaOffset({ x: relX, y: relY });
  };

  const handleCtaPointerLeave = () => {
    setCtaOffset({ x: 0, y: 0 });
  };

  const scrollToShowcase = () => {
    const target = document.getElementById('experience');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="SOMIR Web Developer Hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0A0A0A] pt-[72px]"
    >
      {/* Subtle atmospheric dual-accent background illumination (controlled, Jet Black dominant) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-ambient-cerulean absolute top-[12%] right-[18%] h-[480px] w-[480px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 123, 167, 0.26) 0%, rgba(10, 10, 10, 0) 70%)',
          }}
        />
        <div
          className="animate-ambient-rose absolute right-[4%] bottom-[8%] h-[420px] w-[420px] rounded-full blur-[125px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 45, 149, 0.22) 0%, rgba(10, 10, 10, 0) 72%)',
          }}
        />
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-8 px-5 py-8 sm:px-8 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:gap-0 lg:px-12 lg:py-0">
        {/* LEFT COLUMN — Editorial Typography & Primary Action (generous negative space) */}
        <div className="order-2 flex flex-col justify-center pb-8 lg:order-1 lg:col-span-6 lg:py-16 lg:pr-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 text-xs font-medium tracking-[0.34em] text-[#8E8E98] sm:text-sm"
          >
            {PORTFOLIO_CONFIG.brand.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.25rem,8vw,6.8rem)] leading-[0.94] font-black tracking-[0.06em] text-[#F5F5F7]"
          >
            {PORTFOLIO_CONFIG.brand.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-brand-gradient mt-4 text-[clamp(1.25rem,2.6vw,2.25rem)] leading-tight font-bold tracking-[0.2em]"
          >
            {PORTFOLIO_CONFIG.brand.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-md text-sm leading-relaxed tracking-[0.16em] text-[#C8C8D2] sm:text-base"
          >
            {PORTFOLIO_CONFIG.brand.tagline}
          </motion.p>

          {/* Primary Magnetic CTA + Circular Glowing Arrow Button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex items-center gap-4 sm:mt-12"
          >
            <button
              ref={ctaRef}
              type="button"
              onClick={scrollToShowcase}
              onPointerMove={handleCtaPointerMove}
              onPointerLeave={handleCtaPointerLeave}
              style={{
                transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
              }}
              className="group inline-flex min-h-[52px] items-center gap-4 rounded-full border border-white/15 bg-[#111114] pr-2.5 pl-6 text-xs font-semibold tracking-[0.2em] whitespace-nowrap text-[#F5F5F7] transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#007BA7] hover:shadow-[0_0_32px_rgba(0,123,167,0.28)]"
            >
              <span>{PORTFOLIO_CONFIG.brand.ctaLabel}</span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#007BA7] to-[#FF2D95] text-white shadow-[0_0_20px_rgba(255,45,149,0.45)] transition-transform duration-200 group-hover:scale-105"
              >
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </span>
            </button>
          </motion.div>

          {/* Quiet editorial anchor metadata — unboxed, zero pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.14em] text-[#8E8E98]"
          >
            <span>Interactive Engineering</span>
            <span aria-hidden="true" className="text-[#007BA7]">
              ·
            </span>
            <span>Creative Frontend</span>
            <span aria-hidden="true" className="text-[#FF2D95]">
              ·
            </span>
            <span>Scroll Cinematography</span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Photorealistic Futuristic Cybernetic Portrait */}
        <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[430px] w-full max-w-[540px] overflow-hidden sm:h-[560px] lg:h-[calc(100svh-88px)] lg:max-h-[860px] lg:max-w-none"
          >
            <div
              ref={portraitLayerRef}
              className="relative h-full w-full transition-transform duration-200 ease-out will-change-transform"
            >
              <ResilientImage
                src={PORTFOLIO_CONFIG.media.heroPortrait}
                alt={PORTFOLIO_CONFIG.media.heroPortraitAlt}
                fallbackTitle="SOMIR Portrait"
                fetchPriority="high"
                className="h-full w-full object-cover object-[58%_22%] lg:object-[62%_24%]"
              />
            </div>

            {/* Seamless studio edge blending into Jet Black #0A0A0A so portrait floats naturally without hard borders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.45) 18%, rgba(10,10,10,0) 42%, rgba(10,10,10,0) 86%, #0A0A0A 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0) 18%, rgba(10,10,10,0) 76%, #0A0A0A 100%)',
              }}
            />

            {/* Subtle controlled dual-colour optical reflection rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-8 right-0 w-px bg-gradient-to-b from-transparent via-[#FF2D95]/35 to-transparent opacity-60"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
