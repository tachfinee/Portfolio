import { useState } from 'react';
import { Clock, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectLightbox } from './ProjectLightbox';
import { SafeImage } from './SafeImage';

type ProjectFilter = 'all' | 'completed' | 'in-progress';

export function Projects() {
  const { content } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  const visibleProjects =
    filter === 'all'
      ? content.projects.items
      : content.projects.items.filter((project) => project.status === filter);

  const selectedProject =
    selectedProjectId !== null
      ? content.projects.items.find((item) => item.id === selectedProjectId) ??
        null
      : null;

  return (
    <section
      id="projets"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#60a5fa]">
              {content.projects.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              {content.projects.title}
            </h2>
            <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-slate-400">
              {content.projects.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={content.projects.filterAria}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d111a] p-1"
          >
            {content.projects.filters.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2563eb] text-white'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const isFeatured =
              filter === 'all' && project.featured && index === 0;
            const isInProgress = project.status === 'in-progress';

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d111a] transition-colors duration-200 hover:border-white/[0.18] ${
                  isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Real screenshot viewer trigger */}
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-label={content.projects.previewAria(project.title)}
                  className={`relative block overflow-hidden bg-[#080b12] text-left focus-visible:outline-offset-[-2px] ${
                    isFeatured
                      ? 'aspect-[16/10] w-full lg:col-span-7 lg:aspect-auto lg:min-h-[360px] lg:border-r lg:border-white/[0.07]'
                      : 'aspect-[16/10] w-full border-b border-white/[0.07]'
                  }`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                      project.id === 'floradesk'
                        ? 'object-cover object-center'
                        : 'object-cover object-left-top'
                    }`}
                  />

                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#06080d]/85 px-2.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.projects.previewLabel}</span>
                  </span>
                </button>

                {/* Project copy & functional links */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isFeatured ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      {isInProgress ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {content.projects.inProgressBanner}
                        </span>
                      ) : (
                        <span className="text-slate-300">
                          {project.statusLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.68] text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-6 border-t border-white/[0.07] pt-4">
                      <p className="text-xs leading-[1.8] text-slate-400">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#121826] px-4 py-2 text-sm font-medium text-white hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>{content.projects.githubLabel}</span>
                    </a>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{content.projects.demoLabel}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-amber-300">
                        {content.projects.demoUnavailable}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
