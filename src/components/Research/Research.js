import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Ext, Onward, PageHeader, PageLink, Stack, lift } from "../ui";
import { ProjectPicture } from "../Projects/ProjectCards";
import { person, research, researchThemes } from "../../data/profile";
import { pageOf, projectHref, projects, publicRepoLinks } from "../../data/projects";
import { demoLabel, projectName } from "../../data/projectText";

const projectOf = (work) => (work.project ? projects.find((p) => p.id === work.project) : null);

/** Where a piece of work can be checked: its project page, its demo, its code, its report. */
function WorkLinks({ work }) {
  const t = useT();
  const project = projectOf(work);
  const items = [];
  if (project?.demoLink) items.push({ href: t({ fr: project.demoLink, en: project.demoLinkEn || project.demoLink }), label: t(demoLabel(project)) });
  const repos = project ? publicRepoLinks(project) : [];
  if (repos.length === 1) items.push({ href: repos[0], label: "Code" });
  else if (project?.repos) {
    project.repos
      .filter((repo) => repo.ghLink)
      .slice(0, 1)
      .forEach((repo) => items.push({ href: repo.ghLink, label: t({ fr: `Code : ${t(repo.label)}`, en: `Code: ${t(repo.label)}` }) }));
  }
  [...(project?.moreLinks || []), ...(work.links || [])].forEach((link) => items.push({ href: t({ fr: link.href, en: link.hrefEn || link.href }), label: t(link.label) }));
  if (items.length === 0 && !project) return null;
  const pageLabel = pageOf(project || {})
    ? { fr: "Comment c'est fait", en: "How it works" }
    : repos.length > 1
      ? { fr: "Code et détails du projet", en: "Code and project details" }
      : { fr: "Détails du projet", en: "Project details" };
  return (
    <ul className="links mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.975rem]">
      {project && (
        <li>
          <PageLink to={projectHref(project)} data-main className="link font-medium">
            {t(pageLabel)}
            <span className="sr-only">, {projectName(project, t.language)}</span>
          </PageLink>
        </li>
      )}
      {items.map((item) => (
        <li key={item.href}>
          <Ext href={item.href}>{item.label}</Ext>
        </li>
      ))}
    </ul>
  );
}

/**
 * One piece of work: what it is, then its capture or figure when its project has one. A work whose
 * project is on the site is one block to click under a mouse (see `lift` in ui.js).
 */
function Work({ work }) {
  const t = useT();
  const project = projectOf(work);
  const name = project ? projectName(project, t.language) : "";
  const block = lift(Boolean(project));
  return (
    <li {...block} id={`w-${work.id}`} className={`card scroll-mt-24 ${block.className || ""}`}>
      {/* Keep the same right-hand column across every entry so dates align vertically even without a picture. */}
      <div className="grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_17rem]">
        <Entry title={work.title} org={work.kind} when={work.when}>
          <p>{t(work.text)}</p>
          <Stack items={work.stack} className="mt-2" />
          <WorkLinks work={work} />
        </Entry>
        {project?.imgPath && (
          <div className="self-start md:mt-1.5">
            <ProjectPicture name={name} to={pageOf(project)} imgPath={project.imgPath} imgSize={project.imgSize} imgFit={project.imgFit} clip={project.clip} />
          </div>
        )}
      </div>
    </li>
  );
}

/** Research page: each subject with the works that belong to it, then the earlier work. */
export default function Research() {
  const t = useT();
  const grouped = researchThemes.flatMap((theme) => theme.works || []);
  const earlier = research.filter((work) => !grouped.includes(work.id));

  return (
    <>
      <PageHeader title={t({ fr: "Recherche", en: "Research" })}>{t(person.researchLine)}</PageHeader>

      {researchThemes.map((theme) => (
        <Band key={theme.id} id={theme.id} title={t(theme.short || theme.title)}>
          <p className="lead max-w-measure">{t(theme.text)}</p>
          <ul className="cards mt-10 space-y-12">
            {(theme.works || []).map((id) => {
              const work = research.find((item) => item.id === id);
              return work ? <Work key={work.id} work={work} /> : null;
            })}
          </ul>
        </Band>
      ))}

      {earlier.length > 0 && (
        <Band id="earlier" title={t({ fr: "Autres travaux", en: "Other work" })}>
          <ul className="cards space-y-12">
            {earlier.map((work) => (
              <Work key={work.id} work={work} />
            ))}
          </ul>
        </Band>
      )}

      <Onward
        label={{ fr: "Page suivante", en: "Next page" }}
        to="/about"
        title={{ fr: "Parcours", en: "Background" }}
        more={[
          { to: "/project", label: { fr: "Projets", en: "Projects" } },
          { to: "/contact", label: { fr: "Me proposer un sujet de thèse", en: "Suggest a PhD subject" } },
        ]}
      >
        {t({ fr: "Expérience chez Siemens et au laboratoire LE2I, formation et compétences.", en: "Experience at Siemens and the LE2I lab, education and skills." })}
      </Onward>
    </>
  );
}
