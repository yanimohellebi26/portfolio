import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import ProjectCard, { mainLinks } from "./ProjectCards";
import ProjectRow, { RowsHead } from "./ProjectRow";
import { Onward, PageHeader } from "../ui";
import { useT } from "../../i18n";
import { CATEGORIES, pageOf, projects } from "../../data/projects";
import { research } from "../../data/profile";

const countIn = (category) => (category === "all" ? projects.length : projects.filter((p) => p.category === category).length);
const withDemo = projects.filter((p) => p.demoLink).length;
/* The parts list: the projects without a page, the earlier ones last. A project's number is its place here, whatever the filter. */
const parts = [...projects.filter((p) => !pageOf(p) && !p.earlier), ...projects.filter((p) => !pageOf(p) && p.earlier)];
const numberOf = (project) => parts.indexOf(project) + 1;

/**
 * Every project (data in src/data/projects.js): the ones that have their own page as large entries,
 * then the others as a parts list, one line each that unfolds, AI work first in both groups.
 * Filters live in the address (?cat=ml&demo=1) so a filtered list can be shared and survives a
 * reload; /project#p-<id> opens on one entry, marked and with its details unfolded.
 */
export default function Projects() {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const { hash, key } = useLocation();
  const listRef = useRef(null);
  const filtersRef = useRef(null);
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
  const foldEarlier = category === "all" && !demoOnly && !target;
  const visibleOthers = foldEarlier ? parts.filter((p) => listed.includes(p) && !p.earlier) : parts.filter((p) => listed.includes(p));
  const earlierItems = foldEarlier ? parts.filter((p) => listed.includes(p) && p.earlier) : [];
  const groups = [
    { id: "pages", title: { fr: "Avec une page détaillée", en: "With a detailed page" }, items: listed.filter((p) => pageOf(p)) },
    { id: "others", title: { fr: "Les autres projets", en: "The other projects" }, items: visibleOthers },
  ].filter((group) => group.items.length > 0);

  // The entry named in the address, each time a link asks for it (the same link twice included).
  useLayoutEffect(() => {
    if (!target) return;
    const entry = document.getElementById(`p-${target}`);
    entry?.scrollIntoView?.({ block: "start" });
    entry?.focus?.({ preventScroll: true });
  }, [target, key]);

  // On a phone the filters are one scrolling row: keep the chosen one in view, without moving the page.
  useEffect(() => {
    const row = filtersRef.current;
    const chosen = row?.querySelector('[aria-pressed="true"]');
    if (!chosen || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo?.({ left: chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2 });
  }, [category]);

  const count = listed.length;
  const chosen = CATEGORIES.find((c) => c.id === category);
  const countText =
    count === 0
      ? t({ fr: "Aucun projet", en: "No project" })
      : [
          t({ fr: `${count} projet${count > 1 ? "s" : ""}`, en: `${count} project${count > 1 ? "s" : ""}` }),
          category !== "all" && t(chosen),
          demoOnly && t({ fr: "avec une démo", en: "with a demo" }),
        ]
          .filter(Boolean)
          .join(", ");

  let position = 0;
  return (
    <>
      <PageHeader title={t({ fr: "Projets", en: "Projects" })}>
        {t({
          fr: `${projects.length} projets personnels et universitaires, ceux d'IA en premier. Chaque fiche renvoie vers une démo, le code ou un rapport quand ils sont publics.`,
          en: `${projects.length} personal and university projects, AI work first. Each entry links to a demo, the code or a report when they are public.`,
        })}
      </PageHeader>

      <section ref={listRef} className="border-t border-line lg:py-16" aria-labelledby="project-list-title">
        <div className="page gap-x-12 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
          {/*
            The filters: one row of switches that stays under the header on a phone, a column
            that stays in view on a wide screen.
          */}
          <div className="sticky top-16 z-20 -mx-5 border-b border-line bg-paper px-5 py-2.5 sm:-mx-8 sm:px-8 lg:top-24 lg:z-auto lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:p-0">
            <div
              ref={filtersRef}
              className="filters -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-0"
              role="group"
              aria-label={t({ fr: "Filtrer les projets", en: "Filter the projects" })}
            >
              {CATEGORIES.map((c) => (
                <button key={c.id} type="button" className="filter" aria-pressed={category === c.id} onClick={() => show({ category: c.id, demoOnly })}>
                  {t(c)}
                  <span className="tabular-nums">{countIn(c.id)}</span>
                </button>
              ))}
              <button type="button" className="filter lg:mt-5" aria-pressed={demoOnly} onClick={() => show({ category, demoOnly: !demoOnly })}>
                {t({ fr: "Avec une démo", en: "With a demo" })}
                <span className="tabular-nums">{withDemo}</span>
              </button>
              {/* Room for the last switch to scroll clear of the faded edge. */}
              <span className="w-6 shrink-0 sm:hidden" aria-hidden="true" />
            </div>
            <p className="note mt-5 hidden pl-3.5 tabular-nums lg:block" aria-hidden="true">
              {countText}
            </p>
          </div>

          <div className="cards min-w-0 pb-12 pt-5 sm:pb-16 lg:p-0">
            {/* Screen readers get a section heading between the page title and the groups. */}
            <h2 className="sr-only" id="project-list-title">
              {t({ fr: "Liste des projets", en: "Project list" })}
            </h2>
            <p className="sr-only" role="status">
              {countText}
            </p>

            {count === 0 ? (
              <div className="mt-6 lg:mt-0">
                <p className="lead">{t({ fr: "Aucun projet de ce domaine n'a de démo en ligne.", en: "No project in this field has a live demo." })}</p>
                <button type="button" className="btn btn-quiet mt-5" onClick={() => show({ category: "all", demoOnly: false })}>
                  {t({ fr: "Afficher tous les projets", en: "Show every project" })}
                </button>
              </div>
            ) : (
              groups.map((group, groupIndex) => (
                <section key={group.id} aria-labelledby={`group-${group.id}`} className={groupIndex > 0 ? "mt-2 border-t border-edge pt-6 sm:mt-4 sm:pt-8" : "lg:mt-0"}>
                  {/* With one group on screen there is nothing to tell apart: its name is kept for screen readers. */}
                  <h3 id={`group-${group.id}`} className={groups.length > 1 ? "text-soft" : "sr-only"}>
                    {t(group.title)}
                  </h3>
                  {group.id === "others" && <div className="mt-1 lg:mt-5"><RowsHead /></div>}
                  <ul className={`divide-y divide-line ${group.id === "others" ? "" : "[--row-bottom:1.1rem] [--row-top:1.25rem] sm:[--row-bottom:1.75rem] sm:[--row-top:1.75rem]"}`}>
                    {group.items.map((project) => {
                      const index = position;
                      position += 1;
                      const current = project.id === target;
                      if (group.id === "others") {
                        return (
                          <li key={project.id} className={current ? "entry-current" : undefined}>
                            {/* Asked for by a link: shown again, unfolded, each time. */}
                            <ProjectRow key={current ? key : "row"} project={project} number={numberOf(project)} open={current} />
                          </li>
                        );
                      }
                      return (
                        <li key={project.id} className={current ? "entry-current" : undefined}>
                          <ProjectCard
                            {...project}
                            {...mainLinks(project)}
                            to={pageOf(project)}
                            title={t(project.title)}
                            description={t(project.description)}
                            summary={project.summary ? t(project.summary) : undefined}
                            image={index === 0 ? "high" : index < 3 ? "eager" : "lazy"}
                            open={current}
                            headingLevel={4}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))
            )}

            {earlierItems.length > 0 && (
              <details className="group mt-6 border-t border-edge pt-6">
                <summary className="inline-flex min-h-[2.75rem] cursor-pointer list-none items-center gap-2 rounded-sm text-[1rem] text-soft hover:text-ink [&::-webkit-details-marker]:hidden">
                  <span className="inline-block w-3 text-center transition-transform duration-150 group-open:rotate-90" aria-hidden="true">
                    ›
                  </span>
                  {t({
                    fr: `Travaux universitaires antérieurs et maquettes (${earlierItems.length})`,
                    en: `Earlier university work and mock-ups (${earlierItems.length})`,
                  })}
                </summary>
                <ul className="mt-2 divide-y divide-line">
                  {earlierItems.map((project) => (
                    <li key={project.id}>
                      <ProjectRow project={project} number={numberOf(project)} />
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      </section>

      <Onward
        label={{ fr: "Page suivante", en: "Next page" }}
        to="/research"
        title={{ fr: "Recherche", en: "Research" }}
        more={[
          { to: "/about", label: { fr: "Parcours", en: "Background" } },
          { to: "/resume", label: { fr: "CV", en: "Résumé" } },
        ]}
      >
        {t({
          fr: `Deux sujets et ${research.length} travaux : explicabilité sur graphes et systèmes multi-agents LLM.`,
          en: `Two subjects and ${research.length} works: explainability on graphs and multi-agent LLM systems.`,
        })}
      </Onward>
    </>
  );
}
