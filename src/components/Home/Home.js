import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Ext, PageLink, Rich, Stack, lift } from "../ui";
import ProjectCard from "../Projects/ProjectCards";
import PointCloud from "./PointCloud";
import { experience, links, person, research, researchThemes } from "../../data/profile";
import { FEATURED_IDS, pageOf, projectHref, projects } from "../../data/projects";
import { projectName } from "../../data/projectText";
import { studyOf } from "../../data/studies";
import portrait256 from "../../Assets/portrait-256.webp";
import portrait384 from "../../Assets/portrait-384.webp";
import portrait640 from "../../Assets/portrait-640.webp";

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
 * One line crosses it: on the left it is the rule over the five lines, on the right the top edge of
 * the point cloud's plate, and the portrait stands on it. On a narrow screen the plate comes last
 * and the portrait stands on the rule, beside the buttons (see .hero in index.css).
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
    { to: "/research", label: researchRow.label, text: t(researchRow.text) },
    {
      to: "/project",
      label: { fr: "Projets", en: "Projects" },
      text: (
        <>
          <NamedProjects items={featured.slice(0, 3)} />
          {t({ fr: `, parmi ${projects.length}.`, en: `, out of ${projects.length}.` })}
        </>
      ),
    },
  ];

  // Under a mouse a whole line leads where its label leads.
  const line = lift(true, "row");

  return (
    <div className="ground">
      <section className="hero page pb-14 pt-10 sm:pb-20 sm:pt-16" aria-labelledby="hero-title">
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
          srcSet={`${portrait256} 256w, ${portrait384} 384w, ${portrait640} 640w`}
          sizes="(min-width: 1024px) 17rem, (min-width: 640px) 9rem, 7.5rem"
          width="640"
          height="634"
          alt={t({ fr: `Portrait de ${person.name}`, en: `Portrait of ${person.name}` })}
        />

        <dl className="hero-facts max-w-measure border-t border-line">
          {rows.map((row) => (
            <div key={row.to} {...line} className={`${ROW} ${line.className}`}>
              <dt className="links">
                <PageLink to={row.to} data-main className="link marker text-soft">
                  {t(row.label)}
                </PageLink>
              </dt>
              <dd className="m-0">{row.text}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-plate">
          <PointCloud />
        </div>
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
          <ul className="bullets">
            {job.points.map((point) => (
              <li key={point.en}>
                <Rich>{point}</Rich>
              </li>
            ))}
          </ul>
          <Stack items={job.stack} className="mt-4" />
        </Entry>
      </Band>

      <Band
        id="projects"
        title={t({ fr: "Projets choisis", en: "Selected projects" })}
        aside={<PageLink to="/project">{t({ fr: `Les ${projects.length} projets`, en: `All ${projects.length} projects` })}</PageLink>}
      >
        <ul className="cards divide-y divide-line [--row-bottom:2.5rem] [--row-top:2.5rem]">
          {featured.map((project, index) => (
            <li key={project.id} className="first:[--row-top:0rem] last:[--row-bottom:0rem]">
              <ProjectCard
                {...project}
                id={undefined}
                to={pageOf(project)}
                title={t(project.title)}
                description={t(project.description)}
                summary={project.summary ? t(project.summary) : undefined}
                size={index === 0 ? "lead" : "feature"}
                cover={index === 0 ? studyOf(project.id)?.cover : undefined}
              />
            </li>
          ))}
        </ul>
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
          <a href={`mailto:${links.email}`} className="link break-all font-display text-[1.6rem] leading-tight sm:text-[2.1rem]">
            {links.email}
          </a>
        </p>
        <p className="links mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Ext href={links.linkedin}>LinkedIn</Ext>
          <Ext href={links.github}>GitHub</Ext>
          <PageLink to="/contact">{t({ fr: "Formulaire de contact", en: "Contact form" })}</PageLink>
        </p>
        <p className="note mt-6 max-w-measure">
          <button type="button" className="link" onClick={() => window.dispatchEvent(new CustomEvent("portfolio:ask"))}>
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
