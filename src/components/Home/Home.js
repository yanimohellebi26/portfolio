import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Ext, PageLink, Rich, Stack } from "../ui";
import ProjectCard from "../Projects/ProjectCards";
import PointCloud from "./PointCloud";
import { education, experience, links, person, research, researchThemes } from "../../data/profile";
import { FEATURED_IDS, projects } from "../../data/projects";

const ROW = "grid gap-x-6 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[7.5rem_1fr]";

const featured = FEATURED_IDS.map((id) => projects.find((project) => project.id === id)).filter(Boolean);

function Hero() {
  const t = useT();
  return (
    <section className="page grid items-start gap-x-14 gap-y-10 pb-14 pt-10 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]" aria-labelledby="hero-title">
      <div>
        <h1 className="display" id="hero-title">
          {person.name}
        </h1>
        <p className="mt-5 max-w-[36ch] font-display text-[1.6rem] leading-[1.25] sm:text-[1.95rem]">{t(person.tagline)}</p>

        <dl className="mt-8 max-w-measure border-t border-line">
          {person.summary.map((row) => (
            <div key={row.label.en} className={ROW}>
              <dt className="text-soft">{t(row.label)}</dt>
              <dd className="m-0">{t(row.text)}</dd>
            </div>
          ))}
          <div className={ROW}>
            <dt className="text-soft">{t(person.availabilityRow.label)}</dt>
            <dd className="m-0">
              <mark>{t(person.availabilityRow.when)}</mark>
              {t(person.availabilityRow.rest)}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
          <PageLink to="/resume" className="btn btn-primary">
            {t({ fr: "Voir le CV", en: "View the résumé" })}
          </PageLink>
          <a href={`mailto:${links.email}`} className="btn btn-quiet">
            {t({ fr: "M'écrire", en: "Email me" })}
          </a>
          <span className="ml-1 flex items-center gap-x-5">
            <Ext href={links.linkedin}>LinkedIn</Ext>
            <Ext href={links.github}>GitHub</Ext>
          </span>
        </div>
      </div>

      <PointCloud />
    </section>
  );
}

export default function Home() {
  const t = useT();
  const job = experience.find((entry) => entry.current);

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
        <ul className="space-y-12">
          {featured.map((project, index) => (
            <li key={project.id}>
              <ProjectCard
                {...project}
                id={undefined}
                title={t(project.title)}
                description={t(project.description)}
                summary={project.summary ? t(project.summary) : undefined}
                size="feature"
                image={index === 0 ? "eager" : "lazy"}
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
            </li>
          ))}
        </ul>
      </Band>

      <Band id="education" title={t({ fr: "Formation", en: "Education" })}>
        <ul className="space-y-8">
          {education.map((item) => (
            <li key={item.id}>
              <Entry title={item.title} org={item.org} when={item.when}>
                <p>
                  <Rich>{item.text}</Rich>
                </p>
              </Entry>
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
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Ext href={links.linkedin}>LinkedIn</Ext>
          <Ext href={links.github}>GitHub</Ext>
          <PageLink to="/contact">{t({ fr: "Formulaire de contact", en: "Contact form" })}</PageLink>
        </p>
      </Band>
    </>
  );
}
