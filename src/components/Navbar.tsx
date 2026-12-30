import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SHARED_PROFILE, type Language } from '../data/portfolio';

export function Navbar() {
  const { language, setLanguage, content } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: '#a-propos', label: content.nav.links.about },
    { href: '#competences', label: content.nav.links.skills },
    { href: '#projets', label: content.nav.links.projects },
    { href: '#experiences', label: content.nav.links.experiences },
    { href: '#formation', label: content.nav.links.education },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderLanguageSwitcher = () => (
    <div
      role="group"
      aria-label={content.nav.ariaLangSwitcher}
      className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#0d111a] p-0.5 shrink-0"
    >
      {(['fr', 'en'] as Language[]).map((lang) => {
        const isActive = language === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            className={`min-h-[34px] min-w-[36px] rounded-md px-2.5 text-xs font-semibold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0 ${
              isActive
                ? 'bg-[#2563eb] text-white'
                : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            {lang}
          </button>
        );
      })}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || isOpen
          ? 'bg-[#06080d]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#06080d]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-6 lg:gap-8 lg:px-8">
        <a
          href="#accueil"
          className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#60a5fa] transition-colors"
        >
          {SHARED_PROFILE.fullName}
        </a>

        <nav
          aria-label={content.nav.ariaMain}
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#3b82f6] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {renderLanguageSwitcher()}

          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
          >
            {content.nav.contactCta}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isOpen ? content.nav.closeMenuAria : content.nav.openMenuAria
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0d111a] text-slate-100 hover:border-white/25 md:hidden transition-colors"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label={content.nav.ariaMobile}
          className="border-t border-white/[0.08] bg-[#06080d] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-slate-200 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563eb] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#1d4ed8] transition-colors"
            >
              {content.nav.contactCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
