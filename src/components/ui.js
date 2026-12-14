import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { useT } from "../i18n";

/** Text with **strong** passages, as typed in the data files. */
export function Rich({ children }) {
  const t = useT();
  const text = t(children);
  if (typeof text !== "string") return text ?? null;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      // eslint-disable-next-line react/no-array-index-key
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

/** Link to another site: opens in a new tab. */
export function Ext({ href, className = "link", children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

/** Link to a page of the site, styled as a text link unless told otherwise. */
export function PageLink({ to, className = "link", children, ...rest }) {
  return (
    <Link to={to} className={className} {...rest}>
      {children}
    </Link>
  );
}

/** Top of an inner page: its title and one sentence saying what the page holds. */
export function PageHeader({ title, children }) {
  return (
    <div className="ground">
      <header className="page pb-9 pt-10 sm:pb-12 sm:pt-14">
        <h1 className="display">{title}</h1>
        {children && <p className="lead mt-5 max-w-measure text-soft">{children}</p>}
      </header>
    </div>
  );
}

/**
 * A ruled section of a page. On wide screens its heading sits in a side column, like the section
 * names of a résumé, and stays in view while the section scrolls; `aside` is a link placed under it.
 */
export function Band({ id, title, aside, children, className = "" }) {
  return (
    <section className={`band ${className}`} aria-labelledby={id ? `${id}-title` : undefined} id={id}>
      <div className="page grid gap-x-12 gap-y-7 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 lg:sticky lg:top-24 lg:block lg:self-start">
          <h2 className="title" id={id ? `${id}-title` : undefined}>
            {title}
          </h2>
          {aside && <p className="links text-[0.975rem] lg:mt-3">{aside}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Résumé-like entry: what, where, when, then the detail. */
export function Entry({ title, org, place, when, children, level = 3 }) {
  const t = useT();
  const Heading = `h${level}`;
  const where = [t(org), t(place)].filter(Boolean).join(", ");
  return (
    <article>
      {/* Wide screens: what on the left, when on the right, where under them. Phones: what, where, when. */}
      <div className="entry-head">
        <Heading className="subtitle">{t(title)}</Heading>
        {when && <p className="entry-when order-last sm:order-none">{t(when)}</p>}
        {where && <p className="text-soft sm:col-span-2">{where}</p>}
      </div>
      {children && <div className="mt-4 max-w-measure">{children}</div>}
    </article>
  );
}

/**
 * Comma-separated technologies, read as one sentence rather than a row of badges.
 * `more` is the number of technologies left out of `items`, when a list shows only the first ones.
 */
export function Stack({ items, more = 0, className = "" }) {
  const t = useT();
  if (!items?.length) return null;
  return (
    <p className={`note ${className}`}>
      <span className="sr-only">{t({ fr: "Technologies : ", en: "Technologies: " })}</span>
      {items.join(", ")}
      {more > 0 && t({ fr: `, et ${more} autres`, en: `, and ${more} more` })}
    </p>
  );
}

const PICTURE = {
  // A capture fills its frame; a chart drawn on white keeps a white sheet around it in both themes.
  capture: "bg-wash",
  figure: "bg-white p-2 sm:p-3",
};

/**
 * A capture or a chart that opens larger when clicked: in a list it is a thumbnail, and on a phone
 * a wide chart is unreadable at the width of the screen. The larger view is a native <dialog>
 * (Escape and the backdrop close it, focus comes back to the picture).
 *
 * `fit` "figure" is for a chart on white; `frame` adds classes to the picture's frame (its ratio
 * in a list); `loading` and `fetchpriority` are passed to the image.
 */
export function Zoomable({ src, width, height, alt, fit, frame = "", imgClassName = "h-auto w-full", children, ...imageProps }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return undefined;
    // jsdom has no showModal: the open attribute is enough for the tests.
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [open]);

  const close = () => {
    const dialog = dialogRef.current;
    if (typeof dialog?.close === "function") dialog.close();
    else setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${t({ fr: "Agrandir l'image", en: "Enlarge the picture" })}${t({ fr: " : ", en: ": " })}${alt}`}
        className={`zoomable block w-full cursor-zoom-in overflow-hidden rounded-md border border-line ${PICTURE[fit === "figure" ? "figure" : "capture"]} ${frame}`}
      >
        <img src={src} alt={alt} width={width} height={height} decoding="async" className={`block ${imgClassName}`} {...imageProps} />
      </button>
      {open && (
        // A click on the backdrop lands on the dialog itself: it closes, a click on the picture does not.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <dialog ref={dialogRef} className="zoom" aria-label={alt} onClick={(event) => event.target === dialogRef.current && close()}>
          <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-2.5">
            <p className="note min-w-0 py-1.5">{children || alt}</p>
            <button type="button" onClick={close} className="-mr-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md hover:bg-wash" aria-label={t({ fr: "Fermer l'image", en: "Close the picture" })}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          <div className={`overflow-auto ${fit === "figure" ? "bg-white" : "bg-wash"}`}>
            <img src={src} alt={alt} width={width} height={height} className="zoom-img block h-auto" style={{ "--natural": `${width}px` }} />
          </div>
        </dialog>
      )}
    </>
  );
}

/** A picture with its caption, as used on a project page. */
export function Figure({ picture, priority = false, className = "" }) {
  const t = useT();
  const { src, width, height, fit } = picture;
  const caption = t(picture.caption);
  return (
    <figure className={`m-0 ${className}`}>
      <Zoomable src={src} width={width} height={height} alt={t(picture.alt)} fit={fit} loading={priority ? "eager" : "lazy"} fetchpriority={priority ? "high" : undefined}>
        {caption}
      </Zoomable>
      {caption && <figcaption className="note mt-2.5 max-w-measure">{caption}</figcaption>}
    </figure>
  );
}

/**
 * Last band of a page: where to go next. One page is named in large type, with a sentence saying
 * what it holds; `more` lists other ways on ([{ to | href, label }]).
 */
export function Onward({ label, to, title, children, more = [] }) {
  const t = useT();
  return (
    <nav className="band no-print" aria-label={t({ fr: "Suite de la visite", en: "Where to go next" })}>
      <div className="page">
        <p className="text-soft">{t(label)}</p>
        <p className="mt-1.5">
          <PageLink to={to} className="link font-display text-[1.9rem] leading-[1.12] sm:text-[2.5rem]">
            {t(title)}
          </PageLink>
        </p>
        {children && <p className="mt-3 max-w-measure text-soft">{children}</p>}
        {more.length > 0 && (
          <ul className="links mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {more.map((item) => (
              <li key={item.to || item.href}>
                {item.to ? <PageLink to={item.to}>{t(item.label)}</PageLink> : <a className="link" href={item.href}>{t(item.label)}</a>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
