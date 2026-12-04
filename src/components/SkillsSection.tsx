import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG, type SkillItem } from '../data/portfolioData';
import { computeSkillScrollDrift } from '../utils/skillsDrift';

gsap.registerPlugin(ScrollTrigger);

type SkillDomainFilter = 'All' | SkillItem['domain'];

const DOMAINS: readonly SkillDomainFilter[] = [
  'All',
  'Core Web',
  'Frontend & Frameworks',
  'Motion, 3D & Cloud',
];

export function SkillsSection() {
  const { skillsSection, skills } = PORTFOLIO_CONFIG;
  const [domainFilter, setDomainFilter] = useState<SkillDomainFilter>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(skills[0]?.id ?? 'html');

  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filteredSkills =
    domainFilter === 'All'
      ? skills
      : skills.filter((s) => s.domain === domainFilter);

  const activeSkill =
    filteredSkills.find((s) => s.id === selectedSkillId) ??
    filteredSkills[0] ??
    skills[0];

  // GSAP ScrollTrigger organic float & drift driven by scroll progress + scroll velocity
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      for (const skill of filteredSkills) {
        const el = cardRefs.current[skill.id];
        if (el) {
          gsap.set(el, { x: 0, y: 0, rotation: 0 });
        }
      }
      return;
    }

    let settleTimer: number | null = null;
    let lastProgress = 0.5;

    const ctx = gsap.context(() => {
      const quickMap = new Map<
        string,
        {
          xTo: gsap.QuickToFunc;
          yTo: gsap.QuickToFunc;
          rotTo: gsap.QuickToFunc;
          el: HTMLDivElement;
        }
      >();

      for (const skill of filteredSkills) {
        const el = cardRefs.current[skill.id];
        if (!el) continue;
        quickMap.set(skill.id, {
          el,
          xTo: gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' }),
          rotTo: gsap.quickTo(el, 'rotation', { duration: 0.65, ease: 'power3.out' }),
        });
      }

      const applyDrift = (progress: number, velocity: number) => {
        for (const skill of filteredSkills) {
          const ctrl = quickMap.get(skill.id);
          if (!ctrl) continue;
          const drift = computeSkillScrollDrift(
            progress,
            velocity,
            skill.depthFactor,
            skill.driftPhase,
            false,
          );
          ctrl.xTo(drift.x);
          ctrl.yTo(drift.y);
          ctrl.rotTo(drift.rotate);
          ctrl.el.dataset.driftY = String(drift.y);
        }
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          lastProgress = self.progress;
          const velocity = self.getVelocity();
          applyDrift(self.progress, velocity);

          // Gracefully bleed off velocity kick once user stops scrolling while preserving scroll-progress float
          if (settleTimer !== null) {
            window.clearTimeout(settleTimer);
          }
          settleTimer = window.setTimeout(() => {
            applyDrift(lastProgress, 0);
          }, 160);
        },
      });

      // Initialize positions immediately for current scroll position
      applyDrift(st.progress, 0);
    }, section);

    return () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
      }
      ctx.revert();
    };
  }, [filteredSkills]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-testid="skills-section"
      aria-labelledby="skills-heading"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.28em] text-[#007BA7]">
              {skillsSection.kicker}
            </p>
            <h2
              id="skills-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
            >
              {skillsSection.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#8E8E98] sm:text-base">
              {skillsSection.lead}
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
                        ? skills
                        : skills.filter((s) => s.domain === domain);
                    if (nextList[0]) {
                      setSelectedSkillId(nextList[0].id);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#007BA7] text-white'
                      : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {domain === 'All' ? 'All Skills' : domain}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Scroll-Drifting Technology Grid (GSAP ScrollTrigger velocity + progress kinematics) */}
          <div
            ref={gridRef}
            className="grid grid-cols-2 gap-4 py-4 sm:gap-5 lg:col-span-7"
          >
            {filteredSkills.map((skill, idx) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <div
                  key={skill.id}
                  ref={(el) => {
                    cardRefs.current[skill.id] = el;
                  }}
                  data-skill-card={skill.id}
                  className="will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    aria-pressed={isSelected}
                    className={`group flex min-h-[120px] w-full flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#007BA7] bg-[#111820] shadow-[0_0_28px_rgba(0,123,167,0.2)]'
                        : 'border-white/[0.08] bg-[#111114] hover:border-white/25'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-[#8E8E98]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-[2px] w-7 transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#007BA7] to-[#FF2D95]'
                            : 'bg-white/15 group-hover:bg-[#007BA7]/70'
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
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Spotlight Panel (Sticky on Desktop) */}
          <div className="liquid-glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 sm:p-10 lg:sticky lg:top-28 lg:col-span-5">
            {/* Refined atmospheric radial glow inside spotlight panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full opacity-35 blur-[64px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 123, 167, 0.7) 0%, rgba(255, 45, 149, 0.35) 55%, rgba(10, 10, 10, 0) 75%)',
              }}
            />

            <div className="relative z-10 space-y-6">
              <p className="text-xs font-medium tracking-[0.22em] text-[#007BA7]">
                Selected Technology · {activeSkill.domain}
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
              Editable technology list — update or expand skills directly in{' '}
              <span className="font-mono text-[#F5F5F7]">src/data/portfolioData.ts</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
