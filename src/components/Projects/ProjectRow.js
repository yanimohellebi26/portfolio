import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useT } from "../../i18n";
import { projectText } from "../../data/projectText";
import { Rich, Zoomable, lift } from "../ui";
import { ProjectLinks } from "./ProjectCards";

const COPY = {
  mark: { fr: "N°", en: "No." },
  name: { fr: "Désignation", en: "Description" },
  result: { fr: "Résultat", en: "Result" },
  links: { fr: "Liens", en: "Links" },
  stack: { fr: "Technologies : ", en: "Technologies: " },
  preview: { fr: "aperçu", en: "preview" },
};

/* Rows the visitor unfolded: they stay open when the list is shown again (Back). */
const unfolded = new Set();

/** The column names of the parts list, on a wide screen. Each cell says what it is without them. */
export function RowsHead() {
  const t = useT();
  return (
    <div className="part part-head note" aria-hidden="true">
      <span>{t(COPY.mark)}</span>
      <span>{t(COPY.name)}</span>
      <span>{t(COPY.result)}</span>
      <span>{t(COPY.links)}</span>
    </div>
  );
}

/**
 * A project without a page of its own, as a line of a drawing's parts list: item number, what it
 * is, what came out of it, where to check it, and a small picture. Its name is the button that
 * unfolds the full description under the line; under a mouse the whole line does the same (see
 * `lift` in ui.js). The picture opens larger, where a recorded demo plays with its controls.
 *
 * `number` is the project's place in the complete list, so a filter does not renumber the lines.
 * `open` unfolds the line at once (a link asked for it).
 */
export default function ProjectRow({ project, number, open = false, headingLevel = 4 }) {
  const t = useT();
  const { id, imgPath, imgSize, imgFit, clip } = project;
  const [shown, setShown] = useState(open || unfolded.has(id));
  const text = projectText(project, t.language);
  const name = t(text.name);
  const Heading = `h${headingLevel}`;
  const details = `details-${id}`;
  const block = lift(true, "row");

  const toggle = () => {
    if (shown) unfolded.delete(id);
    else unfolded.add(id);
    setShown(!shown);
  };

  return (
    <article {...block} id={`p-${id}`} tabIndex={-1} className={`part ${block.className} focus:outline-none`}>
      <p className="part-mark" aria-hidden="true">
        {number}
      </p>
      <div className="part-name">
        <Heading className="font-display text-[1.3rem] leading-[1.2]">
          <button type="button" data-fold className="part-toggle" aria-expanded={shown} aria-controls={details} onClick={toggle}>
            <span className="marker">{name}</span>
            <FiChevronDown aria-hidden="true" className="part-chevron" />
          </button>
        </Heading>
        <p className="part-tagline mt-0.5">{t(text.tagline)}</p>
      </div>
      <p className="part-result">
        <Rich>{text.summary}</Rich>
      </p>
      <ProjectLinks quiet className="part-links lg:flex-col lg:!items-start" name={name} {...project} />
      {imgPath && (
        <div className="part-picture">
          <Zoomable
            thumb
            src={imgPath}
            small={`/thumbs/${id}.webp`}
            width={imgSize[0]}
            height={imgSize[1]}
            alt={`${name}, ${t(COPY.preview)}`}
            fit={imgFit}
            frame="aspect-[16/10]"
            imgClassName={`h-full w-full ${imgFit === "figure" ? "object-contain" : "object-cover object-top"}`}
            clip={clip}
            name={name}
            loading="lazy"
          >
            {name}
          </Zoomable>
        </div>
      )}
      <div id={details} hidden={!shown} className="part-details">
        {text.details.map((paragraph) => (
          <p key={paragraph}>
            <Rich>{paragraph}</Rich>
          </p>
        ))}
        <p className="text-soft">
          {t(COPY.stack)}
          {text.stack.join(", ")}
        </p>
      </div>
    </article>
  );
}
