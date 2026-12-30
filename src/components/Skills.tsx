import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { SkillCategory } from '../data/portfolio';

type FilterId = 'all' | SkillCategory['id'];

export function Skills() {
  const { content } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? content.skills.categories
      : content.skills.categories.filter((cat) => cat.id === activeFilter);

  const totalCount = content.skills.categories.reduce(
    (sum, category) => sum + category.skills.length,
    0,
  );

  return (
    <section
      id="competences"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#60a5fa]">
              {content.skills.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              {content.skills.title}
            </h2>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.65] text-slate-400">
              {content.skills.subtitle(totalCount)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={content.skills.filterAria}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d111a] p-1"
          >
            {content.skills.filters.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0d111a] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {category.label}
                </h3>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-2 text-sm leading-[1.6] text-slate-400">
                {category.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 border-t border-white/[0.07] sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center border-b border-white/[0.06] py-3 text-[15px] font-medium text-slate-100 sm:pr-4"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
