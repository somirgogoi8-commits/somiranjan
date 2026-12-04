import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type SkillItem } from '../data/portfolioData';

type SkillDomainFilter = 'All' | SkillItem['domain'];

const DOMAINS: readonly SkillDomainFilter[] = [
  'All',
  'Core Web',
  'Frontend Frameworks',
  'Architecture & Motion',
];

export function SkillsSection() {
  const [domainFilter, setDomainFilter] = useState<SkillDomainFilter>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    PORTFOLIO_CONFIG.skills[0]?.id ?? 'html',
  );

  const filteredSkills =
    domainFilter === 'All'
      ? PORTFOLIO_CONFIG.skills
      : PORTFOLIO_CONFIG.skills.filter((s) => s.domain === domainFilter);

  const activeSkill =
    filteredSkills.find((s) => s.id === selectedSkillId) ??
    filteredSkills[0] ??
    PORTFOLIO_CONFIG.skills[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative w-full bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
              03. Technology Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
            >
              {PORTFOLIO_CONFIG.skillsSection.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#8E8E98] sm:text-base">
              {PORTFOLIO_CONFIG.skillsSection.lead}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technologies by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#111114] p-1.5"
          >
            {DOMAINS.map((domain) => {
              const isSelected = domainFilter === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => {
                    setDomainFilter(domain);
                    const nextList =
                      domain === 'All'
                        ? PORTFOLIO_CONFIG.skills
                        : PORTFOLIO_CONFIG.skills.filter((s) => s.domain === domain);
                    if (nextList[0]) {
                      setSelectedSkillId(nextList[0].id);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium tracking-[0.1em] whitespace-nowrap transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#FF2D95] text-white'
                      : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {domain === 'All' ? 'All Skills' : domain}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Technology Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-2">
            {filteredSkills.map((skill, idx) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  aria-pressed={isSelected}
                  className={`group flex min-h-[116px] flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#007BA7] bg-[#12171E] shadow-[0_0_28px_rgba(0,123,167,0.18)]'
                      : 'border-white/[0.08] bg-[#111114] hover:border-white/25'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-[#8E8E98]">
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[2px] w-7 transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#007BA7] to-[#FF2D95]'
                          : 'bg-white/15 group-hover:bg-[#007BA7]/60'
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-display block text-base font-bold tracking-[0.06em] text-[#F5F5F7] sm:text-lg">
                      {skill.name}
                    </span>
                    <span className="block text-xs text-[#8E8E98]">
                      {skill.domain}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Spotlight Panel with Subtle Gooey Liquid Chrome Visual */}
          <div className="liquid-glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 sm:p-10 lg:col-span-5">
            {/* Controlled organic liquid-chrome visual cluster using #somir-gooey */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 opacity-45"
              style={{ filter: 'url(#somir-gooey)' }}
            >
              <div className="animate-ambient-cerulean absolute top-8 right-10 h-28 w-28 rounded-full bg-[#007BA7]/75" />
              <div className="animate-ambient-rose absolute top-20 right-20 h-24 w-24 rounded-full bg-[#FF2D95]/65" />
            </div>

            <div className="relative z-10 space-y-6">
              <p className="text-xs font-medium tracking-[0.22em] text-[#007BA7]">
                Selected Discipline · {activeSkill.domain}
              </p>

              <h3 className="font-display text-3xl font-bold tracking-[0.06em] text-[#F5F5F7] sm:text-4xl">
                {activeSkill.name}
              </h3>

              <div className="editorial-divider w-full" />

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-[#FF2D95]">
                  Core Focus
                </p>
                <p className="text-base font-medium text-[#F5F5F7]">
                  {activeSkill.focus}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.16em] text-[#8E8E98]">
                  In Practice
                </p>
                <p className="text-sm leading-[1.75] text-[#C8C8D2]">
                  {activeSkill.application}
                </p>
              </div>
            </div>

            <p className="relative z-10 mt-10 border-t border-white/[0.08] pt-5 text-xs leading-relaxed text-[#8E8E98]">
              Editable toolkit list — customize technologies in{' '}
              <span className="font-mono text-[#F5F5F7]">src/data/portfolioData.ts</span>{' '}
              to reflect your confirmed stack.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
