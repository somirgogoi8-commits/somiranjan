import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Maximize2, Monitor, Smartphone, Layers, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type RealProjectShowcase } from '../data/portfolioData';
import type { DeviceShowcaseView } from '../utils/portfolioHelpers';
import { ResilientImage } from './LiquidMotionSystem';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseStageProps {
  project: RealProjectShowcase;
  reversed: boolean;
  onInspect: (project: RealProjectShowcase, initialDevice: 'desktop' | 'mobile') => void;
}

function ProjectShowcaseStage({ project, reversed, onInspect }: ShowcaseStageProps) {
  const [viewMode, setViewMode] = useState<DeviceShowcaseView>('split');
  const articleRef = useRef<HTMLElement | null>(null);
  const desktopFrameRef = useRef<HTMLDivElement | null>(null);
  const mobileFrameRef = useRef<HTMLDivElement | null>(null);
  const tiltContainerRef = useRef<HTMLDivElement | null>(null);

  const isRose = project.accentTone === 'rose';

  // GSAP ScrollTrigger depth parallax between Desktop and Mobile device frames
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const article = articleRef.current;
    const desktopEl = desktopFrameRef.current;
    const mobileEl = mobileFrameRef.current;
    if (prefersReduced || !article) return;

    const ctx = gsap.context(() => {
      if (desktopEl) {
        gsap.fromTo(
          desktopEl,
          { y: 20 },
          {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: article,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45,
            },
          },
        );
      }

      if (mobileEl) {
        gsap.fromTo(
          mobileEl,
          { y: 46 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: article,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }
    }, article);

    return () => ctx.revert();
  }, [viewMode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltContainerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = tiltContainerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltContainerRef.current.style.transform = `perspective(1200px) rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (!tiltContainerRef.current) return;
    tiltContainerRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <article
      ref={articleRef}
      data-testid={`project-showcase-${project.id}`}
      className="relative grid grid-cols-1 items-center gap-12 border-t border-white/[0.08] py-16 first:border-t-0 first:pt-4 lg:grid-cols-12 lg:gap-16 lg:py-24"
    >
      {/* DEVICE MOCKUP VISUAL STAGE */}
      <div
        className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {/* Subtle controlled studio rim behind hardware */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 opacity-25 blur-[90px]"
          style={{
            background: isRose
              ? 'radial-gradient(circle at 60% 42%, rgba(255, 45, 149, 0.36), rgba(0, 123, 167, 0.22), transparent 72%)'
              : 'radial-gradient(circle at 40% 42%, rgba(0, 123, 167, 0.44), rgba(255, 45, 149, 0.16), transparent 72%)',
          }}
        />

        <div
          ref={tiltContainerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative transition-transform duration-300 ease-out will-change-transform"
        >
          {/* SPLIT OR DESKTOP VIEW: Matte-Black Architectural Desktop Frame (non-Apple) */}
          {viewMode !== 'mobile' && (
            <div
              ref={desktopFrameRef}
              className={`relative overflow-hidden rounded-2xl border border-white/14 bg-[#0D0D10] shadow-[0_32px_90px_rgba(0,0,0,0.8)] will-change-transform ${
                viewMode === 'split' ? 'lg:mr-14' : ''
              }`}
            >
              {/* Architectural Matte Bezel Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#121216] px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-5 ${isRose ? 'bg-[#FF2D95]' : 'bg-[#007BA7]'}`}
                  />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#C8C8D2]">
                    {project.domainLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspect(project, 'desktop')}
                  aria-label={`Inspect ${project.name} desktop preview`}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium tracking-[0.14em] whitespace-nowrap text-[#8E8E98] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F7]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Inspect</span>
                </button>
              </div>

              {/* Real Live Desktop Screenshot */}
              <button
                type="button"
                onClick={() => onInspect(project, 'desktop')}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A] text-left focus-visible:outline-none"
              >
                <ResilientImage
                  src={project.desktopImage}
                  alt={project.desktopImageAlt}
                  fallbackTitle={`${project.name} Desktop`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20"
                />
              </button>
            </div>
          )}

          {/* FLOATING MATTE-BLACK MOBILE DEVICE MOCKUP */}
          {viewMode === 'split' && (
            <div
              ref={mobileFrameRef}
              className="mt-6 flex justify-center sm:mt-0 sm:block lg:absolute lg:right-0 lg:-bottom-8 lg:z-20 lg:w-[210px]"
            >
              <div className="w-[196px] overflow-hidden rounded-[26px] border border-white/18 bg-[#0C0C0F] p-2 shadow-[0_28px_70px_rgba(0,0,0,0.88)] sm:w-[210px]">
                <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/15" />
                <button
                  type="button"
                  onClick={() => onInspect(project, 'mobile')}
                  aria-label={`Inspect ${project.name} mobile preview`}
                  className="group relative block aspect-[9/19.2] w-full overflow-hidden rounded-[18px] bg-[#0A0A0A]"
                >
                  <ResilientImage
                    src={project.mobileImage}
                    alt={project.mobileImageAlt}
                    fallbackTitle={`${project.name} Mobile`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>
            </div>
          )}

          {/* FOCUSED MOBILE-ONLY VIEW */}
          {viewMode === 'mobile' && (
            <div
              ref={mobileFrameRef}
              className="mx-auto flex max-w-[300px] justify-center py-2 will-change-transform"
            >
              <div className="w-full overflow-hidden rounded-[34px] border border-white/18 bg-[#0C0C0F] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.88)]">
                <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/15" />
                <button
                  type="button"
                  onClick={() => onInspect(project, 'mobile')}
                  aria-label={`Inspect ${project.name} mobile preview`}
                  className="group relative block aspect-[9/19.2] w-full overflow-hidden rounded-[24px] bg-[#0A0A0A]"
                >
                  <ResilientImage
                    src={project.mobileImage}
                    alt={project.mobileImageAlt}
                    fallbackTitle={`${project.name} Mobile`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Device Preview Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-14">
          <div
            role="group"
            aria-label={`${project.name} device mockup view`}
            className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
          >
            {(
              [
                { id: 'split', label: 'Desktop + Mobile', icon: Layers },
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? isRose
                        ? 'bg-[#FF2D95] text-white'
                        : 'bg-[#007BA7] text-white'
                      : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs tracking-[0.14em] text-[#8E8E98]">
            Live Capture · {project.domainLabel}
          </span>
        </div>
      </div>

      {/* EDITORIAL PRODUCT NARRATIVE COLUMN */}
      <div
        className={`flex flex-col justify-center space-y-6 lg:col-span-5 ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {/* Clean Unboxed Metadata Line (Zero Pills) */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.18em] text-[#8E8E98]">
          <span className={`font-mono font-semibold ${isRose ? 'text-[#FF2D95]' : 'text-[#007BA7]'}`}>
            PROJECT {project.index}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.locationNote}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#C8C8D2]">{project.domainLabel}</span>
        </div>

        {/* Display Title & Subtitle */}
        <div className="space-y-2.5">
          <h3 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.02] font-black tracking-[0.05em] text-[#F5F5F7]">
            {project.name}
          </h3>
          <p
            className={`text-sm font-medium tracking-[0.1em] ${
              isRose ? 'text-[#FF2D95]' : 'text-[#3FA7CE]'
            }`}
          >
            {project.subtitle}
          </p>
        </div>

        {/* Verified Live Tagline */}
        <p className="border-l-2 border-white/15 pl-4 text-sm font-medium italic text-[#F5F5F7]/90">
          “{project.tagline}”
        </p>

        {/* Description & Real Workflow Architecture */}
        <div className="space-y-3.5 text-sm leading-[1.78] text-[#C8C8D2] sm:text-base">
          <p>{project.description}</p>
          <p className="text-sm text-[#8E8E98]">{project.architectureNote}</p>
        </div>

        {/* Verified Feature Highlights */}
        <ul className="space-y-2.5 border-t border-white/[0.08] pt-5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-[#F5F5F7]/90">
              <span
                aria-hidden="true"
                className={`mt-2 h-[2px] w-4 shrink-0 ${
                  isRose ? 'bg-[#FF2D95]' : 'bg-[#007BA7]'
                }`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Verified Stack Line — Unboxed editorial typography, zero pills */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.08] pt-5 font-mono text-xs text-[#8E8E98]">
          {project.verifiedTechnologies.map((tech, idx) => (
            <React.Fragment key={tech}>
              <span className="text-[#C8C8D2]">{tech}</span>
              {idx < project.verifiedTechnologies.length - 1 && (
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Primary Live Website Launch CTA */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={`group inline-flex min-h-[50px] items-center gap-3 rounded-full px-7 py-3 text-xs font-semibold tracking-[0.2em] whitespace-nowrap shrink-0 text-white transition-all duration-200 ${
              isRose
                ? 'bg-gradient-to-r from-[#FF2D95] to-[#007BA7] shadow-[0_0_28px_rgba(255,45,149,0.28)] hover:shadow-[0_0_36px_rgba(255,45,149,0.45)]'
                : 'bg-gradient-to-r from-[#007BA7] to-[#2396C4] shadow-[0_0_28px_rgba(0,123,167,0.3)] hover:shadow-[0_0_36px_rgba(0,123,167,0.48)]'
            }`}
          >
            <span>{project.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { projectsSection, projects } = PORTFOLIO_CONFIG;
  const [inspectState, setInspectState] = useState<{
    project: RealProjectShowcase;
    device: 'desktop' | 'mobile';
  } | null>(null);

  useEffect(() => {
    if (!inspectState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectState(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectState]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full scroll-mt-20 bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="mb-12 max-w-3xl space-y-4 sm:mb-16">
          <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
            {projectsSection.kicker}
          </p>
          <h2
            id="projects-heading"
            className="font-display text-[clamp(2.1rem,4.5vw,3.75rem)] leading-[1.04] font-bold tracking-[0.04em] text-[#F5F5F7]"
          >
            {projectsSection.heading}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#8E8E98] sm:text-base">
            {projectsSection.lead}
          </p>
        </div>

        {/* EXACTLY TWO DEDICATED FULL-WIDTH CINEMATIC PRODUCT SHOWCASES */}
        <div>
          {projects.map((project, idx) => (
            <ProjectShowcaseStage
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
              onInspect={(targetProject, initialDevice) =>
                setInspectState({ project: targetProject, device: initialDevice })
              }
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Live Capture Inspector Lightbox */}
      {inspectState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-inspect-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            aria-hidden="true"
            onClick={() => setInspectState(null)}
            className="absolute inset-0 bg-black/88"
          />

          <div className="liquid-glass relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div className="space-y-0.5">
                <h3
                  id="project-inspect-title"
                  className="font-display text-base font-bold tracking-[0.08em] text-[#F5F5F7] sm:text-lg"
                >
                  {inspectState.project.name}
                </h3>
                <p className="font-mono text-xs text-[#8E8E98]">
                  {inspectState.project.domainLabel}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setInspectState((prev) =>
                      prev ? { ...prev, device: 'desktop' } : null,
                    )
                  }
                  aria-pressed={inspectState.device === 'desktop'}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    inspectState.device === 'desktop'
                      ? 'bg-[#007BA7] text-white'
                      : 'border border-white/10 bg-[#111114] text-[#8E8E98] hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInspectState((prev) =>
                      prev ? { ...prev, device: 'mobile' } : null,
                    )
                  }
                  aria-pressed={inspectState.device === 'mobile'}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    inspectState.device === 'mobile'
                      ? 'bg-[#FF2D95] text-white'
                      : 'border border-white/10 bg-[#111114] text-[#8E8E98] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Mobile</span>
                </button>
                <a
                  href={inspectState.project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#007BA7]/60 bg-[#111114] px-3.5 text-xs font-semibold tracking-[0.12em] whitespace-nowrap text-[#F5F5F7] transition-colors hover:border-[#007BA7]"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setInspectState(null)}
                  aria-label="Close preview inspector"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111114] text-[#F5F5F7] transition-colors hover:border-[#FF2D95]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#070709] p-6 sm:p-8">
              {inspectState.device === 'desktop' ? (
                <ResilientImage
                  src={inspectState.project.desktopImage}
                  alt={inspectState.project.desktopImageAlt}
                  fallbackTitle={`${inspectState.project.name} Desktop`}
                  className="max-h-[72vh] w-full rounded-xl border border-white/10 object-contain"
                />
              ) : (
                <ResilientImage
                  src={inspectState.project.mobileImage}
                  alt={inspectState.project.mobileImageAlt}
                  fallbackTitle={`${inspectState.project.name} Mobile`}
                  className="max-h-[72vh] w-auto rounded-2xl border border-white/15 object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
