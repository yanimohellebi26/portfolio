import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiMoon, FiSearch, FiSun, FiX } from "react-icons/fi";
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

export default function Navbar() {
  const t = useT();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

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
    <header className="no-print sticky top-0 z-40 border-b border-line bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-onsignal"
      >
        {t({ fr: "Aller au contenu", en: "Skip to content" })}
      </a>
      <div className="page flex h-16 items-center gap-4">
        <Link to="/" className="mr-auto rounded-sm font-display text-[1.5rem] leading-none tracking-[-0.01em]">
          {person.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label={t({ fr: "Navigation principale", en: "Main navigation" })}>
          {NAV.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {t(label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:ml-3">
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
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <nav className="page flex flex-col py-2" aria-label={t({ fr: "Navigation principale", en: "Main navigation" })}>
            {NAV.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `border-b border-line py-3.5 font-display text-[1.6rem] leading-none last:border-b-0 ${isActive ? "text-ink" : "text-soft"}`
                }
              >
                {t(label)}
              </NavLink>
            ))}
          </nav>
          <div className="page flex items-center justify-between border-t border-line py-3">
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </div>
      )}
    </header>
  );
}
