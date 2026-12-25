import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Ext, PageLink, Rich, lift } from "../ui";
import TryNow from "./TryNow";
import ProjectCard, { mainLinks } from "../Projects/ProjectCards";
import { experience, links, person, research, researchThemes } from "../../data/profile";
import { FEATURED_IDS, pageOf, projectHref, projects } from "../../data/projects";
import { projectName } from "../../data/projectText";
import portrait288 from "../../Assets/portrait-288.webp";
import portrait384 from "../../Assets/portrait-384.webp";
import portrait576 from "../../Assets/portrait-576.webp";
import portrait768 from "../../Assets/portrait-768.webp";

const ROW = "grid gap-x-6 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[7.5rem_1fr]";

const featured = FEATURED_IDS.map((id) => projects.find((project) => project.id === id)).filter(Boolean);

/* "Article en préparation" inside a sentence; the proper nouns that follow keep their capitals. */
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

/** "Hémicycle 12, Assistant de cours M1 et XAI sur graphe", each name a link to the project. */
function NamedProjects({ items }) {
  const t = useT();
  return items.map((project, index) => (
    <React.Fragment key={project.id}>
      {index > 0 && (index === items.length - 1 ? t({ fr: " et ", en: " and " }) : ", ")}
      <PageLink to={projectHref(project)}>{t(projectName(project, t.language))}</PageLink>
    </React.Fragment>
  ));
}

/**
 * The first screen reads like the head of a résumé: who, what, how to reach him, then five lines.
 * Each line's label leads to the page that says more.
 *
 * The portrait is a bust whose shoulders fade into the page, the grid showing faintly around them:
 * on a wide screen at the right of the name and the five lines, on a narrower one smaller, beside
 * the buttons (see .hero in index.css).
 */
