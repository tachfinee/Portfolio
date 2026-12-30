import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  PORTFOLIO_CONTENT,
  type Language,
  type LocalizedContent,
} from '../data/portfolio';

const STORAGE_KEY = 'portfolio_language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: LocalizedContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access issues and keep default French.
  }
  return 'fr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors.
    }
  };

  useEffect(() => {
    const active = PORTFOLIO_CONTENT[language];
    document.documentElement.lang = language;
    document.title = active.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', active.meta.description);
    }
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute('content', active.meta.title);
    }
    const ogDescMeta = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescMeta) {
      ogDescMeta.setAttribute('content', active.meta.description);
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        content: PORTFOLIO_CONTENT[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
