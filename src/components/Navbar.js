import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiMessageSquare, FiMoon, FiSearch, FiSun, FiX } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { useT } from "../i18n";
import { openPalette } from "./CommandPalette";
import { person } from "../data/profile";

export const NAV = [
  { to: "/project", label: { fr: "Projets", en: "Projects" } },
  { to: "/research", label: { fr: "Recherche", en: "Research" } },
  { to: "/about", label: { fr: "Parcours", en: "Background" } },
  { to: "/resume", label: { fr: "CV", en: "Résumé" } },
  { to: "/contact", label: { fr: "Contact", en: "Contact" } },
];

const iconButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors duration-150 hover:bg-wash";

function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  const t = useT();
  return (
    <div className="flex items-center rounded-md border border-line p-0.5" role="group" aria-label={t({ fr: "Langue", en: "Language" })}>
      {[
        ["fr", "FR", "Français"],
        ["en", "EN", "English"],
      ].map(([code, short, full]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={language === code}
          aria-label={`${short}, ${full}`}
          onClick={() => setLanguage(code)}
          className={`h-8 rounded px-2 text-[0.85rem] font-medium transition-colors duration-150 ${
            language === code ? "bg-ink text-paper" : "text-soft hover:text-ink"
          }`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const t = useT();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={iconButton}
      aria-label={dark ? t({ fr: "Passer au thème clair", en: "Switch to the light theme" }) : t({ fr: "Passer au thème sombre", en: "Switch to the dark theme" })}
    >
      {dark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}

/**
 * On the home page the name is already the page's title: the header shows it only once that
 * title has scrolled out of view. Every other page shows it from the start.
 */
function useBrandShown(pathname) {
  const [shown, setShown] = useState(pathname !== "/");
  useEffect(() => {
    const title = pathname === "/" ? document.getElementById("hero-title") : null;
    if (!title || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    // The header covers the top 4rem of the window: the title is gone once it is under it.
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    observer.observe(title);
    return () => observer.disconnect();
  }, [pathname]);
  return shown;
}

export default function Navbar() {
  const t = useT();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const brandShown = useBrandShown(pathname);

  // The menu closes when the page changes and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = ({ isActive }) =>
    `rounded-sm py-1 text-[0.975rem] underline-offset-[0.45em] transition-colors duration-150 ${
      isActive ? "text-ink underline decoration-2" : "text-soft hover:text-ink"
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-lit">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-onsignal"
      >
        {t({ fr: "Aller au contenu", en: "Skip to content" })}
      </a>
      <div className="page flex h-16 items-center gap-4 md:gap-3 lg:gap-4">
        <Link
          to="/"
          className="relative mr-auto inline-flex items-center rounded-sm py-2 font-display text-[1.5rem] leading-none tracking-[-0.01em] md:whitespace-nowrap"
          aria-label={brandShown ? undefined : `YM, ${person.name}`}
        >
          {/* Only the shown mark is visible text, so the accessible name starts with what is read on screen. */}
          <span className={`transition-[opacity,visibility] duration-200 ${brandShown ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`} aria-hidden={!brandShown || undefined}>
            {person.name}
          </span>
          <span
            className={`absolute left-0 text-soft transition-[opacity,visibility] duration-200 hover:text-ink ${brandShown ? "pointer-events-none invisible opacity-0" : "visible opacity-100"}`}
            aria-hidden="true"
          >
            YM
          </span>
        </Link>

        <nav className="hidden items-center gap-3 md:flex lg:gap-7" aria-label={t({ fr: "Navigation principale", en: "Main navigation" })}>
          {NAV.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {t(label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 lg:ml-3">
          <button
            type="button"
            onClick={openPalette}
            className={iconButton}
            aria-label={t({ fr: "Rechercher une page ou un projet (Ctrl K)", en: "Search a page or project (Ctrl K)" })}
            aria-keyshortcuts="Control+K Meta+K"
          >
            <FiSearch aria-hidden="true" />
          </button>
          <div className="hidden items-center gap-1 md:flex">
            <ThemeSwitch />
            <LanguageSwitch />
          </div>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t({ fr: "Fermer le menu", en: "Close the menu" }) : t({ fr: "Ouvrir le menu", en: "Open the menu" })}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="menu-in max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-lit supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] md:hidden">
          <nav className="page flex flex-col py-2" aria-label="Menu">
            {[{ to: "/", label: { fr: "Accueil", en: "Home" } }, ...NAV].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-line py-3.5 font-display text-[1.6rem] leading-none last:border-b-0 ${isActive ? "text-ink" : "text-soft"}`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(label)}
                    {/* The page being read: the same yellow as the highlighted date of the home page. */}
                    {isActive && <span className="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden="true" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="page border-t border-line py-3">
            {/* On a phone the assistant has no button of its own over the page: it is opened from here. */}
            <button
              type="button"
              className="btn btn-quiet w-full"
              aria-haspopup="dialog"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new CustomEvent("portfolio:ask"));
              }}
            >
              <FiMessageSquare aria-hidden="true" />
              {t({ fr: "Interroger l'assistant IA", en: "Ask the AI assistant" })}
            </button>
            <div className="mt-3 flex items-center justify-between">
              <LanguageSwitch />
              <ThemeSwitch />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
