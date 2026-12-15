import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo
} from 'react';
import { UI_STRINGS } from '../i18n/ui';
import { LANGUAGE_LOCALSTORAGE_KEY, normalizeLanguage } from '../services/storage';

const LanguageContext = createContext(null);

let cachedEnContent = null;
let pendingEnContentPromise = null;

export function loadEnContentBundle() {
  if (cachedEnContent) return Promise.resolve(cachedEnContent);
  if (!pendingEnContentPromise) {
    pendingEnContentPromise = import('../i18n/content/index.js')
      .then((mod) => {
        cachedEnContent = mod.default || mod;
        return cachedEnContent;
      })
      .catch((err) => {
        pendingEnContentPromise = null;
        console.warn('Failed to load English content bundle:', err);
        return null;
      });
  }
  return pendingEnContentPromise;
}

function readInitialLanguage() {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(LANGUAGE_LOCALSTORAGE_KEY);
      if (stored === 'en' || stored === 'ar') {
        return stored;
      }
    }
  } catch {
    // ignore storage access issues
  }
  return 'ar';
}

function applyDocumentLanguage(lang) {
  const normalized = normalizeLanguage(lang);
  if (typeof document === 'undefined') return;
  document.documentElement.lang = normalized;
  document.documentElement.dir = normalized === 'ar' ? 'rtl' : 'ltr';
  document.title = UI_STRINGS[normalized]?.['app.title'] || UI_STRINGS.ar['app.title'];
}

export function LanguageProvider({
  children,
  initialLanguage = null,
  onLanguageChange = null
}) {
  const [language, setLanguageState] = useState(() => {
    const init = initialLanguage ? normalizeLanguage(initialLanguage) : readInitialLanguage();
    applyDocumentLanguage(init);
    return init;
  });
  const [enContent, setEnContent] = useState(() => cachedEnContent);

  // Apply lang & dir immediately on mount and whenever language changes
  useLayoutEffect(() => {
    applyDocumentLanguage(language);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANGUAGE_LOCALSTORAGE_KEY, language);
      }
    } catch {
      // ignore quota errors
    }
  }, [language]);

  // Lazy-load large English content maps only when English is active
  useEffect(() => {
    if (language !== 'en' || enContent) return;
    let active = true;
    loadEnContentBundle().then((bundle) => {
      if (active && bundle) {
        setEnContent(bundle);
      }
    });
    return () => {
      active = false;
    };
  }, [language, enContent]);

  const setLanguage = useCallback(
    (nextLang, { persistToAppState = true } = {}) => {
      const normalized = normalizeLanguage(nextLang);
      applyDocumentLanguage(normalized);
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(LANGUAGE_LOCALSTORAGE_KEY, normalized);
        }
      } catch {
        // ignore
      }
      setLanguageState(normalized);
      if (persistToAppState && typeof onLanguageChange === 'function') {
        onLanguageChange(normalized);
      }
    },
    [onLanguageChange]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  }, [language, setLanguage]);

  // Dictionary lookup OR inline bilingual helper:
  // t('nav.dashboard') -> lookup in UI_STRINGS
  // t('نص عربي', 'English text') -> inline bilingual selector
  const t = useCallback(
    (keyOrAr, enTextOrVars) => {
      if (typeof enTextOrVars === 'string') {
        return language === 'en' ? enTextOrVars : keyOrAr;
      }
      const dict = UI_STRINGS[language] || UI_STRINGS.ar;
      let str = dict[keyOrAr] ?? UI_STRINGS.ar[keyOrAr] ?? keyOrAr;
      if (enTextOrVars && typeof enTextOrVars === 'object') {
        for (const [k, v] of Object.entries(enTextOrVars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v ?? ''));
        }
      }
      return str;
    },
    [language]
  );

  const bi = useCallback(
    (arText, enText) => (language === 'en' ? enText ?? arText : arText),
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      isArabic: language === 'ar',
      isEnglish: language === 'en',
      dir: language === 'ar' ? 'rtl' : 'ltr',
      setLanguage,
      toggleLanguage,
      t,
      bi,
      enContent,
      enContentLoaded: Boolean(enContent)
    }),
    [language, setLanguage, toggleLanguage, t, bi, enContent]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      language: 'ar',
      isArabic: true,
      isEnglish: false,
      dir: 'rtl',
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (keyOrAr, enTextOrVars) => {
        if (typeof enTextOrVars === 'string') return keyOrAr;
        return UI_STRINGS.ar[keyOrAr] ?? keyOrAr;
      },
      bi: (arText) => arText,
      enContent: null,
      enContentLoaded: false
    };
  }
  return ctx;
}
