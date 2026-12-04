import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import {
  clampProgress,
  getActiveMilestone,
  mapProgressToVideoTime,
} from '../utils/scrollTimeline';
import { LiquidChromeStage } from './LiquidChromeStage';

gsap.registerPlugin(ScrollTrigger);

export function CinematicScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef<number>(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const videoUrl = PORTFOLIO_CONFIG.media.cinematicVideoUrl;
  const useVideoMode = Boolean(videoUrl) && !videoError;
  const milestones = PORTFOLIO_CONFIG.cinematicMilestones;

  const syncProgress = useCallback(
    (rawProgress: number) => {
      const p = clampProgress(rawProgress);
      progressRef.current = p;

      // Scrub actual supplied video time directly with scroll progress when available
      if (useVideoMode && videoRef.current && videoReady) {
        const targetTime = mapProgressToVideoTime(p, videoRef.current.duration);
        if (Math.abs(videoRef.current.currentTime - targetTime) > 0.015) {
          videoRef.current.currentTime = targetTime;
        }
      }

      // Notify on-demand WebGL renderers
      window.dispatchEvent(new Event('somir-cinematic-progress'));

      const state = getActiveMilestone(p, milestones);
      setActiveIndex((prev) => (prev === state.index ? prev : state.index));
      setDisplayProgress((prev) =>
        Math.abs(prev - Math.round(p * 100)) >= 1 ? Math.round(p * 100) : prev,
      );
    },
    [milestones, useVideoMode, videoReady],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(window.innerHeight * 2.4, 1600)}`,
        pin: pinEl,
        scrub: 0.35,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          syncProgress(self.progress);
        },
      });
      triggerRef.current = st;
    }, section);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      triggerRef.current = null;
      ctx.revert();
    };
  }, [syncProgress]);

  const jumpToMilestone = (milestoneIndex: number) => {
    const targetMilestone = milestones[milestoneIndex];
    if (!targetMilestone) return;

    // Position slightly past milestone entry so text & visual event lock immediately
    const targetProgress =
      milestoneIndex === milestones.length - 1
        ? 0.92
        : targetMilestone.start + (targetMilestone.end - targetMilestone.start) * 0.35;

    const st = triggerRef.current;
    if (st) {
      const targetScrollY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({
        top: targetScrollY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
    syncProgress(targetProgress);
  };

  const currentMilestone = milestones[activeIndex] ?? milestones[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-testid="cinematic-showcase"
      data-progress={displayProgress}
      data-active-milestone={currentMilestone.id}
      aria-label="Scroll-controlled interactive showcase"
      className="relative w-full bg-[#0A0A0A]"
    >
      <div
        ref={pinRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] pt-20 pb-8 sm:pt-24 sm:pb-10"
      >
        {/* Full-Viewport Visual Stage: Real Video Scrubbing (if supplied) OR Interactive Three.js WebGL Liquid Chrome */}
        <div className="absolute inset-0 z-0">
          {useVideoMode && videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              poster={PORTFOLIO_CONFIG.media.cinematicPosterImage}
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={() => setVideoReady(true)}
              onError={() => setVideoError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <LiquidChromeStage
              progressRef={progressRef}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Measured contrast scrim so synchronized editorial typography stays effortlessly legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.48) 38%, rgba(10,10,10,0.14) 68%, rgba(10,10,10,0.72) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0) 22%, rgba(10,10,10,0) 72%, rgba(10,10,10,0.94) 100%)',
            }}
          />
        </div>

        {/* Top Header Bar Inside Pinned Viewport */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-[#8E8E98]">
              Interactive Showcase · Scroll Forward Or Reverse
            </p>
          </div>
          <div className="font-mono text-xs tabular-nums tracking-[0.2em] text-[#F5F5F7]">
            <span className="text-[#007BA7]">{currentMilestone.index}</span>
            <span className="mx-1.5 text-[#8E8E98]">/</span>
            <span className="text-[#8E8E98]">0{milestones.length}</span>
            <span className="ml-4 text-[#FF2D95]">{String(displayProgress).padStart(2, '0')}%</span>
          </div>
        </div>

        {/* Center Synchronized Milestone Typography (Left-Anchored so 3D Liquid Monolith Stays Unobstructed) */}
        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="max-w-xl space-y-5 lg:col-span-5">
            <p
              className={`text-xs font-medium tracking-[0.22em] ${
                currentMilestone.accent === 'rose'
                  ? 'text-[#FF2D95]'
                  : 'text-[#007BA7]'
              }`}
            >
              {currentMilestone.kicker}
            </p>

            <h2
              key={currentMilestone.id}
              className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.08] font-bold tracking-[0.04em] text-[#F5F5F7] transition-opacity duration-300"
            >
              {currentMilestone.heading}
            </h2>

            <p className="max-w-md text-sm leading-[1.7] text-[#C8C8D2] sm:text-base">
              {currentMilestone.description}
            </p>

            <p className="pt-1 text-xs tracking-[0.14em] text-[#8E8E98]">
              Visual Cue · {currentMilestone.focusNote}
            </p>
          </div>
        </div>

        {/* Bottom Unified Timeline Dock (Zero Viewport Center Occlusion) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-white/10 pt-5">
            {/* Continuous Progress Bar Track */}
            <div
              aria-hidden="true"
              className="relative mb-5 h-[2px] w-full overflow-hidden bg-white/10"
            >
              <div
                className="h-full bg-gradient-to-r from-[#007BA7] to-[#FF2D95]"
                style={{ width: `${Math.max(displayProgress, 2)}%` }}
              />
            </div>

            {/* Interactive Non-Uniform Milestone Jump Controls */}
            <div
              role="tablist"
              aria-label="Cinematic timeline phases"
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6"
            >
              {milestones.map((m, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => jumpToMilestone(idx)}
                    className={`group flex min-h-[44px] flex-col items-start justify-center rounded-lg border px-3.5 py-2 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#007BA7]/70 bg-[#12161D]/90 text-[#F5F5F7]'
                        : 'border-white/[0.07] bg-[#0F0F12]/80 text-[#8E8E98] hover:border-white/20 hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums tracking-[0.18em] text-[#007BA7]">
                      {m.index} · {Math.round(m.start * 100)}%
                    </span>
                    <span className="mt-0.5 w-full truncate text-xs font-medium tracking-wide">
                      {m.heading}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
