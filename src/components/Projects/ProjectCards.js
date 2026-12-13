import React from "react";
import { FiLock } from "react-icons/fi";
import { useT } from "../../i18n";
import { cardText } from "../../data/projectText";
import { Ext, Rich, Stack } from "../ui";

const COPY = {
  demo: { fr: "Démo en ligne", en: "Live demo" },
  code: { fr: "Code", en: "Code" },
  privateRepo: { fr: "Dépôt privé", en: "Private repository" },
  privateRepos: { fr: "Dépôts privés", en: "Private repositories" },
  concept: { fr: "Concept", en: "Concept" },
  conceptHint: { fr: "Le code n'est pas encore écrit", en: "The code is not written yet" },
  wip: { fr: "En cours", en: "In progress" },
  wipHint: { fr: "Construit et testé, pas encore de démo en ligne", en: "Built and tested, no live demo yet" },
  details: { fr: "Détails", en: "Details" },
  screenshot: { fr: "aperçu", en: "preview" },
};

/**
 * One project, as a résumé-like entry: name, one line, technologies, where to check it, and
 * beside the text a capture or a figure when the project has one.
 *
 * `title` and `description` are plain strings in the current language (see data/projectText.js for
 * how they are split). Links: `ghLink` or `privateRepo` for one repository, `repos` for a card
 * that groups several ([{ label, ghLink }] or [{ label, privateRepo: true }], label a string or
 * { en, fr }); private ones are named, never linked.
 *
 * size "feature" is the larger version used on the home page; `image` "high" marks the page's
 * first picture (fetched first), "eager" the next ones above the fold.
 */
export default function ProjectCard({
  id,
  title,
  description,
  summary,
  imgPath,
  imgFit,
  ghLink,
  privateRepo,
  repos,
  demoLink,
  demoLabel,
  moreLinks,
  status,
  featured,
  size = "row",
  image = "lazy",
  open,
  headingLevel = 3,
}) {
  const t = useT();
  const text = cardText({ title, description, summary });
  const feature = size === "feature";
  const Heading = `h${headingLevel}`;

  const publicRepos = (repos || []).filter((repo) => repo.ghLink);
  const privateRepos = (repos || []).filter((repo) => repo.privateRepo);
  const privateNote =
    privateRepos.length > 0
      ? `${t(privateRepos.length > 1 ? COPY.privateRepos : COPY.privateRepo)}${t({ fr: " : ", en: ": " })}${privateRepos.map((repo) => t(repo.label)).join(", ")}`
      : !ghLink && privateRepo
        ? t(COPY.privateRepo)
        : null;

  const imageProps =
    image === "high" ? { loading: "eager", fetchpriority: "high" } : image === "eager" ? { loading: "eager" } : { loading: "lazy" };

  return (
    <article
      id={id ? `p-${id}` : undefined}
      tabIndex={id ? -1 : undefined}
      className={`grid gap-x-10 gap-y-4 focus:outline-none ${imgPath ? "md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_17rem]" : ""}`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Heading className={feature ? "subtitle" : "font-display text-[1.45rem] leading-[1.2]"}>{t(text.name)}</Heading>
          {status === "wip" && (
            <span className="rounded border border-edge px-1.5 py-px text-[0.8125rem] text-soft" title={t(COPY.wipHint)}>
              {t(COPY.wip)}
            </span>
          )}
          {status === "concept" && (
            <span className="rounded border border-edge px-1.5 py-px text-[0.8125rem] text-soft" title={t(COPY.conceptHint)}>
              {t(COPY.concept)}
            </span>
          )}
        </div>
        {text.tagline && <p className="text-soft">{t(text.tagline)}</p>}

        <p className="mt-3 max-w-measure">
          <Rich>{text.summary}</Rich>
        </p>
        <Stack items={text.stack} className="mt-2 max-w-measure" />

        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.975rem]">
          {demoLink && (
            <li>
              <Ext href={demoLink} className="link font-medium">
                {t(demoLabel || COPY.demo)}
              </Ext>
            </li>
          )}
          {ghLink && (
            <li>
              <Ext href={ghLink}>{t(COPY.code)}</Ext>
            </li>
          )}
          {publicRepos.map((repo) => (
            <li key={repo.ghLink}>
              <Ext href={repo.ghLink}>{t({ fr: `Code : ${t(repo.label)}`, en: `Code: ${t(repo.label)}` })}</Ext>
            </li>
          ))}
          {(moreLinks || []).map((link) => (
            <li key={link.href}>
              <Ext href={link.href}>{t(link.label)}</Ext>
            </li>
          ))}
          {privateNote && (
            <li className="inline-flex items-center gap-1.5 text-soft">
              <FiLock aria-hidden="true" className="shrink-0 text-[0.85em]" />
              <span>{privateNote}</span>
            </li>
          )}
        </ul>

        {text.details.length > 0 && (
          <details className="group mt-3 max-w-measure" open={open || undefined}>
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm text-[0.975rem] text-soft hover:text-ink [&::-webkit-details-marker]:hidden">
              <span className="inline-block w-3 text-center transition-transform duration-150 group-open:rotate-90" aria-hidden="true">
                ›
              </span>
              {t(COPY.details)}
              <span className="sr-only">, {t(text.name)}</span>
            </summary>
            <div className="mt-2 space-y-2 border-l border-line pl-4 text-[0.975rem] leading-[1.6]">
              {text.details.map((paragraph) => (
                <p key={paragraph}>
                  <Rich>{paragraph}</Rich>
                </p>
              ))}
            </div>
          </details>
        )}
      </div>

      {/* After the text in the page's order, beside it on wide screens, above it on a phone. */}
      {imgPath && (
        <img
          src={imgPath}
          alt={`${text.name}, ${t(COPY.screenshot)}`}
          width="800"
          height="500"
          decoding="async"
          {...imageProps}
          className={`order-first aspect-[16/10] w-full self-start rounded-md border border-line md:order-none md:mt-1.5 ${feature || featured ? "" : "hidden md:block"} ${imgFit === "figure" ? "bg-white object-contain p-2" : "bg-wash object-cover object-top"}`}
        />
      )}
    </article>
  );
}
