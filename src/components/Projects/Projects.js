import React, { useEffect, useRef } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import ProjectCard from "./ProjectCards";
import { PageHeader } from "../ui";
import { useT } from "../../i18n";
import { CATEGORIES, projects } from "../../data/projects";

const countIn = (category) => (category === "all" ? projects.length : projects.filter((p) => p.category === category).length);
const withDemo = projects.filter((p) => p.demoLink).length;

/**
 * Every project as a list of entries (data in src/data/projects.js, AI work first).
 * Filters live in the address (?cat=ml&demo=1) so a filtered list can be shared and survives a
 * reload; /project#p-<id> opens on one entry, with its details unfolded.
 */
export default function Projects() {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const listRef = useRef(null);
  const target = hash.startsWith("#p-") && projects.some((p) => p.id === hash.slice(3)) ? hash.slice(3) : null;

  // A link to one entry shows the whole list: the entry must not be filtered out.
  const asked = params.get("cat");
  const category = !target && CATEGORIES.some((c) => c.id === asked) ? asked : "all";
  const demoOnly = !target && params.get("demo") === "1";

  const show = (next) => {
    const query = new URLSearchParams();
    if (next.category !== "all") query.set("cat", next.category);
    if (next.demoOnly) query.set("demo", "1");
    setParams(query, { replace: true });
    // Filtering from the middle of the list: bring the reader back to the top of the new one.
    const list = listRef.current;
    if (list?.getBoundingClientRect && list.getBoundingClientRect().top < 0) list.scrollIntoView?.({ block: "start" });
  };

  const listed = projects.filter((p) => (category === "all" || p.category === category) && (!demoOnly || p.demoLink));

  useEffect(() => {
    if (!target) return;
    const entry = document.getElementById(`p-${target}`);
    entry?.scrollIntoView?.({ block: "start" });
    entry?.focus?.({ preventScroll: true });
  }, [target]);

  const count = listed.length;
  const countText =
    count === 0
      ? t({ fr: "Aucun projet", en: "No project" })
      : t({ fr: `${count} projet${count > 1 ? "s" : ""}`, en: `${count} project${count > 1 ? "s" : ""}` });

  return (
    <>
      <PageHeader title={t({ fr: "Projets", en: "Projects" })}>
        {t({
          fr: `${projects.length} projets personnels et universitaires, ceux d'IA en premier. Chaque fiche renvoie vers une démo, le code ou un rapport quand ils sont publics.`,
          en: `${projects.length} personal and university projects, AI work first. Each entry links to a demo, the code or a report when they are public.`,
        })}
      </PageHeader>

      <section ref={listRef} className="band scroll-mt-16" aria-labelledby="project-list-title">
        <div className="page grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
          {/* The filters: a row of switches on a phone, a column that stays in view on a wide screen. */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:flex-col lg:flex-nowrap lg:gap-0"
              role="group"
              aria-label={t({ fr: "Filtrer par domaine", en: "Filter by field" })}
            >
              {CATEGORIES.map((c) => (
                <button key={c.id} type="button" className="filter" aria-pressed={category === c.id} onClick={() => show({ category: c.id, demoOnly })}>
                  {t(c)}
                  <span className="tabular-nums">{countIn(c.id)}</span>
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-4 lg:mt-5 lg:block">
              <button type="button" className="filter" aria-pressed={demoOnly} onClick={() => show({ category, demoOnly: !demoOnly })}>
                {t({ fr: "Avec une démo", en: "With a demo" })}
                <span className="tabular-nums">{withDemo}</span>
              </button>
              <p className="note tabular-nums lg:mt-5 lg:pl-3.5" role="status">
                {countText}
              </p>
            </div>
          </div>

          <div className="min-w-0">
            {/* Screen readers get a section heading between the page title and the entry names. */}
            <h2 className="sr-only" id="project-list-title">
              {t({ fr: "Liste des projets", en: "Project list" })}
            </h2>

            {count === 0 ? (
              <div>
                <p className="lead">{t({ fr: "Aucun projet de ce domaine n'a de démo en ligne.", en: "No project in this field has a live demo." })}</p>
                <button type="button" className="btn btn-quiet mt-5" onClick={() => show({ category: "all", demoOnly: false })}>
                  {t({ fr: "Afficher tous les projets", en: "Show every project" })}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-line border-t border-line lg:border-t-0">
                {listed.map((project, index) => (
                  <li key={project.id} className="py-8 lg:first:pt-0">
                    <ProjectCard
                      {...project}
                      title={t(project.title)}
                      description={t(project.description)}
                      summary={project.summary ? t(project.summary) : undefined}
                      image={index === 0 ? "high" : index < 3 ? "eager" : "lazy"}
                      open={project.id === target}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
