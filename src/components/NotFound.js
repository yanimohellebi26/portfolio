import React from "react";
import { useT } from "../i18n";
import { PageLink } from "./ui";
import { openPalette } from "./CommandPalette";

/** Unknown address: say so, and give the ways out. */
export default function NotFound() {
  const t = useT();
  return (
    <div className="ground">
      <section className="page pb-24 pt-16 sm:pt-24">
        <h1 className="display">{t({ fr: "Cette page n'existe pas", en: "This page does not exist" })}</h1>
        <p className="lead mt-5 max-w-measure text-soft">
          {t({
            fr: "L'adresse est peut-être ancienne ou mal recopiée. Le site a changé en décembre 2026 : l'ancien blog est devenu la page Recherche.",
            en: "The address may be old or mistyped. The site changed in December 2026: the former blog became the Research page.",
          })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PageLink to="/" className="btn btn-primary">
            {t({ fr: "Aller à l'accueil", en: "Go to the home page" })}
          </PageLink>
          <PageLink to="/project" className="btn btn-quiet">
            {t({ fr: "Voir les projets", en: "See the projects" })}
          </PageLink>
          <button type="button" onClick={openPalette} className="btn btn-quiet">
            {t({ fr: "Rechercher sur le site", en: "Search the site" })}
          </button>
        </div>
      </section>
    </div>
  );
}
