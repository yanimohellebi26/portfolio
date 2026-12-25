import React from "react";
import { useT } from "../../i18n";
import { Band, Entry, Onward, PageHeader, PageLink, Rich, Stack } from "../ui";
import { education, engagements, experience, person, skills, spoken } from "../../data/profile";
import { projectHref, projects } from "../../data/projects";
import { projectName } from "../../data/projectText";

/**
 * "Hémicycle 12, Lyon Night Guide et SHIELD.", each a link to the project (its page or its entry in the list).
 * The sentence's full stop is left out after a name that brings its own ("SÉRIE.").
 */
function ProjectLinks({ ids }) {
  const t = useT();
  const found = ids.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const names = found.map((project) => projectName(project, t.language));
  return (
    <>
      {found.map((project, index) => (
        <React.Fragment key={project.id}>
          {index > 0 && (index === found.length - 1 ? t({ fr: " et ", en: " and " }) : ", ")}
          <PageLink to={projectHref(project)}>{t(names[index])}</PageLink>
        </React.Fragment>
      ))}
      {names.length > 0 && !names[names.length - 1].endsWith(".") && "."}
    </>
  );
}

const hrefOf = (id) => projectHref(projects.find((project) => project.id === id) || { id });

/** Background page: the content of the résumé, as text. */
export default function About() {
  const t = useT();
  return (
    <>
      <PageHeader title={t({ fr: "Parcours", en: "Background" })}>{t(person.bio)}</PageHeader>

      <Band id="experience" title={t({ fr: "Expérience", en: "Experience" })}>
        <ul className="space-y-12">
          {experience.map((job) => (
            <li key={job.id}>
              <Entry title={job.title} org={job.org} place={job.place} when={job.when}>
                <ul className="bullets">
                  {job.points.map((point) => (
                    <li key={point.en}>
                      <Rich>{point}</Rich>
                    </li>
                  ))}
                </ul>
                <Stack items={job.stack} className="mt-4" />
                {job.project && (
                  <p className="links mt-3 text-[0.975rem]">
                    <PageLink to={hrefOf(job.project)}>{t({ fr: "Le projet, repris en décembre 2026", en: "The project, taken up again in December 2026" })}</PageLink>
                  </p>
                )}
              </Entry>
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

      <Band id="skills" title={t({ fr: "Compétences", en: "Skills" })}>
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
          {skills.map((group) => (
            <article key={group.id}>
              <h3 className="subtitle">{t(group.title)}</h3>
              <p className="mt-3 max-w-measure">{t(group.items)}</p>
              <p className="note mt-2 max-w-measure">
                {t({ fr: "À voir dans ", en: "See it in " })}
                <ProjectLinks ids={group.proof} />
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-measure">
          <span className="text-soft">{t({ fr: "Langues : ", en: "Languages: " })}</span>
          {t(spoken)}
        </p>
      </Band>

      <Band id="engagements" title={t({ fr: "Engagements", en: "Activities" })}>
        <ul className="bullets max-w-measure">
          {engagements.map((item) => (
            <li key={item.id}>
              {t(item.text)}
              {item.project && (
                <>
                  {" "}
                  <PageLink to={hrefOf(item.project)}>{t({ fr: "Voir le projet", en: "See the project" })}</PageLink>
                </>
              )}
            </li>
          ))}
        </ul>
      </Band>

      <Onward
        label={{ fr: "Page suivante", en: "Next page" }}
        to="/resume"
        title={{ fr: "CV", en: "Résumé" }}
        more={[
          { to: "/project", label: { fr: "Projets", en: "Projects" } },
          { to: "/contact", label: { fr: "Contact", en: "Contact" } },
        ]}
      >
        {t({ fr: "Le même parcours sur une page, en PDF, en français et en anglais.", en: "The same background on one page, as a PDF, in English and French." })}
      </Onward>
    </>
  );
}
