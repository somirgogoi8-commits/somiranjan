import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { ResilientImage } from './LiquidMotionSystem';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageParallaxRef = useRef<HTMLDivElement | null>(null);
  const scrollZoomRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  // Subtle pointer depth shift on desktop without occluding SOMIR or ASUS TUF F17
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!stageParallaxRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      stageParallaxRef.current.style.transform = `translate3d(${nx * -10}px, ${ny * -8}px, 0) scale(1.02)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // GSAP ScrollTrigger cinematic desk-to-world entry zoom & parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const zoomEl = scrollZoomRef.current;
    const contentEl = contentRef.current;
    if (prefersReduced || !section || !zoomEl || !contentEl) return;

    const ctx = gsap.context(() => {
      gsap.to(zoomEl, {
        scale: 1.09,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.45,
        },
      });

      gsap.to(contentEl, {
        yPercent: -8,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCtaPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setCtaOffset({ x: relX, y: relY });
  };

  const handleCtaPointerLeave = () => {
    setCtaOffset({ x: 0, y: 0 });
  };

  const scrollToTarget = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const { brand, media } = PORTFOLIO_CONFIG;

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="SOMIR Cinematic Portfolio Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] pt-[64px] sm:pt-[72px]"
    >
      {/* Controlled atmospheric studio glow (Cerulean primary, subtle Rose rim) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="animate-ambient-cerulean absolute top-[10%] right-[16%] h-[520px] w-[520px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 123, 167, 0.24) 0%, rgba(10, 10, 10, 0) 70%)',
          }}
        />
        <div
          className="animate-ambient-rose absolute right-[4%] bottom-[8%] h-[380px] w-[380px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 45, 149, 0.16) 0%, rgba(10, 10, 10, 0) 72%)',
          }}
        />
      </div>

      {/* DESKTOP FULL-BLEED CINEMATIC WORKSPACE BACKDROP (SOMIR + ASUS TUF F17 on right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden lg:block"
      >
        <div ref={scrollZoomRef} className="h-full w-full will-change-transform">
          <div
            ref={stageParallaxRef}
            className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
          >
            <ResilientImage
              src={media.heroWorkspace}
              alt={media.heroWorkspaceAlt}
              fallbackTitle="SOMIR Studio Workspace"
              fetchPriority="high"
              className="h-full w-full object-cover object-[76%_30%]"
            />
          </div>
        </div>

        {/* Left editorial negative-space gradient so typography stays razor sharp without covering SOMIR's face */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.96) 27%, rgba(10,10,10,0.72) 45%, rgba(10,10,10,0.16) 66%, rgba(10,10,10,0.32) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0) 18%, rgba(10,10,10,0) 76%, #0A0A0A 100%)',
          }}
        />
      </div>

      {/* MAIN HERO CONTAINER */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pt-4 pb-8 sm:px-8 lg:px-12 lg:pt-10 lg:pb-10">
        {/* MOBILE / TABLET DEDICATED STUDIO FRAME (SOMIR + ASUS TUF F17 unobstructed above text) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] lg:hidden"
        >
          <ResilientImage
            src={media.heroWorkspace}
            alt={media.heroWorkspaceAlt}
            fallbackTitle="SOMIR Studio Workspace"
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_28%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,10,10,0.22) 0%, rgba(10,10,10,0) 35%, rgba(10,10,10,0.84) 100%)',
            }}
          />
        </motion.div>

        {/* TOP-TO-CENTER EDITORIAL CONTENT COLUMN */}
        <div
          ref={contentRef}
          className="my-auto max-w-2xl py-2 will-change-transform lg:max-w-[660px] lg:py-8"
        >
          {/* Identity Line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] font-medium tracking-[0.26em] text-[#3FA7CE] sm:text-xs"
          >
            {brand.identityLine}
          </motion.p>

          {/* Main Display Identity: SOMIR */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-4 text-[clamp(3.15rem,7.2vw,6.2rem)] leading-[0.92] font-black tracking-[0.07em] text-[#F5F5F7]"
          >
            {brand.name}
          </motion.h1>

          {/* Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 space-y-1"
          >
            <p className="font-display text-[clamp(1.25rem,2.4vw,2rem)] leading-[1.14] font-bold tracking-[0.12em] text-[#F5F5F7]">
              {brand.heroHeadlineTop}
            </p>
            <p className="font-display text-brand-gradient text-[clamp(1.25rem,2.4vw,2rem)] leading-[1.14] font-bold tracking-[0.12em]">
              {brand.heroHeadlineBottom}
            </p>
          </motion.div>

          {/* Supporting Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-sm leading-[1.75] text-[#C8C8D2] sm:text-base"
          >
            {brand.heroDescription}
          </motion.p>

          {/* Primary Action + Direct Work Jump */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10"
          >
            <button
              ref={ctaRef}
              type="button"
              onClick={() => scrollToTarget('experience')}
              onPointerMove={handleCtaPointerMove}
              onPointerLeave={handleCtaPointerLeave}
              style={{
                transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
              }}
              className="group inline-flex min-h-[52px] items-center gap-4 rounded-full border border-[#007BA7]/60 bg-[#111114]/95 pr-2.5 pl-6 text-xs font-semibold tracking-[0.2em] whitespace-nowrap text-[#F5F5F7] transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#007BA7] hover:shadow-[0_0_32px_rgba(0,123,167,0.3)]"
            >
              <span>{brand.primaryCtaLabel}</span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#007BA7] to-[#FF2D95] text-white shadow-[0_0_20px_rgba(0,123,167,0.4)] transition-transform duration-200 group-hover:scale-105"
              >
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget('projects')}
              className="group inline-flex min-h-[48px] items-center gap-2 px-3 text-xs font-medium tracking-[0.2em] whitespace-nowrap text-[#C8C8D2] transition-colors hover:text-[#F5F5F7]"
            >
              <span>VIEW LIVE PLATFORMS</span>
              <ArrowUpRight className="h-4 w-4 text-[#007BA7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2D95]" />
            </button>
          </motion.div>
        </div>

        {/* BOTTOM STUDIO METADATA & SCROLL CUE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.16em] text-[#8E8E98]">
            <span>Technology</span>
            <span aria-hidden="true" className="text-[#007BA7]">
              ·
            </span>
            <span>Creativity</span>
            <span aria-hidden="true" className="text-[#FF2D95]">
              ·
            </span>
            <span>Entrepreneurship</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget('experience')}
            className="group inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.24em] whitespace-nowrap text-[#8E8E98] transition-colors hover:text-[#F5F5F7]"
          >
            <span>{brand.secondaryCtaLabel}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#007BA7] transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
