import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { pathOf } from "../data/addresses";

const STORAGE_KEY = "portfolio-language";

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
});

/**
 * The language the site opens in, the same rule as the script at the head of public/index.html:
 * the one a link names (?lang=en, or an English address, /en/...), then the visitor's own earlier
 * choice; otherwise French for French-speaking browsers, English for the rest. A search engine
 * gets the language of the address it asked for, so each address is indexed in its own.
 */
export function initialLanguage() {
  const { pathname, search } = window.location;
  const asked = new URLSearchParams(search).get("lang");
  if (asked === "en" || asked === "fr") return asked;
  if (pathOf(pathname) !== pathname) return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr") return stored;
  } catch {
    /* storage unavailable */
  }
  if (/bot\b|crawler|spider/i.test(navigator.userAgent)) return "fr";
  return /^fr/i.test(navigator.languages?.[0] || navigator.language || "") ? "fr" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    // Only a choice made on the site is kept: following a link in one language is not choosing it.
    const choose = (next) => {
      setLanguage(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable */
      }
    };
    return { language, setLanguage: choose, toggleLanguage: () => choose(language === "en" ? "fr" : "en") };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
