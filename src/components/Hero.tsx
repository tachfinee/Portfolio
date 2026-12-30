import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SHARED_PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export function Hero() {
  const { content } = useLanguage();

  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Restrained architectural grid & cool ambient cobalt glow */}
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[480px] w-[560px] rounded-full bg-[#2563eb]/[0.10] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: editorial typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="reveal-ready">
              <p className="inline-flex flex-wrap items-center gap-2 text-sm text-slate-400">
                <span className="font-medium text-[#60a5fa]">
                  {content.profile.title}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  {content.profile.location}
                </span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                {content.profile.heroHeadline}
              </h1>

              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-slate-300">
                {content.profile.heroLead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projets"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{content.hero.ctaProjects}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={content.profile.cvUrl}
                  download={content.profile.cvFileName}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0d111a] px-6 py-3 text-sm font-medium text-slate-100 hover:border-[#3b82f6]/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                  <span>{content.hero.ctaCv}</span>
                </a>
              </div>
            </div>

            <div className="reveal-ready reveal-delay-1 mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-400">
              <a
                href={SHARED_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>github.com/tachfinee</span>
              </a>
              <a
                href={SHARED_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${SHARED_PROFILE.email}`}
                className="text-slate-300 hover:text-[#60a5fa] transition-colors break-all sm:break-normal"
              >
                {SHARED_PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right column: studio-lit cutout portrait */}
          <div className="reveal-ready reveal-delay-2 lg:col-span-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0d111a] sm:min-h-[420px] lg:min-h-[460px]">
              {/* Studio cobalt backlight matching dark mode */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 72% 62% at 50% 42%, rgba(37, 99, 235, 0.24) 0%, rgba(13, 17, 26, 0.72) 60%, #090d15 100%)',
                }}
                aria-hidden="true"
              />

              <SafeImage
                src={SHARED_PROFILE.portraitUrl}
                alt={content.profile.portraitAlt}
                loading="eager"
                fallbackLabel={SHARED_PROFILE.fullName}
                className="relative z-10 h-full w-full object-contain object-bottom px-4 pt-8 drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
              />

              {/* Subtle bottom vignette blending torso edge into dark surface */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#090d15] via-[#090d15]/65 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-6 bottom-5 z-30 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {SHARED_PROFILE.fullName}
                  </p>
                  <p className="text-xs text-slate-300">
                    {content.profile.cityShort}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#60a5fa]">
                  {SHARED_PROFILE.year}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width factual highlights strip below the hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {content.hero.highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="font-display text-base font-semibold text-white">
                {item.value}
              </p>
              <p className="text-xs text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
