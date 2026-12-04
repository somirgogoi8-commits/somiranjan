import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function ProgressSection() {
  const { progressSection } = PORTFOLIO_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (prefersReduced || !section) return;

    const nodes = cardsRef.current.filter((el): el is HTMLDivElement => el !== null);
    if (nodes.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nodes,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="progress"
      ref={sectionRef}
      aria-labelledby="progress-heading"
      className="relative w-full scroll-mt-20 bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Oversized Editorial Statistics Grid (inspired by reference video's bold typography) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {progressSection.stats.map((stat, idx) => (
              <div
                key={stat.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group relative flex flex-col justify-between border-t border-white/12 pt-6 pb-4 transition-colors duration-200 hover:border-[#007BA7]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-display text-[clamp(3.25rem,5.5vw,4.75rem)] leading-none font-black tabular-nums tracking-[0.02em] ${
                      idx === 0 || idx === 2 ? 'text-[#F5F5F7]' : 'text-brand-gradient'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-[#8E8E98]">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="font-display text-sm font-semibold tracking-[0.1em] text-[#F5F5F7]">
                    {stat.label}
                  </h3>
                  <p className="text-xs leading-[1.7] text-[#8E8E98] sm:text-sm">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Narrative Context Column */}
          <div className="space-y-6 lg:col-span-5 lg:pt-4">
            <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
              {progressSection.kicker}
            </p>
            <h2
              id="progress-heading"
              className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[0.04em] text-[#F5F5F7]"
            >
              {progressSection.heading}
            </h2>
            <p className="text-sm leading-[1.8] text-[#C8C8D2] sm:text-base">
              {progressSection.statement}
            </p>

            <div className="editorial-divider w-full pt-2" />

            <p className="text-xs leading-relaxed text-[#8E8E98]">
              Real milestones only — update or expand any figure directly in{' '}
              <span className="font-mono text-[#C8C8D2]">src/data/portfolioData.ts</span>{' '}
              as new products ship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
