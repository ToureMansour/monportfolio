import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ui, LANGUAGES } from '../data/ui';
import { t as resolve, type Lang, type L } from '../data/types';
import type { UI } from '../data/ui';

/* ------------------------------------------------------------------ */
/* Contexte langue                                                    */
/* ------------------------------------------------------------------ */
type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  /** Résout un champ traduit. */
  t: (value: L) => string;
  /** Chaînes d’interface de la page courante. */
  ui: UI;
};

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = 'mt-lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'fr';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
    return navigator.language.startsWith('en') ? 'en' : 'fr';
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === 'fr' ? 'en' : 'fr';
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  // Garde le document cohérent : langue, titre, SEO et lecteurs d'écran.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'fr'
        ? 'Mansour Touré | Développeur Backend Laravel, Web & Mobile'
        : 'Mansour Toure | Laravel Backend, Web & Mobile Developer';
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: (l: L) => resolve(l, lang),
      ui: ui[lang],
    }),
    [lang, setLang, toggleLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang doit être utilisé dans <LangProvider>.');
  return ctx;
}

export { LANGUAGES };
export type { Lang };
