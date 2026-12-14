import React from "react";
import { useT } from "../i18n";
import { Ext, PageLink } from "./ui";
import { NAV } from "./Navbar";
import { links, person } from "../data/profile";

export default function Footer() {
  const t = useT();
  return (
    <footer className="no-print mt-auto border-t border-line">
      <div className="page flex flex-wrap items-start justify-between gap-x-12 gap-y-6 pb-10 pt-9 text-[0.9375rem] md:pb-24 2xl:pb-9">
        <p className="max-w-[40ch] text-soft">
          <span className="text-ink">{person.name}</span>, {t({ fr: "ingénieur IA", en: "AI engineer" })}, {t(person.location)}. {t(person.availability)}
        </p>
        <div className="space-y-2">
          <nav aria-label={t({ fr: "Pages du site", en: "Site pages" })}>
            <ul className="links flex flex-wrap gap-x-5 gap-y-1.5">
              {NAV.map(({ to, label }) => (
                <li key={to}>
                  <PageLink to={to}>{t(label)}</PageLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="links flex flex-wrap gap-x-5 gap-y-1.5">
            <li>
              <a className="link" href={`mailto:${links.email}`}>
                {t({ fr: "E-mail", en: "Email" })}
              </a>
            </li>
            <li>
              <Ext href={links.linkedin}>LinkedIn</Ext>
            </li>
            <li>
              <Ext href={links.github}>GitHub</Ext>
            </li>
            <li>
              <Ext href={`${links.github}/portfolio`}>{t({ fr: "Code de ce site", en: "Source of this site" })}</Ext>
            </li>
            <li>
              <button type="button" className="link" onClick={() => window.dispatchEvent(new CustomEvent("portfolio:ask"))}>
                {t({ fr: "Assistant du site", en: "Site assistant" })}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