function Hero() {
  const t = useT();
  const [role, studies, researchRow] = person.summary;
  const rows = [
    {
      to: "/contact",
      label: person.availabilityRow.label,
      text: (
        <>
          <mark>{t(person.availabilityRow.when)}</mark>
          {t(person.availabilityRow.rest)}
        </>
      ),
    },
    { to: "/about", label: role.label, text: t(role.text) },
    { to: "/about#education", label: studies.label, text: t(studies.text) },
    // The next two are said again further down: a phone goes to the first project sooner without them.
    { to: "/research", label: researchRow.label, text: t(researchRow.text), extra: true },
    {
      to: "/project",
      extra: true,
      label: { fr: "Projets", en: "Projects" },
      text: (
        <>
          <NamedProjects items={featured.slice(0, 3)} />.
        </>
      ),
    },
  ];

  // Under a mouse a whole line leads where its label leads.
  const line = lift(true, "row");

  return (
    <div className="ground hero-ground">
      <section className="hero page pb-9 pt-8 sm:pb-20 sm:pt-16" aria-labelledby="hero-title">
        <div className="hero-head pb-8">
          <h1 className="display" id="hero-title">
            {person.name}
          </h1>
          <p className="mt-5 max-w-[36ch] font-display text-[1.6rem] leading-[1.25] sm:text-[1.95rem]">{t(person.tagline)}</p>

          <div className="hero-actions mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-3">
              <PageLink to="/resume" className="btn btn-primary">
                {t({ fr: "Voir le CV", en: "View the résumé" })}
              </PageLink>
              <a href={`mailto:${links.email}`} className="btn btn-quiet">
                {t({ fr: "M'écrire", en: "Email me" })}
              </a>
            </span>
            <span className="links flex items-center gap-x-5">
              <Ext href={links.linkedin}>LinkedIn</Ext>
              <Ext href={links.github}>GitHub</Ext>
            </span>
          </div>
        </div>

        <img
          className="hero-portrait"
          src={portrait384}
          srcSet={`${portrait288} 288w, ${portrait384} 384w, ${portrait576} 576w, ${portrait768} 768w`}
          sizes="(min-width: 1024px) 24rem, (min-width: 768px) 10rem, 11rem"
          width="768"
          height="958"
          alt={t({ fr: `Portrait de ${person.name}`, en: `Portrait of ${person.name}` })}
        />

        <dl className="hero-facts max-w-measure border-t border-line">
          {rows.map((row) => (
            <div key={row.to} {...line} className={`${ROW} ${line.className} ${row.extra ? "max-sm:hidden" : ""}`}>
              <dt className="links">
                <PageLink to={row.to} data-main className="link marker text-soft">
                  {t(row.label)}
                </PageLink>
              </dt>
              <dd className="m-0">{row.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export default function Home() {
  const t = useT();
  const job = experience.find((entry) => entry.current);
  const works = (theme) => (theme.works || []).map((id) => research.find((work) => work.id === id)).filter(Boolean);

  return (
    <>
      <Hero />

      <Band
        id="role"
        title={t({ fr: "Poste actuel", en: "Current role" })}
        aside={<PageLink to="/about">{t({ fr: "Tout le parcours", en: "Full background" })}</PageLink>}
      >
        <Entry title={job.title} org={job.org} place={job.place} when={job.when}>
          <ul className="space-y-3">
            {job.brief.map((line) => (
              <li key={line.en}>
                <Rich>{line}</Rich>
              </li>
            ))}
          </ul>
        </Entry>
      </Band>

      <Band
        wide
        id="projects"
        title={t({ fr: "Projets choisis", en: "Selected projects" })}
        aside={<PageLink to="/project">{t({ fr: "Tous les projets", en: "All projects" })}</PageLink>}
      >
        <ul className="cards divide-y divide-line [--row-bottom:2.5rem] [--row-top:2.5rem]">
          {featured.map((project, index) => (
            <li key={project.id} className="first:[--row-top:0rem] last:[--row-bottom:0rem]">
              <ProjectCard
                {...project}
                id={undefined}
                videoId={project.id}
                {...mainLinks(project)}
                to={pageOf(project)}
                large
                image={index === 0 ? "eager" : "lazy"}
                title={t(project.title)}
                description={t(project.description)}
                summary={project.summary ? t(project.summary) : undefined}
              />
            </li>
          ))}
        </ul>
      </Band>

      <Band
        wide
        id="try"
        title={t({ fr: "À essayer maintenant", en: "Try it now" })}
        aside={<span className="text-soft">{t({ fr: "Sans compte, sur téléphone ou ordinateur", en: "No account needed, on a phone or a computer" })}</span>}
      >
        <TryNow />
      </Band>

      <Band
        id="research"
        title={t({ fr: "Recherche", en: "Research" })}
        aside={<PageLink to="/research">{t({ fr: `Les ${research.length} travaux`, en: `All ${research.length} works` })}</PageLink>}
      >
        <ul className="space-y-8">
          {researchThemes.map((theme) => (
            <li key={theme.id}>
              <h3 className="subtitle">{t(theme.title)}</h3>
              <p className="mt-2 max-w-measure">{t(theme.text)}</p>
              <ul className="mt-3 max-w-measure space-y-2 text-[0.975rem]">
                {works(theme).map((work) => (
                  <li key={work.id}>
                    <PageLink to={`/research#w-${work.id}`}>{t(work.title)}</PageLink>
                    <span className="text-soft"> ({lowerFirst(t(work.kind))})</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="contact" title={t({ fr: "Me joindre", en: "Get in touch" })}>
        <p className="max-w-measure">{t(person.contactLine)}</p>
        <p className="mt-5">
          <a href={`mailto:${links.email}`} className="link inline-block break-all bg-clip-content py-1 font-display text-[1.6rem] leading-tight sm:text-[2.1rem]">
            {links.email}
          </a>
        </p>
        <p className="links mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Ext href={links.linkedin}>LinkedIn</Ext>
          <Ext href={links.github}>GitHub</Ext>
          <PageLink to="/contact">{t({ fr: "Formulaire de contact", en: "Contact form" })}</PageLink>
        </p>
        <p className="note mt-6 max-w-measure">
          <button type="button" className="link bg-clip-content py-[0.45rem]" onClick={() => window.dispatchEvent(new CustomEvent("portfolio:ask"))}>
            {t({ fr: "L'assistant du site", en: "The site assistant" })}
          </button>
          {t({
            fr: " répond aussi aux questions sur mon parcours, à partir de mon CV et de mes projets.",
            en: " also answers questions about my background, from my résumé and projects.",
          })}
        </p>
      </Band>
    </>
  );
}
