import { Download, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="a-propos"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#60a5fa]">
              {content.about.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              {content.about.title}
            </h2>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{content.about.downloadCv}</span>
              </a>
              <a
                href={content.profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{content.about.viewPdf}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-4 text-[16px] leading-[1.75] text-slate-300">
              {content.profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[68ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {content.about.languagesTitle}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {content.about.languages.map((item) => (
                    <li
                      key={item.language}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="text-slate-200">{item.language}</span>
                      <span className="text-slate-400">{item.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  {content.about.softSkillsTitle}
                </h3>
                <p className="mt-4 text-sm leading-[1.9] text-slate-300">
                  {content.about.softSkills.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
