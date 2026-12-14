import { useCallback } from "react";
import { useLanguage } from "./context/LanguageContext";

const NBSP = " ";
const NARROW_NBSP = " ";

/**
 * Typographic touches applied when a text is displayed, so the sources can be typed plainly:
 * curly apostrophes in both languages and, in French, the non-breaking spaces that keep
 * « : ; ! ? » and % from starting a line.
 */
export function typo(text, language) {
  if (typeof text !== "string") return text;
  let out = text.replace(/(\p{L})'/gu, "$1’");
  if (language === "fr") {
    out = out
      .replace(/ ([;!?])/g, `${NARROW_NBSP}$1`)
      .replace(/ :/g, `${NBSP}:`)
      .replace(/« /g, `«${NBSP}`)
      .replace(/ »/g, `${NBSP}»`)
      .replace(/(\d) %/g, `$1${NARROW_NBSP}%`);
  }
  return out;
}

/** Picks the current language out of a `{ fr, en }` pair (a plain string is returned as is). */
export function pick(value, language) {
  if (value === null || value === undefined) return value;
  if (typeof value === "object" && !Array.isArray(value) && ("fr" in value || "en" in value)) {
    return value[language] ?? value.en ?? value.fr;
  }
  return value;
}

/**
 * const t = useT();  t({ fr: "Projets", en: "Projects" })  or  t("already chosen text")
 * `t.language` is the current language, `t.fr` is true in French.
 */
export function useT() {
  const { language } = useLanguage();
  const t = useCallback((value) => typo(pick(value, language), language), [language]);
  t.language = language;
  t.fr = language === "fr";
  return t;
}
