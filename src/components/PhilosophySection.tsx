import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const { philosophySection } = PORTFOLIO_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const blockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const block = blockRef.current;
    if (prefersReduced || !section || !block) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        block,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0A0A0A] py-28 sm:py-36"
    >
      {/* Subtle centered atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 123, 167, 0.55) 0%, rgba(255, 45, 149, 0.22) 55%, rgba(10, 10, 10, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div ref={blockRef} className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium tracking-[0.3em] text-[#007BA7]">
            {philosophySection.kicker}
          </p>

          <h2
            id="philosophy-heading"
            className="font-display mt-6 text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.06] font-black tracking-[0.05em] text-[#F5F5F7]"
          >
            {philosophySection.heading}
          </h2>

          <div className="editorial-divider mx-auto my-8 max-w-xs" />

          <blockquote className="mx-auto max-w-3xl text-lg leading-[1.78] font-light text-[#D4D4DD] sm:text-2xl sm:leading-[1.68]">
            “{philosophySection.statement}”
          </blockquote>

          <p className="mt-8 text-xs font-medium tracking-[0.28em] text-[#8E8E98]">
            {philosophySection.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
