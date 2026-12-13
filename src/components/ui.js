import React from "react";
import { Link } from "react-router-dom";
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
    <header className="page pb-10 pt-12 sm:pb-14 sm:pt-20">
      <h1 className="display">{title}</h1>
      {children && <p className="lead mt-5 max-w-measure text-soft">{children}</p>}
    </header>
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
          {aside && <p className="text-[0.975rem] lg:mt-3">{aside}</p>}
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

/** Comma-separated technologies, read as one sentence rather than a row of badges. */
export function Stack({ items, className = "" }) {
  const t = useT();
  if (!items?.length) return null;
  return (
    <p className={`note ${className}`}>
      <span className="sr-only">{t({ fr: "Technologies : ", en: "Technologies: " })}</span>
      {items.join(", ")}
    </p>
  );
}
