import { Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Timeline() {
  const { content } = useLanguage();

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] space-y-20 px-6 lg:px-8">
        {/* Expériences / Experience */}
        <div id="experiences" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#60a5fa]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>{content.timeline.expKicker}</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                {content.timeline.expTitle}
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-slate-400">
                {content.timeline.expSubtitle}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative space-y-8 border-l border-white/[0.10] pl-7 sm:pl-9">
                {content.timeline.experiences.map((experience) => (
                  <li key={experience.id} className="relative">
                    <span
                      className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#3b82f6] bg-[#06080d] sm:-left-[41px]"
                      aria-hidden="true"
                    />
                    <div className="rounded-2xl border border-white/[0.08] bg-[#0d111a] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.15]">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <h3 className="font-display text-xl font-semibold text-white">
                          {experience.role}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[#60a5fa] whitespace-nowrap shrink-0">
                          {experience.period}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-slate-400">
                        {experience.company} · {experience.location}
                      </p>

                      <p className="mt-4 text-[15px] leading-[1.68] text-slate-300">
                        {experience.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-sm text-slate-300">
                        {experience.highlights.map((item) => (
                          <li key={item} className="leading-[1.6]">
                            {item}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 text-xs text-slate-400">
                        {experience.stack.join(' · ')}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Formation / Education */}
        <div
          id="formation"
          className="scroll-mt-24 border-t border-white/[0.08] pt-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#60a5fa]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{content.timeline.eduKicker}</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                {content.timeline.eduTitle}
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-slate-400">
                {content.timeline.eduSubtitle}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative space-y-6 border-l border-white/[0.10] pl-7 sm:pl-9">
                {content.timeline.education.map((item) => (
                  <li key={item.id} className="relative">
                    <span
                      className={`absolute -left-[33px] top-6 h-2.5 w-2.5 rounded-full border sm:-left-[41px] ${
                        item.status
                          ? 'border-[#3b82f6] bg-[#2563eb]'
                          : 'border-white/30 bg-[#06080d]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="rounded-2xl border border-white/[0.08] bg-[#0d111a] p-6 transition-colors duration-200 hover:border-white/[0.15]">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {item.degree}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[#60a5fa] whitespace-nowrap shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">
                        {item.school}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.location}
                        {item.status ? ` · ${item.status}` : ''}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
