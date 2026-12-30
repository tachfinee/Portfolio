import { useEffect } from 'react';
import { Clock, ExternalLink, Github, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const { content } = useLanguage();

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050a]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0d111a]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div className="min-w-0">
            <h3
              id="lightbox-title"
              className="truncate font-display text-xl font-semibold text-white"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              {project.status === 'in-progress' ? (
                <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {content.projects.inProgressBanner}
                </span>
              ) : (
                <span className="text-slate-300">{project.statusLabel}</span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={content.projects.lightboxCloseAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#121826] text-slate-200 hover:border-white/30 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="bg-[#06080d] p-4 sm:p-6">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="mx-auto max-h-[56vh] w-full rounded-xl border border-white/[0.08] object-contain bg-[#06080d]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-[15px] leading-[1.7] text-slate-300">
                {project.summary}
              </p>
              <ul className="space-y-2 border-t border-white/[0.08] pt-4 text-sm text-slate-300">
                {project.details.map((detail) => (
                  <li key={detail} className="leading-[1.6]">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <h4 className="text-xs font-semibold text-slate-400">
                  {content.projects.lightboxTechTitle}
                </h4>
                <p className="mt-2.5 text-sm leading-[1.8] text-slate-100">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#121826] px-4 py-2 text-sm font-medium text-white hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{content.projects.githubLightboxLabel}</span>
                </a>

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{content.projects.demoLightboxLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[42px] items-center text-sm text-amber-300">
                    {content.projects.demoUnavailableLightbox}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
