import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SHARED_PROFILE } from '../data/portfolio';

export function Contact() {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SHARED_PROFILE.email);
      setCopied(true);
      setCopyFeedback(null);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopyFeedback(
        `${content.contact.copyFallbackPrefix} ${SHARED_PROFILE.email}`,
      );
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#60a5fa]">
              {content.contact.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              {content.contact.title}
            </h2>
            <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.7] text-slate-300">
              {content.contact.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SHARED_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SHARED_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0d111a] px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0d111a] px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-[#3b82f6]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                <span>{content.contact.downloadCv}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0d111a] px-6 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <a
                  href={`mailto:${SHARED_PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-[15px] text-slate-100 hover:text-[#60a5fa] transition-colors"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#60a5fa]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{SHARED_PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={content.contact.copyAria}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#60a5fa]"
                        aria-hidden="true"
                      />
                      <span>{content.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{content.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={SHARED_PROFILE.phoneHref}
                className="flex items-center gap-3 py-5 text-[15px] text-slate-100 hover:text-[#60a5fa] transition-colors tabular-nums"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-[#60a5fa]"
                  aria-hidden="true"
                />
                <span>{SHARED_PROFILE.phoneDisplay}</span>
              </a>

              <div className="flex items-center gap-3 py-5 text-[15px] text-slate-300">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#60a5fa]"
                  aria-hidden="true"
                />
                <span>{content.profile.location}</span>
              </div>
            </div>

            {copyFeedback && (
              <p role="status" className="mt-3 text-xs text-slate-400">
                {copyFeedback}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
