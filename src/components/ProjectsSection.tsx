import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolioData';
import {
  filterProjectsByCategory,
  type ProjectCategoryFilter,
} from '../utils/portfolioHelpers';
import { ResilientImage } from './LiquidMotionSystem';

const CATEGORIES: readonly ProjectCategoryFilter[] = [
  'All',
  'Interactive',
  'Visual Systems',
  'Architecture',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjectsByCategory(
    PORTFOLIO_CONFIG.projects,
    selectedCategory,
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full bg-[#0A0A0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Filter Controls */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.28em] text-[#FF2D95]">
              02. Curated Gallery
            </p>
            <h2
              id="projects-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[0.04em] text-[#F5F5F7]"
            >
              {PORTFOLIO_CONFIG.projectsSection.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#8E8E98] sm:text-base">
              {PORTFOLIO_CONFIG.projectsSection.lead}
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#111114] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#007BA7] text-white'
                      : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {category === 'All' ? 'All Projects' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Gallery Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-interactive group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Preview Image with Smooth Hover Zoom & Subtle Iridescent Sheen */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Inspect details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#111114] text-left focus-visible:outline-none"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65"
                />
                {/* Controlled cerulean-to-rose edge highlight on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#007BA7] to-[#FF2D95] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </button>

              {/* Card Body — Clean Unboxed Metadata (Zero Pills) */}
              <div className="flex flex-1 flex-col justify-between space-y-6 p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E8E98]">
                    <span className="font-mono tabular-nums text-[#007BA7]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.technologies.join(' / ')}</span>
                  </div>

                  <h3 className="chromatic-hover font-display text-lg font-bold tracking-[0.04em] text-[#F5F5F7] sm:text-xl">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-left transition-colors hover:text-white"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm leading-[1.7] text-[#B0B0BA]">
                    {project.summary}
                  </p>
                </div>

                {/* Working Card Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-[#F5F5F7] transition-colors hover:text-[#007BA7]"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-5">
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel={project.liveUrl.startsWith('http') ? 'noreferrer noopener' : undefined}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-[#8E8E98] transition-colors hover:text-[#007BA7]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Site</span>
                    </a>
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-[#8E8E98] transition-colors hover:text-[#FF2D95]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Project Detail Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0F0F13]/95 px-6 py-4">
              <div className="flex items-center gap-2.5 text-xs text-[#8E8E98]">
                <span className="font-mono tabular-nums text-[#007BA7]">
                  {activeProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#141418] text-[#F5F5F7] transition-colors hover:border-[#FF2D95] hover:text-[#FF2D95]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#0A0A0A]">
              <ResilientImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold tracking-[0.04em] text-[#F5F5F7] sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="text-sm leading-[1.75] text-[#C8C8D2] sm:text-base">
                {activeProject.summary}
              </p>

              <p className="text-sm leading-[1.75] text-[#8E8E98]">
                {activeProject.details}
              </p>

              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-medium tracking-[0.2em] text-[#8E8E98]">
                  Technologies
                </p>
                <p className="mt-2 text-sm text-[#F5F5F7]">
                  {activeProject.technologies.join('  ·  ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <a
                  href={activeProject.liveUrl}
                  onClick={() => {
                    if (activeProject.liveUrl.startsWith('#')) {
                      setActiveProject(null);
                    }
                  }}
                  target={activeProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={activeProject.liveUrl.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#007BA7] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-white transition-colors hover:bg-[#008EC0]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Website</span>
                </a>
                <a
                  href={activeProject.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#141418] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-[#F5F5F7] transition-colors hover:border-[#FF2D95] hover:text-[#FF2D95]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>View GitHub Source</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
