import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const { journeySection, journey } = PORTFOLIO_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (prefersReduced || !section) return;

    const items = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative w-full scroll-mt-20 bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl space-y-4">
          <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
            {journeySection.kicker}
          </p>
          <h2
            id="journey-heading"
            className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
          >
            {journeySection.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#8E8E98] sm:text-base">
            {journeySection.lead}
          </p>
        </div>

        {/* Continuous Cerulean-to-Neon-Rose Vertical Timeline Spine */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#007BA7] via-[#4D5E9E] to-[#FF2D95] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="space-y-12 lg:space-y-16">
            {journey.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={entry.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 items-start pl-12 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  {/* Geometric Spine Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 left-[11px] h-2.5 w-2.5 rotate-45 border bg-[#0A0A0A] lg:left-1/2 lg:-translate-x-1/2 ${
                      idx % 2 === 0 ? 'border-[#007BA7]' : 'border-[#FF2D95]'
                    }`}
                  />

                  <div
                    className={`${
                      isLeft ? 'lg:col-start-1 lg:pr-10' : 'lg:col-start-2 lg:pl-10'
                    }`}
                  >
                    <div className="liquid-glass-interactive rounded-2xl p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E8E98]">
                        <span
                          className={`font-mono font-medium tracking-[0.14em] ${
                            idx % 2 === 0 ? 'text-[#007BA7]' : 'text-[#FF2D95]'
                          }`}
                        >
                          {entry.chapter}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.category}</span>
                      </div>

                      <h3 className="font-display mt-3 text-lg font-bold tracking-[0.04em] text-[#F5F5F7] sm:text-xl">
                        {entry.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.78] text-[#C8C8D2]">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
