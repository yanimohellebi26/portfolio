import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiCopy, FiDownload, FiFolder, FiGithub, FiGlobe, FiLinkedin, FiMessageSquare, FiMoon, FiSearch, FiX } from "react-icons/fi";
import pdfEn from "../Assets/CV.pdf";
import pdfFr from "../Assets/CV-fr.pdf";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { useT } from "../i18n";
import { links } from "../data/profile";
import { CATEGORIES, projectHref, projects } from "../data/projects";
import { projectText } from "../data/projectText";

const normalize = (v) => v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const openPalette = () => window.dispatchEvent(new Event("portfolio:palette"));

/** Ctrl K (or the search button): go to a page or a project, or run an action, from the keyboard. */
export default function CommandPalette() {
  const { toggleLanguage } = useLanguage();
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();
  const t = useT();
  const fr = t.fr;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        lastFocus.current = document.activeElement;
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      lastFocus.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("portfolio:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("portfolio:palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  const groups = useMemo(() => ({ pages: "Pages", actions: "Actions", projects: fr ? "Projets" : "Projects" }), [fr]);

  const items = useMemo(() => {
    const go = (to) => () => navigate(to);
    // Third item: searched but not shown, in both languages, what a visitor would type to reach the page.
    const pages = [
      ["/", fr ? "Accueil" : "Home"],
      ["/project", fr ? "Projets" : "Projects", "demo code github"],
      ["/research", fr ? "Recherche" : "Research", "these phd article paper whypath"],
      ["/about", fr ? "Parcours" : "Background", "siemens alternance apprenticeship stage internship le2i formation education master dauphine experience competences skills"],
      ["/resume", fr ? "CV" : "Résumé", "cv resume pdf"],
      ["/contact", "Contact", "disponibilite availability cdi poste job hire email"],
    ].map(([to, label, keywords]) => ({ group: groups.pages, icon: FiArrowRight, label, keywords, run: go(to) }));
    const actions = [
      {
        icon: FiDownload,
        label: fr ? "Télécharger le CV (PDF)" : "Download the résumé (PDF)",
        run: () => {
          const a = document.createElement("a");
          a.href = fr ? pdfFr : pdfEn;
          a.download = fr ? "Yani_Mohellebi_CV_FR.pdf" : "Yani_Mohellebi_CV_EN.pdf";
          a.click();
        },
      },
      {
        icon: FiCopy,
        label: fr ? `Copier l'adresse e-mail (${links.email})` : `Copy the email address (${links.email})`,
        run: async () => {
          try {
            await navigator.clipboard.writeText(links.email);
            setToast(fr ? "Adresse copiée" : "Address copied");
            setTimeout(() => setToast(""), 1800);
          } catch {
            window.location.href = `mailto:${links.email}`;
          }
        },
        keepOpen: true,
      },
      {
        icon: FiMessageSquare,
        label: fr ? "Poser une question à l'assistant du site" : "Ask the site assistant a question",
        run: () => window.dispatchEvent(new CustomEvent("portfolio:ask")),
      },
      { icon: FiLinkedin, label: "LinkedIn", run: () => window.open(links.linkedin, "_blank", "noopener") },
      { icon: FiGithub, label: "GitHub", run: () => window.open(links.github, "_blank", "noopener") },
      { icon: FiGlobe, label: fr ? "Switch to English" : "Passer en français", run: toggleLanguage },
      { icon: FiMoon, label: fr ? "Changer de thème, clair ou sombre" : "Switch theme, light or dark", run: toggleTheme },
    ].map((a) => ({ ...a, group: groups.actions }));
    const proj = projects.map((p) => {
      const text = projectText(p, fr ? "fr" : "en");
      const field = CATEGORIES.find((c) => c.id === p.category);
      return {
        group: groups.projects,
        icon: FiFolder,
        label: text.name,
        hint: text.tagline,
        // Searched but not shown: "pytorch", "lidar" or "agents" finds the projects that use, mention or belong to it.
        keywords: `${text.summary} ${text.stack.join(" ")} ${field ? field[fr ? "fr" : "en"] : ""}`,
        run: go(projectHref(p)),
      };
    });
    return [...pages, ...actions, ...proj];
  }, [fr, groups, navigate, toggleLanguage, toggleTheme]);

  const filtered = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    const list = items.filter((it) => terms.every((term) => normalize(`${it.group} ${it.label} ${it.hint || ""} ${it.keywords || ""}`).includes(term)));
    // Without a query, only the first projects are listed: typing finds the others.
    return query ? list : list.filter((it) => it.group !== groups.projects).concat(list.filter((it) => it.group === groups.projects).slice(0, 5));
  }, [items, query, groups]);

  useEffect(() => setActive(0), [query]);

  const run = (item) => {
    item.run();
    if (!item.keepOpen) close();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      run(filtered[active]);
    } else if (e.key === "Tab") {
      // The field is the dialog's only stop: focus stays in it while the palette is open.
      e.preventDefault();
    }
  };

  useEffect(() => {
    document.getElementById(`cmd-item-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  let lastGroup = null;
  const key = "rounded border border-line px-1.5 py-px text-[0.75rem] text-soft";
  return (
    <div className="no-print fixed inset-0 z-[80] flex items-start justify-center bg-plate/50 px-4 pt-[12vh]" onMouseDown={close}>
      <div
        className="flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-edge bg-paper shadow-lift"
        role="dialog"
        aria-modal="true"
        aria-label={t({ fr: "Recherche et commandes", en: "Search and commands" })}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 text-soft">
          <FiSearch aria-hidden="true" />
          <input
            ref={inputRef}
            className="h-14 min-w-0 flex-1 bg-transparent text-[1.0625rem] text-ink placeholder:text-soft focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ fr: "Page, projet, technologie", en: "Page, project, technology" })}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={filtered[active] ? `cmd-item-${active}` : undefined}
            aria-label={t({ fr: "Rechercher une page, un projet, une technologie ou une action", en: "Search a page, a project, a technology or an action" })}
          />
          <kbd className={`${key} [@media(pointer:coarse)]:hidden`}>esc</kbd>
          {/* On a touch screen there is no Escape key. */}
          <button
            type="button"
            onClick={close}
            className="-mr-2 hidden h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink hover:bg-wash [@media(pointer:coarse)]:inline-flex"
            aria-label={t({ fr: "Fermer la recherche", en: "Close the search" })}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto p-2" id="cmd-list" role="listbox">
          {filtered.length === 0 && (
            <li className="p-6 text-center text-soft" role="presentation">
              {t({ fr: "Rien ne correspond à cette recherche.", en: "Nothing matches this search." })}
            </li>
          )}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            const Icon = item.icon;
            return (
              <React.Fragment key={`${item.group}-${item.label}`}>
                {header && (
                  <li className="px-3 pb-1 pt-3 text-[0.8125rem] text-soft" role="presentation">
                    {header}
                  </li>
                )}
                <li
                  id={`cmd-item-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`flex cursor-pointer items-baseline gap-3 rounded-md px-3 py-2.5 text-[0.975rem] ${i === active ? "bg-wash" : ""}`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                >
                  <Icon className="shrink-0 translate-y-0.5 text-soft" aria-hidden="true" />
                  <span>{t(item.label)}</span>
                  {item.hint && <span className="hidden truncate text-[0.875rem] text-soft sm:inline">{t(item.hint)}</span>}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        <div className={`flex items-center gap-4 border-t border-line px-4 py-2 text-[0.8125rem] text-soft ${toast ? "" : "[@media(pointer:coarse)]:hidden"}`}>
          <span className="[@media(pointer:coarse)]:hidden">
            <kbd className={key}>↑↓</kbd> {t({ fr: "choisir", en: "choose" })}
          </span>
          <span className="[@media(pointer:coarse)]:hidden">
            <kbd className={key}>↵</kbd> {t({ fr: "ouvrir", en: "open" })}
          </span>
          {toast && (
            <span className="ml-auto text-ok" role="status">
              {toast}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
