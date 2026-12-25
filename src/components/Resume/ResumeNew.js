import React from "react";
import pdfEn from "../../Assets/CV.pdf";
import pdfFr from "../../Assets/CV-fr.pdf";
import previewEn from "../../Assets/cv-en.webp";
import previewFr from "../../Assets/cv-fr.webp";
import { useT } from "../../i18n";
import { Onward, PageHeader, PageLink } from "../ui";
import { cvUpdated, links } from "../../data/profile";
import { projects, studied } from "../../data/projects";

/* Both files come from ../cv (make site): a one-page PDF per language and its picture. */
export const CV = {
  fr: { pdf: pdfFr, preview: previewFr, file: "Yani_Mohellebi_CV_FR.pdf" },
  en: { pdf: pdfEn, preview: previewEn, file: "Yani_Mohellebi_CV_EN.pdf" },
};

/**
 * Résumé page: the page of the PDF as a picture (no viewer to download, nothing jumps), with
 * the PDF one click away in both languages. The same content is text on the background page.
 */
export default function ResumeNew() {
  const t = useT();
  const mine = CV[t.language] || CV.en;
  const other = t.fr ? CV.en : CV.fr;

  return (
    <>
      <PageHeader title={t({ fr: "CV", en: "Résumé" })}>
        {t({ fr: `Une page, mise à jour en ${cvUpdated.fr}.`, en: `One page, updated in ${cvUpdated.en}.` })}
      </PageHeader>

      <section className="band" aria-label={t({ fr: "Téléchargement et aperçu", en: "Download and preview" })}>
        <div className="page grid gap-x-12 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:sticky lg:top-24 lg:flex-col lg:items-stretch lg:self-start">
            <a href={mine.pdf} download={mine.file} className="btn btn-primary">
              {t({ fr: "Télécharger le PDF", en: "Download the PDF" })}
            </a>
            <a href={other.pdf} download={other.file} className="btn btn-quiet" hrefLang={t.fr ? "en" : "fr"}>
              {t({ fr: "English version (PDF)", en: "Version française (PDF)" })}
            </a>
            <p className="links text-[0.975rem] lg:mt-2">
              <PageLink to="/about">{t({ fr: "Le même contenu en texte", en: "The same content as text" })}</PageLink>
            </p>
          </div>

          <a
            href={mine.pdf}
            target="_blank"
            rel="noreferrer"
            className="block max-w-[50rem] rounded-md border border-line bg-white shadow-lift"
            aria-label={t({ fr: "Ouvrir le CV en PDF dans un nouvel onglet", en: "Open the résumé PDF in a new tab" })}
          >
            <img
              src={mine.preview}
              width="1191"
              height="1684"
              alt={t({
                fr: "Aperçu du CV de Yani Mohellebi : formation, expérience, compétences, projets et engagements.",
                en: "Preview of Yani Mohellebi's résumé: education, experience, skills, projects and activities.",
              })}
              className="block h-auto w-full rounded-md"
              fetchpriority="high"
            />
          </a>
        </div>
      </section>

      <Onward
        label={{ fr: "Après le CV", en: "After the résumé" }}
        to="/project"
        title={{ fr: "Les projets", en: "The projects" }}
        more={[
          { to: "/research", label: { fr: "Recherche", en: "Research" } },
          { href: `mailto:${links.email}`, label: { fr: "M'écrire", en: "Email me" } },
          { to: "/contact", label: { fr: "Formulaire de contact", en: "Contact form" } },
        ]}
      >
        {t({
          fr: `${projects.length} projets avec leur code et leurs démos, dont ${studied().length} avec une page détaillée.`,
          en: `${projects.length} projects with their code and demos, ${studied().length} of them with a detailed page.`,
        })}
      </Onward>
    </>
  );
}
