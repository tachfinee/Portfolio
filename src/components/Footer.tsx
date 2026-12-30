import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SHARED_PROFILE } from '../data/portfolio';

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06080d]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {SHARED_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {SHARED_PROFILE.year} · {content.profile.cityShort}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
          <a
            href={SHARED_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={SHARED_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href="#accueil"
            className="inline-flex items-center gap-1.5 hover:text-[#60a5fa] transition-colors"
          >
            <span>{content.footer.backToTop}</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
