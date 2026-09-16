import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { en } from "./en";
import { fr } from "./fr";
import { LanguageContext, STORAGE_KEY, defaultFormat } from "./context";
import type { LanguageCode } from "./context";

const dictionaries = { en, fr };

function readInitialLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr") return stored;

    return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
  } catch {
    return "en";
  }
}

function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — the choice simply will not persist */
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: dictionaries[lang], format: defaultFormat }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export default LanguageProvider;
