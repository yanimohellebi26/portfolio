import React from "react";
import { useT } from "../../i18n";
import { Ext, PageLink, VideoButton, useClip } from "../ui";
import { projectHref, projects } from "../../data/projects";
import { demoLabel, projectName } from "../../data/projectText";
import { videoOf } from "../../data/videos";

/* The apps a visitor can use at once, without an account: what to do there, in one or two sentences. */
const APPS = [
  {
    id: "lyon",
    text: {
      fr: "Dites ce que vous cherchez : le guide propose des adresses de Lyon et les montre sur la carte. Un lien suffit pour organiser une sortie entre amis.",
      en: "Say what you are looking for: the guide suggests places in Lyon and shows them on the map. One link is enough to plan an outing with friends.",
    },
  },
  {
    id: "cine-agent",
    text: {
      fr: "Donnez un film et choisissez ce qui change : cinq agents écrivent une autre fin devant vous.",
      en: "Name a film and choose what changes: five agents write another ending while you watch.",
    },
  },
  {
    id: "serie",
    text: {
      fr: "Un carnet de musculation déjà rempli, à essayer. Il reconnaît une machine de salle sur une photo.",
      en: "A workout log filled in for you to try. It recognises a gym machine from a photo.",
    },
  },
]
  .map((app) => ({ ...app, project: projects.find((project) => project.id === app.id) }))
  .filter((app) => app.project);

function App({ project, text }) {
  const t = useT();
  const name = t(projectName(project, t.language));
  const href = t({ fr: project.demoLink, en: project.demoLinkEn || project.demoLink });
  const [width, height] = project.imgSize;
  const video = videoOf(project.id);
  const moving = useClip(project.clip, name, { compact: true });
  return (
    <li data-clip-area="" className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 md:block">
      <div className="relative self-start" {...moving.bind}>
        {/* The button under the text opens the same page: this link is for the pointer only. */}
        <Ext href={href} tabIndex={-1} aria-hidden="true" className="shot relative block overflow-hidden rounded-md border border-line bg-wash">
          <img src={project.imgPath} alt="" width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
          {moving.video}
        </Ext>
        <div className="hidden md:block">{moving.control}</div>
      </div>
      <div className="min-w-0 md:mt-4">
        <h3 className="subtitle">{name}</h3>
        <p className="mt-1.5 text-[0.975rem] leading-[1.55]">{t(text)}</p>
        <p className="links mt-3 flex flex-wrap items-center gap-x-5">
          <Ext href={href} className="btn btn-primary btn-large">
            {t(demoLabel(project))}
            <span className="sr-only">, {name}</span>
          </Ext>
          <PageLink to={projectHref(project)}>
            {t({ fr: "Comment c'est fait", en: "How it works" })}
            <span className="sr-only">, {name}</span>
          </PageLink>
          {video && <VideoButton video={video} name={name} />}
        </p>
      </div>
    </li>
  );
}

export default function TryNow() {
  return (
    <ul className="grid gap-x-8 gap-y-9 md:grid-cols-3">
      {APPS.map((app) => (
        <App key={app.id} {...app} />
      ))}
    </ul>
  );
}
