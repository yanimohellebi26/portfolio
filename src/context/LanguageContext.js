import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-language";

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
});

/**
 * A link that names a language wins (?lang=en, to send the English site to someone), then the
 * visitor's own earlier choice; otherwise French for French-speaking browsers, English for the rest.
 */
export function initialLanguage() {
  try {
    const asked = new URLSearchParams(window.location.search).get("lang");
    if (asked === "en" || asked === "fr") return asked;
  } catch {
    /* no address to read */
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr") return stored;
  } catch {
    /* storage unavailable */
  }
  const preferred = (typeof navigator !== "undefined" && (navigator.languages?.[0] || navigator.language)) || "en";
  return preferred.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* storage unavailable */
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === "en" ? "fr" : "en")),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
