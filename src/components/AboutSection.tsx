import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { ResilientImage } from './LiquidMotionSystem';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { about, media } = PORTFOLIO_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const portrait = portraitWrapRef.current;
    if (prefersReduced || !section || !portrait) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portrait,
        { y: 26 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative w-full scroll-mt-20 bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between space-y-9 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
                01. Introduction
              </p>
              <h2
                id="about-heading"
                className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
              >
                {about.heading}
              </h2>
              <p className="font-display text-brand-gradient text-lg font-semibold tracking-[0.14em] sm:text-xl">
                {about.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-4 text-base leading-[1.78] text-[#C8C8D2] sm:text-lg"
            >
              <p className="text-[#F5F5F7]">{about.introPrimary}</p>
              <p>{about.introSecondary}</p>
            </motion.div>

            {/* Philosophy Highlight Block */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="border-l-2 border-[#007BA7] pl-6"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#FF2D95]">
                {about.philosophyLabel}
              </p>
              <p className="mt-2.5 max-w-2xl text-base leading-[1.7] font-medium text-[#F5F5F7] sm:text-lg">
                “{about.philosophyQuote}”
              </p>
            </motion.blockquote>

            {/* Core Identity Pillars: Technology, Creativity, Entrepreneurship */}
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {about.pillars.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-[#007BA7]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-sm font-semibold tracking-[0.1em] text-[#F5F5F7]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#8E8E98]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Personal Portrait Column — SOMIR's actual uploaded photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 opacity-25 blur-[72px]"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, rgba(0, 123, 167, 0.5), rgba(255, 45, 149, 0.25), transparent 72%)',
              }}
            />

            <div
              ref={portraitWrapRef}
              className="liquid-glass relative w-full overflow-hidden rounded-2xl will-change-transform"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111114]">
                <ResilientImage
                  src={media.personalPortrait}
                  alt={media.personalPortraitAlt}
                  fallbackTitle="SOMIR Portrait"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                {/* Controlled dark editorial bottom blend for seamless integration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,10,10,0.12) 0%, rgba(10,10,10,0) 32%, rgba(10,10,10,0.68) 100%)',
                  }}
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-4">
                <span className="text-xs tracking-[0.16em] text-[#C8C8D2]">
                  {PORTFOLIO_CONFIG.brand.fullName}
                </span>
                <span className="font-mono text-xs tracking-[0.18em] text-[#007BA7]">
                  SOMIR
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
