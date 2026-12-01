import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DICTIONARIES } from './dictionaries';
import type { Lang, Messages } from './messages';

const STORAGE_KEY = 'okisdl.lang';

const SUPPORTED: readonly Lang[] = ['es', 'ca', 'en'];

function readSavedLang(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'es' || saved === 'ca' || saved === 'en' ? saved : null;
  } catch {
    return null;
  }
}

/** Idioma guardado, si no el del navegador, si no castellano. */
function detectLang(): Lang {
  const saved = readSavedLang();
  if (saved) {
    return saved;
  }
  const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
  return SUPPORTED.includes(browserLang as Lang) ? (browserLang as Lang) : 'es';
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  m: Messages;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Si el navegador bloquea el almacenamiento, seguimos sin guardar la preferencia.
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, m: DICTIONARIES[lang] }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const value = useContext(LangContext);
  if (!value) {
    throw new Error('useLang debe usarse dentro de LangProvider');
  }
  return value;
}
