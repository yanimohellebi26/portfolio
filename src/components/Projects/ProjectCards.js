import React from "react";
import { FiLock } from "react-icons/fi";
import { useT } from "../../i18n";
import { cardText, demoLabel as demoLabelOf } from "../../data/projectText";
import { videoOf } from "../../data/videos";
import { Ext, PageLink, Rich, Stack, VideoButton, Zoomable, lift, useClip } from "../ui";

const COPY = {
  page: { fr: "Comment c'est fait", en: "How it works" },
  code: { fr: "Code", en: "Code" },
  privateRepo: { fr: "Dépôt privé", en: "Private repository" },
  privateRepos: { fr: "Dépôts privés", en: "Private repositories" },
  concept: { fr: "Concept", en: "Concept" },
  conceptHint: { fr: "Le code n'est pas encore écrit", en: "The code is not written yet" },
  wip: { fr: "En cours", en: "In progress" },
  wipHint: { fr: "Construit et testé, pas encore de démo en ligne", en: "Built and tested, no live demo yet" },
  details: { fr: "Détails", en: "Details" },
  allStack: { fr: "Toutes les technologies : ", en: "All technologies: " },
  screenshot: { fr: "aperçu", en: "preview" },
};

/* A list names the first technologies of a long stack; the others are in the details or on the project's page. */
const STACK_SHOWN = 6;

/* Entries whose details the visitor unfolded: they stay open when the list is shown again (Back). */
const unfolded = new Set();

/** What to do with a project: try it first (a button), then read how it is made, watch it, check its code and its report. */
export function ProjectLinks({ id, name, to, ghLink, privateRepo, repos, demoLink, demoLinkEn, demoLabel, demoLang, moreLinks, quiet = false, className = "" }) {
  const t = useT();
  const video = videoOf(id);
  const publicRepos = (repos || []).filter((repo) => repo.ghLink);
  const privateRepos = (repos || []).filter((repo) => repo.privateRepo);
  const privateNote =
    privateRepos.length > 0
      ? `${t(privateRepos.length > 1 ? COPY.privateRepos : COPY.privateRepo)}${t({ fr: " : ", en: ": " })}${privateRepos.map((repo) => t(repo.label)).join(", ")}`
      : !ghLink && privateRepo
        ? t(COPY.privateRepo)
        : null;

  return (
    <ul className={`links flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.975rem] ${className}`}>
      {demoLink && (
        <li className="demo-item">
          <Ext href={t({ fr: demoLink, en: demoLinkEn || demoLink })} className={`btn ${quiet ? "btn-quiet btn-small" : "btn-primary btn-large"}`}>
            {t(demoLabelOf({ id, demoLabel, demoLang }))}
            <span className="sr-only">, {name}</span>
          </Ext>
        </li>
      )}
      {to && (
        <li>
          <PageLink to={to} className="link font-medium">
            {t(COPY.page)}
            <span className="sr-only">, {name}</span>
          </PageLink>
        </li>
      )}
      {video && (
        <li>
          <VideoButton video={video} name={name} short={quiet} />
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
          <Ext href={t({ fr: link.href, en: link.hrefEn || link.href })}>{t(link.label)}</Ext>
        </li>
      ))}
      {privateNote && (
        <li className="inline-flex items-center gap-1.5 text-soft">
          <FiLock aria-hidden="true" className="shrink-0 text-[0.85em]" />
          <span>{privateNote}</span>
        </li>
      )}
    </ul>
  );
}

/**
 * The picture of a project. A capture keeps its own proportions and is never cropped; a chart
 * (`imgFit` "figure") sits whole on a white sheet of fixed proportions.
 * With `to`, the picture leads to the project's page; without, it opens larger.
 * `clip` is a recording of the demo, played over the picture when asked (see useClip in ui.js).
 * `image` "high" marks the page's first picture (fetched first), "eager" the next ones above the fold.
 */
export function ProjectPicture({ name, to, imgPath, imgSize, imgFit, clip, compact = true, image = "lazy" }) {
  const t = useT();
  const [width, height] = imgSize || [800, 500];
  const picture = imgPath ? { src: imgPath, width, height, fit: imgFit } : null;
  // A thumbnail gets the small button: the play mark and the length of the clip.
  const moving = useClip(to && picture ? clip : null, name, { compact });
  if (!picture) return null;
  const sheet = picture.fit === "figure";
  const frame = sheet ? "aspect-[16/10]" : "";
  const fill = sheet ? "h-full w-full object-contain" : "h-auto w-full";
  const alt = `${name}, ${t(COPY.screenshot)}`;
  const imageProps =
    image === "high" ? { loading: "eager", fetchpriority: "high" } : image === "eager" ? { loading: "eager" } : { loading: "lazy" };

  if (!to) {
    return (
      <Zoomable src={picture.src} width={picture.width} height={picture.height} alt={alt} fit={picture.fit} frame={frame} imgClassName={fill} clip={clip} name={name} compact {...imageProps}>
        {name}
      </Zoomable>
    );
  }
  return (
    <div className="relative" {...moving.bind}>
      {/* The name of the project already leads to its page: this second link is for the pointer only. */}
      <PageLink to={to} tabIndex={-1} className={`shot relative block overflow-hidden rounded-md border border-line ${sheet ? "figure-sheet p-2" : "bg-wash"} ${frame}`}>
        <img
          src={picture.src}
          alt={alt}
          width={picture.width}
          height={picture.height}
          style={sheet ? undefined : { aspectRatio: `${picture.width} / ${picture.height}` }}
          decoding="async"
          className={`block ${fill}`}
          {...imageProps}
        />
        {moving.video}
      </PageLink>
      {moving.control}
    </div>
  );
}

