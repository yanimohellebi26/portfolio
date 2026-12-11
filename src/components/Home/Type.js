import React, { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

const TYPING_DELAY = 110;
const DELETING_DELAY = 45;
const HOLD_DELAY = 1500;
const TRANSITION_DELAY = 400;

function Type({ language: languageOverride }) {
  const { language: contextLanguage } = useLanguage();
  const language = languageOverride || contextLanguage || "en";

  const strings = useMemo(
    () =>
      language === "fr"
        ? [
            "Ingénieur R&D IA chez Siemens DISW",
            "Agents LLM & systèmes RAG",
            "Vision 3D & nuages de points",
            "Développeur Full Stack & IA",
          ]
        : [
            "AI R&D Engineer at Siemens DISW",
            "LLM agents & RAG systems",
            "3D vision & point clouds",
            "Full Stack & AI Developer",
          ],
    [language]
  );

  // The first title is shown whole on arrival (it is the hero's largest text, so typing it
  // letter by letter pushed Largest Contentful Paint back by ~3 s); the loop starts after it.
  const [displayed, setDisplayed] = useState(strings[0]);
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setDisplayed(strings[0]);
    setStringIndex(0);
    setIsDeleting(false);
  }, [strings]);

  useEffect(() => {
    if (!strings.length) {
      return;
    }

    const currentString = strings[stringIndex % strings.length];
    const currentComplete = displayed === currentString;
    const isEmpty = displayed === "";

    let timeoutId;

    if (currentComplete && !isDeleting) {
      timeoutId = setTimeout(() => setIsDeleting(true), HOLD_DELAY);
    } else if (isEmpty && isDeleting) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setStringIndex((prev) => (prev + 1) % strings.length);
      }, TRANSITION_DELAY);
    } else {
      timeoutId = setTimeout(() => {
        const nextLength = displayed.length + (isDeleting ? -1 : 1);
        setDisplayed(currentString.slice(0, Math.max(0, nextLength)));
      }, isDeleting ? DELETING_DELAY : TYPING_DELAY);
    }

    return () => clearTimeout(timeoutId);
  }, [displayed, isDeleting, stringIndex, strings]);

  return (
    <span className="flex min-h-[4.5rem] items-start text-2xl font-semibold text-brand-accent sm:min-h-0 sm:items-center md:text-3xl">
      {/* Screen readers get the full list once instead of letter-by-letter updates. */}
      <span className="sr-only">{strings.join(", ")}</span>
      <span aria-hidden="true">
        {displayed}
        <span className="ml-2 inline-block h-6 w-[2px] translate-y-1 animate-pulse bg-brand-accent/80" />
      </span>
    </span>
  );
}

export default Type;
