import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { ResilientImage } from './LiquidMotionSystem';

export function AboutSection() {
  const { about, media } = PORTFOLIO_CONFIG;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
                01. Profile & Philosophy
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

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-base leading-[1.75] text-[#C8C8D2] sm:text-lg"
            >
              {about.intro}
            </motion.p>

            {/* Philosophy & Approach separated by whitespace and subtle hairline dividers */}
            <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 sm:gap-10">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#F5F5F7]">
                  {about.philosophyTitle}
                </h3>
                <p className="text-sm leading-[1.75] text-[#8E8E98]">
                  {about.philosophyBody}
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#F5F5F7]">
                  {about.approachTitle}
                </h3>
                <p className="text-sm leading-[1.75] text-[#8E8E98]">
                  {about.approachBody}
                </p>
              </div>
            </div>

            {/* Clean numbered editorial pillars */}
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {about.editablePillars.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-[#FF2D95]">
                    {pillar.index}
                  </span>
                  <h4 className="text-sm font-semibold tracking-wide text-[#F5F5F7]">
                    {pillar.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#8E8E98]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center lg:col-span-5"
          >
            {/* Subtle morphing liquid accent behind sculpture frame */}
            <div
              aria-hidden="true"
              className="animate-liquid-morph pointer-events-none absolute -inset-4 opacity-30 blur-[70px]"
              style={{
                background:
                  'radial-gradient(circle at 35% 35%, rgba(0, 123, 167, 0.5), rgba(255, 45, 149, 0.32), transparent 72%)',
              }}
            />

            <div className="liquid-glass relative w-full overflow-hidden rounded-2xl">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <ResilientImage
                  src={media.aboutSculpture}
                  alt={media.aboutSculptureAlt}
                  fallbackTitle="Liquid Chrome Study"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-4">
                <span className="text-xs tracking-[0.16em] text-[#8E8E98]">
                  Editable Biography · Material Study
                </span>
                <span className="font-mono text-xs tabular-nums text-[#007BA7]">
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