/** In a list, the entry of a project that has a page links its main repository only: the page gives the others and the reports. */
export const mainLinks = (project) => (project.repos ? { repos: project.repos.slice(0, 1), moreLinks: undefined } : { moreLinks: undefined });

/**
 * One project, as a résumé-like entry: name, one line, technologies, where to check it, and
 * beside the text a capture or a figure when the project has one.
 *
 * `title` and `description` are plain strings in the current language (see data/projectText.js for
 * how they are split). Links: `ghLink` or `privateRepo` for one repository, `repos` for a card
 * that groups several ([{ label, ghLink }] or [{ label, privateRepo: true }], label a string or
 * { en, fr }); private ones are named, never linked.
 *
 * `to` is the project's own page, when it has one: its name and its picture lead there and the
 * entry shows no details of its own. Without a page, the rest of the description unfolds in place
 * and the picture opens larger. Under a mouse the whole entry is the target of the one or the
 * other (see `lift` in ui.js); an entry with neither stays flat.
 *
 * `videoId` names the project when the entry has no anchor of its own (`id` undefined).
 * `large` gives the picture a little more than half of the entry (the home page).
 *
 * `className` is for the list the entry sits in (its air above and below, see `.row`).
 *
 * Every entry with a picture has it at the same size, beside the text on a wide screen, except the
 * one given a `cover` (a larger file of the same picture, see data/studies.js): that one opens its
 * list, its picture across the whole column and the text under it. `clip` and `image` are passed to the picture (see ProjectPicture).
 */
export default function ProjectCard({
  id,
  to,
  title,
  description,
  summary,
  imgPath,
  imgSize,
  imgFit,
  clip,
  ghLink,
  privateRepo,
  repos,
  demoLink,
  demoLinkEn,
  demoLabel,
  demoLang,
  moreLinks,
  status,
  image = "lazy",
  cover,
  large = false,
  videoId = id,
  open,
  headingLevel = 3,
  className = "",
}) {
  const t = useT();
  const text = cardText({ title, description, summary });
  const name = t(text.name);
  const Heading = `h${headingLevel}`;

  const cut = text.stack.length > STACK_SHOWN + 2;
  const stack = cut ? text.stack.slice(0, STACK_SHOWN) : text.stack;
  const hasDetails = !to && (text.details.length > 0 || cut);

  const picture = Boolean(imgPath);
  const block = lift(Boolean(to) || hasDetails);

  return (
    <article
      {...block}
      data-clip-area=""
      id={id ? `p-${id}` : undefined}
      tabIndex={id ? -1 : undefined}
      className={`card row grid gap-x-10 focus:outline-none ${block.className || ""} ${className} gap-y-4 ${
        !picture || cover ? "" : large ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center" : "md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_17rem]"
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Heading className="subtitle">
            {to ? (
              <PageLink to={to} data-main className="title-link marker">
                {name}
              </PageLink>
            ) : (
              <span className="marker">{name}</span>
            )}
          </Heading>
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

        <p className={`max-w-measure ${to && !cover ? "mt-2 text-[0.975rem] leading-[1.5] sm:mt-3 sm:text-[1em] sm:leading-[inherit]" : "mt-3"}`}>
          <Rich>{text.summary}</Rich>
        </p>
        <Stack items={stack} more={text.stack.length - stack.length} className={`mt-2 max-w-measure ${to ? "hidden sm:block" : ""}`} />

        <ProjectLinks
          className="mt-4"
          id={videoId}
          name={name}
          to={to}
          ghLink={ghLink}
          privateRepo={privateRepo}
          repos={repos}
          demoLink={demoLink}
          demoLinkEn={demoLinkEn}
          demoLabel={demoLabel}
          demoLang={demoLang}
          moreLinks={moreLinks}
        />

        {hasDetails && (
          <details
            className="group mt-2 max-w-measure"
            open={open || (id && unfolded.has(id)) || undefined}
            onToggle={(event) => id && (event.currentTarget.open ? unfolded.add(id) : unfolded.delete(id))}
          >
            <summary className="inline-flex min-h-[2.75rem] cursor-pointer list-none items-center gap-1.5 rounded-sm text-[0.975rem] text-soft hover:text-ink sm:min-h-[2.25rem] [&::-webkit-details-marker]:hidden">
              <span className="inline-block w-3 text-center transition-transform duration-150 group-open:rotate-90" aria-hidden="true">
                ›
              </span>
              {t(COPY.details)}
              <span className="sr-only">, {name}</span>
            </summary>
            <div className="space-y-2 border-l border-line pb-1 pl-4 text-[0.975rem] leading-[1.6]">
              {text.details.map((paragraph) => (
                <p key={paragraph}>
                  <Rich>{paragraph}</Rich>
                </p>
              ))}
              {cut && (
                <p className="text-soft">
                  {t(COPY.allStack)}
                  {text.stack.join(", ")}
                </p>
              )}
            </div>
          </details>
        )}
      </div>

      {/* After the text in the page's order; shown beside it on wide screens, above it otherwise. */}
      {picture && (
        <div className={cover ? "order-first" : "order-first self-start md:order-none md:mt-1.5"}>
          <ProjectPicture name={text.name} to={to} imgPath={cover?.src || imgPath} imgSize={cover ? [cover.width, cover.height] : imgSize} imgFit={cover ? cover.fit : imgFit} clip={clip} compact={!cover} image={image} />
        </div>
      )}
    </article>
  );
}
