import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { useT } from "../../i18n";
import { Band, Figure, Onward, PageLink, Rich } from "../ui";
import NotFound from "../NotFound";
import { ProjectLinks } from "./ProjectCards";
import { projectHref, projects, studied } from "../../data/projects";
import { projectName, projectText } from "../../data/projectText";
import { studyOf } from "../../data/studies";

/* The sections of a write-up, in reading order; a write-up can rename one (`<key>Title`) or leave it out. */
const SECTIONS = [
  ["question", { fr: "La question", en: "The question" }],
  ["built", { fr: "Ce que j'ai construit", en: "What I built" }],
  ["results", { fr: "Ce que j'ai mesuré", en: "What I measured" }],
  ["limits", { fr: "Limites", en: "Limits" }],
];

/** Scores to compare, in percent: a block per test set, a line per model (see `table` in data/studies.js). */
function ScoreTable({ table }) {
  const t = useT();
  const percent = (value) => t({ fr: `${value.toFixed(1).replace(".", ",")} %`, en: `${value.toFixed(1)}%` });
  return (
    <table className="scores mt-8">
      <caption className="note">{t(table.caption)}</caption>
      <thead>
        <tr>
          {table.columns.map((column) => (
            <th key={column.en} scope="col">
              {t(column)}
            </th>
          ))}
        </tr>
      </thead>
      {table.groups.map((group) => {
        const best = table.columns.slice(1).map((_, index) => Math.max(...group.rows.map((row) => row.values[index])));
        return (
          <tbody key={group.title.en}>
            <tr>
              <th scope="rowgroup" colSpan={table.columns.length} className="scores-group">
                {t(group.title)}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {row.values.map((value, index) => (
                  <td key={table.columns[index + 1].en} className={value === best[index] ? "font-medium" : "text-soft"}>
                    {percent(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        );
      })}
    </table>
  );
}

/**
 * The page of one project (/project/<id>), for the projects that have a write-up in
 * data/studies.js: what it is, a large capture, then the question, what was built, what was
 * measured and what does not hold yet. The other projects stay entries of the list.
 */
export default function ProjectPage() {
  const t = useT();
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const study = project && studyOf(project.id);

  if (!project) return <NotFound />;
  // No write-up for this one: its entry in the list says everything the site knows about it.
  if (!study) return <Navigate to={projectHref(project)} replace />;

  const text = projectText(project, t.language);
  const figureAfter = study.figure?.after || "results";
  const pages = studied();
  const next = pages[(pages.findIndex((p) => p.id === project.id) + 1) % pages.length];
  const links = (
    <ProjectLinks
      id={project.id}
      name={text.name}
      ghLink={project.ghLink}
      privateRepo={project.privateRepo}
      repos={project.repos}
      demoLink={project.demoLink}
      demoLinkEn={project.demoLinkEn}
      demoLabel={project.demoLabel}
      demoLang={project.demoLang}
      moreLinks={project.moreLinks}
    />
  );

  return (
    <article>
      {/* Like the home page: what it is on the left, the picture beside it on a wide screen. */}
      <div className="ground">
        <header className="page grid items-start gap-x-12 gap-y-9 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,35rem)]">
          <div>
            <p className="links text-[0.975rem]">
              <PageLink to="/project">{t({ fr: "Tous les projets", en: "All projects" })}</PageLink>
            </p>
            <h1 className="mt-4 font-display text-[2.5rem] leading-[1.05] tracking-[-0.015em] sm:text-[3.25rem] lg:text-[3.75rem]">{t(text.name)}</h1>
            {text.tagline && <p className="lead mt-4 max-w-measure">{t(text.tagline)}</p>}
            <p className="mt-2 max-w-measure text-soft">{t(study.context)}</p>
            <div className="mt-6">{links}</div>
          </div>
          {study.cover && <Figure picture={study.cover} clip={project.clip} name={t(text.name)} priority className="lg:mt-11" />}
        </header>
      </div>

      {SECTIONS.filter(([key]) => study[key]?.length).map(([key, title]) => (
        <Band key={key} id={key} title={t(study[`${key}Title`] || title)}>
          <div className="max-w-measure space-y-4">
            {study[key].map((paragraph) => (
              <p key={paragraph.en}>
                <Rich>{paragraph}</Rich>
              </p>
            ))}
          </div>
          {study.table && key === "results" && <ScoreTable table={study.table} />}
          {study.figure && figureAfter === key && <Figure picture={study.figure} className="mt-8" />}
        </Band>
      ))}

      <Band id="stack" title="Technologies">
        <p className="max-w-measure">{text.stack.join(", ")}</p>
        <div className="mt-5">{links}</div>
      </Band>

      {next && next.id !== project.id && (
        <Onward
          label={{ fr: "Projet suivant", en: "Next project" }}
          to={projectHref(next)}
          title={projectName(next, t.language)}
          more={[
            { to: "/project", label: { fr: `Les ${projects.length} projets`, en: `All ${projects.length} projects` } },
            { to: `/contact?projet=${project.id}`, label: { fr: "Me poser une question sur ce projet", en: "Ask me about this project" } },
          ]}
        >
          {t(projectText(next, t.language).tagline)}
        </Onward>
      )}
    </article>
  );
}
