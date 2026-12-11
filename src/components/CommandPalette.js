import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiArrowRight,
  FiDownload,
  FiCopy,
  FiLinkedin,
  FiGithub,
  FiGlobe,
  FiMessageCircle,
  FiFolder,
} from "react-icons/fi";
import pdf from "../Assets/CV.pdf";
import { useLanguage } from "../context/LanguageContext";
import { projects, publicRepoLinks } from "../data/projects";

const profile = {
  email: "yanimohellebi@gmail.com",
  linkedin: "https://www.linkedin.com/in/yani-m/",
  github: "https://github.com/yanimohellebi26",
};

const normalize = (v) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const openPalette = () => window.dispatchEvent(new Event("portfolio:palette"));

export default function CommandPalette() {
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const fr = language === "fr";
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

  const items = useMemo(() => {
    const go = (to) => () => navigate(to);
    const pages = [
      ["/", fr ? "Accueil" : "Home"],
      ["/about", fr ? "À propos" : "About"],
      ["/project", fr ? "Projets" : "Projects"],
      ["/resume", fr ? "CV" : "Resume"],
      ["/blog", "Blog"],
      ["/contact", "Contact"],
    ].map(([to, label]) => ({ group: fr ? "Pages" : "Pages", icon: FiArrowRight, label, run: go(to) }));
    const actions = [
      {
        icon: FiDownload,
        label: fr ? "Télécharger mon CV (PDF)" : "Download my résumé (PDF)",
        run: () => {
          const a = document.createElement("a");
          a.href = pdf;
          a.download = "CV-Yani-Mohellebi.pdf";
          a.click();
        },
      },
      {
        icon: FiCopy,
        label: fr ? `Copier l’email (${profile.email})` : `Copy email (${profile.email})`,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast(fr ? "Email copié" : "Email copied");
            setTimeout(() => setToast(""), 1800);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
        },
        keepOpen: true,
      },
      {
        icon: FiMessageCircle,
        label: fr ? "Poser une question à mon assistant IA" : "Ask my AI assistant a question",
        run: () => window.dispatchEvent(new CustomEvent("portfolio:ask")),
      },
      { icon: FiLinkedin, label: "LinkedIn", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      { icon: FiGithub, label: "GitHub", run: () => window.open(profile.github, "_blank", "noopener") },
      { icon: FiGlobe, label: fr ? "Switch to English" : "Passer en français", run: toggleLanguage },
    ].map((a) => ({ ...a, group: "Actions" }));
    const proj = projects.map((p) => ({
      group: fr ? "Projets" : "Projects",
      icon: FiFolder,
      label: (p.title[language] || p.title.en).replace(/\s+[—–]\s+/, " · "),
      // Private repos have no public link: fall back to the projects page.
      run: () => {
        const url = p.demoLink || publicRepoLinks(p)[0];
        if (url) window.open(url, "_blank", "noopener");
        else navigate("/project");
      },
    }));
    return [...pages, ...actions, ...proj];
  }, [fr, language, navigate, toggleLanguage]);

  const filtered = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    const list = items.filter((it) => terms.every((t) => normalize(`${it.group} ${it.label}`).includes(t)));
    return query ? list : list.filter((it) => it.group !== (fr ? "Projets" : "Projects")).concat(list.filter((it) => it.group === (fr ? "Projets" : "Projects")).slice(0, 5));
  }, [items, query, fr]);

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
    }
  };

  useEffect(() => {
    document.getElementById(`cmd-item-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  let lastGroup = null;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-[#0b0818]/70 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={close}>
      <div
        className="flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-brand-accent/25 bg-brand-surface/95 shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_40px_rgba(199,112,240,0.15)]"
        role="dialog"
        aria-modal="true"
        aria-label={fr ? "Palette de commandes" : "Command palette"}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 text-brand-muted">
          <FiSearch aria-hidden="true" />
          <input
            ref={inputRef}
            className="h-14 flex-1 bg-transparent text-base text-white placeholder:text-brand-muted focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={fr ? "Aller à une page, un projet, une action…" : "Go to a page, project or action…"}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={filtered[active] ? `cmd-item-${active}` : undefined}
          />
          <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[11px]">esc</kbd>
        </div>
        <ul className="flex-1 overflow-y-auto p-2" id="cmd-list" role="listbox">
          {filtered.length === 0 && <li className="p-6 text-center text-sm text-brand-muted">{fr ? "Aucun résultat" : "No results"}</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            const Icon = item.icon;
            return (
              <React.Fragment key={`${item.group}-${item.label}`}>
                {header && <li className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-muted" role="presentation">{header}</li>}
                <li
                  id={`cmd-item-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    i === active ? "bg-brand-accent/15 text-white" : "text-brand-text/80"
                  }`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                >
                  <Icon className={i === active ? "text-brand-accent" : "text-brand-muted"} aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2 text-xs text-brand-muted">
          <span><kbd className="font-mono">↑↓</kbd> {fr ? "naviguer" : "navigate"}</span>
          <span><kbd className="font-mono">↵</kbd> {fr ? "ouvrir" : "open"}</span>
          {toast && <span className="ml-auto text-emerald-400" role="status">{toast}</span>}
        </div>
      </div>
    </div>
  );
}
