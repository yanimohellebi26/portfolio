import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Ext, PageHeader, PageLink, Stack } from "../ui";
import { person, research, researchThemes } from "../../data/profile";
import { projects, publicRepoLinks } from "../../data/projects";
import { projectName } from "../../data/projectText";

/** Where a piece of work can be checked: its demo, its code, its report, then its project entry. */
function WorkLinks({ work }) {
  const t = useT();
  const project = work.project ? projects.find((p) => p.id === work.project) : null;
  const items = [];
  if (project?.demoLink) items.push({ href: project.demoLink, label: t(project.demoLabel || { fr: "Démo en ligne", en: "Live demo" }) });
  const repos = project ? publicRepoLinks(project) : [];
  if (repos.length === 1) items.push({ href: repos[0], label: "Code" });
  [...(project?.moreLinks || []), ...(work.links || [])].forEach((link) => items.push({ href: link.href, label: t(link.label) }));
  if (items.length === 0 && !project) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.975rem]">
      {items.map((item) => (
        <li key={item.href}>
          <Ext href={item.href}>{item.label}</Ext>
        </li>
      ))}
      {project && (
        <li>
          <PageLink to={`/project#p-${project.id}`}>
            {repos.length > 1 ? t({ fr: "Code et détails du projet", en: "Code and project details" }) : t({ fr: "Détails du projet", en: "Project details" })}
            <span className="sr-only">, {projectName(project, t.language)}</span>
          </PageLink>
        </li>
      )}
    </ul>
  );
}

export default function Research() {
  const t = useT();
  return (
    <>
      <PageHeader title={t({ fr: "Recherche", en: "Research" })}>{t(person.researchLine)}</PageHeader>

      <Band id="themes" title={t({ fr: "Sujets", en: "Subjects" })}>
        <ul className="space-y-8">
          {researchThemes.map((theme) => (
            <li key={theme.id}>
              <h3 className="subtitle">{t(theme.title)}</h3>
              <p className="mt-2 max-w-measure">{t(theme.text)}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="works" title={t({ fr: "Travaux", en: "Works" })}>
        <ul className="space-y-12">
          {research.map((work) => (
            <li key={work.id}>
              <Entry title={work.title} org={work.kind} when={work.when}>
                <p>{t(work.text)}</p>
                <Stack items={work.stack} className="mt-2" />
                <WorkLinks work={work} />
              </Entry>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
