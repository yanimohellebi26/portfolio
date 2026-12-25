import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiPlay, FiSquare, FiX } from "react-icons/fi";
import { useT } from "../i18n";

/** Text with **strong** and `code` passages, as typed in the data files. */
export function Rich({ children }) {
  const t = useT();
  const text = t(children);
  if (typeof text !== "string") return text ?? null;
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        // eslint-disable-next-line react/no-array-index-key
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        // eslint-disable-next-line react/no-array-index-key
        <code key={i} className="rounded bg-wash px-1 py-0.5 font-mono text-[0.875em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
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

/* A mouse that can rest on a block: only then is a whole block a target of its own. */
const restingPointer = () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* What a click on a block leaves alone: the block's own controls, a picture opened larger, and the
   text a <details> has unfolded (it is there to be read, not to fold the block back). */
const CONTROLS = "a, button, details, input, textarea, select, label, dialog, [role='button']";

function openBlock(event) {
  if (event.defaultPrevented || event.button !== 0 || !restingPointer()) return;
  if (event.target.closest(CONTROLS)) return;
  // The second click of a double click selects a word, and a drag selects some of the text:
  // neither is a click on the block.
  if (event.detail > 1 || String(window.getSelection?.() ?? "") !== "") return;
  const block = event.currentTarget;
  const main = block.querySelector("a[data-main]");
  if (main) {
    // With a modifier key the page opens beside this one, as the link itself would.
    if (event.metaKey || event.ctrlKey || event.shiftKey) window.open(main.href, "_blank", "noopener");
    else main.click();
    return;
  }
  // A line of a parts list folds from its button; the text it has unfolded is there to be read.
  const fold = block.querySelector("button[data-fold]");
  if (fold) {
    if (!event.target.closest(`#${fold.getAttribute("aria-controls")}`)) fold.click();
    return;
  }
  const details = block.querySelector("details");
  if (details) details.open = !details.open;
}

/**
 * Makes a whole block the target of what it opens, for a mouse: spread on the block, it adds the
 * `lift` class (the block comes forward under the pointer, see index.css) and a click anywhere on
 * it follows the block's main link (the one marked `data-main`) or, without one, folds and unfolds
 * its <details>. The link and the <summary> stay the only controls a keyboard or a screen reader
 * meets, so the block itself takes no role and no tab stop. Pass false for a block that opens
 * nothing: it stays flat. `kind` is "row" for a line of a table, which gets no sheet.
 */
export function lift(opens = true, kind = "sheet") {
  return opens ? { className: kind === "row" ? "lift-row" : "lift", onClick: openBlock } : {};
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
/** `wide` puts the title above the content, which then takes the whole column: for large pictures. */
export function Band({ id, title, aside, wide = false, children, className = "" }) {
  return (
    <section className={`band ${className}`} aria-labelledby={id ? `${id}-title` : undefined} id={id}>
      <div className={`page grid gap-x-12 gap-y-7 ${wide ? "" : "lg:grid-cols-[15rem_minmax(0,1fr)]"}`}>
        <div className={`flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 ${wide ? "" : "lg:sticky lg:top-24 lg:block lg:self-start"}`}>
          <h2 className="title" id={id ? `${id}-title` : undefined}>
            {title}
          </h2>
          {aside && <p className={`links text-[0.975rem] ${wide ? "" : "lg:mt-3"}`}>{aside}</p>}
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
        <Heading className="subtitle">
          <span className="marker">{t(title)}</span>
        </Heading>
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
  // A capture fills its frame; a chart drawn on white keeps a paper sheet around it, softened in dark mode.
  capture: "bg-wash",
  figure: "figure-sheet p-2 sm:p-3",
};

const CLIP = {
  // What the button shows in each of its states...
  play: { fr: "Lire la démo", en: "Play the demo" },
  loading: { fr: "Chargement", en: "Loading" },
  stop: { fr: "Arrêter", en: "Stop" },
  // ...and what it does, said in full to a screen reader. Each name holds the words shown, so a
  // visitor who speaks to the browser can ask for what is on the button.
  names: {
    play: { fr: "Lire la démo", en: "Play the demo" },
    loading: { fr: "Arrêter le chargement de la démo", en: "Stop loading the demo" },
    stop: { fr: "Arrêter la démo", en: "Stop the demo" },
  },
  // Before what the clip shows: there is nothing to hear in it.
  silent: { fr: "Vidéo muette de {n} secondes.", en: "Silent video, {n} seconds long." },
  // The recording in the larger view of the picture, where it has the browser's own controls.
  large: { fr: "Démo", en: "Demo" },
  // Said of a picture whose larger view plays the recording.
  thumb: { fr: "La vue agrandie lit la démo.", en: "The larger view plays the demo." },
  drawn: { fr: "Animation muette de {n} secondes.", en: "Silent animation, {n} seconds long." },
};

/*
 * Demos drawn in the page instead of recorded, by name (`clip.live` in data/projects.js). Each one
 * is a component fetched the first time it plays, as a recording would be.
 */
const LIVE = {
  house: lazy(() => import("./Projects/HouseCloud")),
};
export const LIVE_DEMOS = Object.keys(LIVE);

/* A drawn demo whose code cannot be fetched (offline, or the site has changed since the page was
   opened) leaves the picture as it was, and the page with it. */
class Fallible extends React.Component {
  constructor(props) {
    super(props);
    this.state = { broken: false };
  }

  static getDerivedStateFromError() {
    return { broken: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.broken ? null : this.props.children;
  }
}

/* Only one clip plays at a time: starting one stops the other. */
let stopPlaying = null;
/* Each button points to its own description. */
let clipCount = 0;

/* A visitor who asked for less motion or less data: nothing starts moving on its own. */
function stillWanted() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(window.navigator.connection?.saveData);
}

/* A mouse that can rest on a picture, and a visitor who asked for neither less motion nor less data. */
function hoverPlays() {
  if (stillWanted()) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * A short silent recording of a project's demo, played over its picture. A mouse resting on the
 * picture previews it, and leaving stops it. The button plays it until it is pressed again: it is
 * the way in for a finger, a keyboard or reduced motion, and a click during a preview keeps the
 * clip playing. The file is fetched at that moment only, and playing stops when the picture
 * leaves the screen.
 *
 * `clip` is { mp4, webm, seconds, shows }, of the same proportions as the picture; `shows` says
 * in a sentence what the recording shows, for a visitor who cannot see it. A demo drawn in the
 * page is { live, seconds, shows } instead, `live` naming it in LIVE: it plays the same way, in
 * rounds of `seconds`. Returns what the picture needs: `bind` for the element that holds the frame
 * and the button, `video` to place in the frame after the image, `control` to place beside the
 * frame, and `stop`.
 */
/* A finger has no hover: there, the clip of a large picture plays while the picture is in the middle of the screen. */
function touchPlays() {
  return !stillWanted() && window.matchMedia("(hover: none)").matches && typeof IntersectionObserver === "function";
}

export function useClip(clip, name, { compact = false } = {}) {
  const t = useT();
  const [mode, setMode] = useState(null); // null, "hover", "view" or "button"
  const [shown, setShown] = useState(false);
  const [failed, setFailed] = useState(false);
  const modeRef = useRef(null);
  const timer = useRef(null);
  const holder = useRef(null);
  const dismissed = useRef(false); // stopped by hand: it does not start again on its own
  const videoRef = useRef(null);
  const describedBy = useRef(null);
  if (!describedBy.current) {
    clipCount += 1;
    describedBy.current = `clip-${clipCount}`;
  }

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    modeRef.current = null;
    setMode(null);
    setShown(false);
  }, []);

  const start = useCallback(
    (how) => {
      // A click on the button while the pointer was settling: the button decides.
      window.clearTimeout(timer.current);
      if (stopPlaying && stopPlaying !== stop) stopPlaying();
      stopPlaying = stop;
      modeRef.current = how;
      setMode(how);
    },
    [stop],
  );

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      if (stopPlaying === stop) stopPlaying = null;
    },
    [stop],
  );

  useEffect(() => {
    if (!mode) return undefined;
    const video = videoRef.current;
    if (video) {
      // React sets `muted` as a property after the element exists: browsers want it before play().
      video.muted = true;
      const playing = video.play();
      // A refusal (or a clip dropped before its first image) only counts for the element still shown.
      if (playing?.catch) playing.catch(() => videoRef.current === video && stop());
    }
    if (typeof IntersectionObserver !== "function" || !holder.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => !entry.isIntersecting && stop());
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, [mode, stop]);

  // Inside an entry marked `data-clip-area`, the whole entry starts the clip, not its picture alone.
  useEffect(() => {
    const picture = holder.current;
    const area = clip && picture?.closest("[data-clip-area]");
    if (!area) return undefined;
    if (touchPlays()) {
      const middle = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !modeRef.current && !dismissed.current && picture.offsetWidth > 240) start("view");
          else if (!entry.isIntersecting && modeRef.current === "view") stop();
        },
        { rootMargin: "-42% 0px -42% 0px" },
      );
      middle.observe(picture);
      return () => middle.disconnect();
    }
    const enter = () => {
      if (modeRef.current || !hoverPlays()) return;
      window.clearTimeout(timer.current);
      // A pointer that only crosses the entry starts nothing.
      timer.current = window.setTimeout(() => !modeRef.current && start("hover"), 150);
    };
    const leave = () => {
      window.clearTimeout(timer.current);
      if (modeRef.current === "hover") stop();
    };
    area.addEventListener("mouseenter", enter);
    area.addEventListener("mouseleave", leave);
    return () => {
      area.removeEventListener("mouseenter", enter);
      area.removeEventListener("mouseleave", leave);
    };
  }, [clip, start, stop]);

  // Where the recording is, for the larger view to go on from there.
  const time = () => (modeRef.current && videoRef.current ? videoRef.current.currentTime : 0);

  if (!clip || failed) return { bind: {}, video: null, control: null, stop, time };

  const bind = {
    ref: holder,
    onMouseEnter: () => {
      if (modeRef.current || !hoverPlays() || holder.current?.closest("[data-clip-area]")) return;
      window.clearTimeout(timer.current);
      // A pointer that only crosses the picture starts nothing.
      timer.current = window.setTimeout(() => !modeRef.current && start("hover"), 150);
    },
    onMouseLeave: () => {
      if (holder.current?.closest("[data-clip-area]")) return;
      window.clearTimeout(timer.current);
      if (modeRef.current === "hover") stop();
    },
  };

  const Live = clip.live ? LIVE[clip.live] : null;
  const video = !mode ? null : Live ? (
    <Fallible
      onError={() => {
        setFailed(true);
        stop();
      }}
    >
      <Suspense fallback={null}>
        <Live className="clip bg-plate" data-shown={shown || undefined} seconds={clip.seconds} onShown={() => setShown(true)} />
      </Suspense>
    </Fallible>
  ) : (
    <video ref={videoRef} className="clip" data-shown={shown || undefined} muted loop playsInline preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1} onPlaying={() => setShown(true)}>
      <source src={clip.mp4} type="video/mp4" />
      <source
        src={clip.webm}
        type="video/webm"
        onError={() => {
          setFailed(true);
          stop();
        }}
      />
    </video>
  );

  // The button changes only for a clip it started: during a preview, a click still means "play".
  const pinned = mode === "button" || mode === "view";
  const state = !pinned ? "play" : shown ? "stop" : "loading";
  const colon = t({ fr: " : ", en: ": " });
  const length = `${clip.seconds} s`;
  const control = (
    <>
      <button
        type="button"
        className="clip-control no-print"
        aria-label={`${t(CLIP.names[state])}${state === "play" ? `, ${length}` : ""}${colon}${name}`}
        aria-describedby={describedBy.current}
        aria-busy={state === "loading" || undefined}
        onClick={() => {
          const playing = modeRef.current === "button" || modeRef.current === "view";
          dismissed.current = playing;
          if (playing) stop();
          else start("button");
        }}
      >
        {pinned ? <FiSquare aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
        {state !== "play" && t(CLIP[state])}
        {state === "play" && !compact && t(CLIP.play)}
        {state === "play" && <span className={compact ? "" : "text-onplateSoft"}>{compact ? length : `(${length})`}</span>}
      </button>
      <span id={describedBy.current} hidden>
        {t(Live ? CLIP.drawn : CLIP.silent).replace("{n}", clip.seconds)} {t(clip.shows)}
      </span>
    </>
  );

  return { bind, video, control, stop, time };
}

/**
 * The recording in the larger view of its picture, in its own size: a video with the browser's
 * controls (pause, time, full screen) that goes on from `startAt`, in seconds, and loops. It starts
 * at once unless the visitor asked for less motion or less data; the picture stays its poster. A
 * demo drawn in the page plays over the picture instead, and not at all under reduced motion.
 */
function LargeClip({ clip, name, src, width, height, startAt = 0 }) {
  const t = useT();
  const [still] = useState(stillWanted);
  const [shown, setShown] = useState(false);
  const videoRef = useRef(null);
  const describedBy = useRef(null);
  if (!describedBy.current) {
    clipCount += 1;
    describedBy.current = `clip-${clipCount}`;
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (startAt) video.currentTime = startAt;
    if (!still) video.play()?.catch?.(() => {});
  }, [startAt, still]);

  const description = (
    <span id={describedBy.current} hidden>
      {t(clip.live ? CLIP.drawn : CLIP.silent).replace("{n}", clip.seconds)} {t(clip.shows)}
    </span>
  );
  const label = `${t(CLIP.large)}${t({ fr: " : ", en: ": " })}${name}`;

  if (clip.live) {
    const Live = LIVE[clip.live];
    return (
      <div className="zoom-img relative" style={{ "--natural": `${width}px` }} role="img" aria-label={label} aria-describedby={describedBy.current}>
        <img src={src} alt="" width={width} height={height} className="block h-auto w-full" />
        {!still && (
          <Fallible onError={() => setShown(false)}>
            <Suspense fallback={null}>
              <Live className="clip bg-plate" data-shown={shown || undefined} seconds={clip.seconds} onShown={() => setShown(true)} />
            </Suspense>
          </Fallible>
        )}
        {description}
      </div>
    );
  }
  return (
    <>
      <video
        ref={videoRef}
        className="zoom-img block h-auto"
        style={{ "--natural": `${clip.size[0]}px` }}
        width={clip.size[0]}
        height={clip.size[1]}
        poster={src}
        muted
        loop
        playsInline
        controls
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        preload="auto"
        aria-label={label}
        aria-describedby={describedBy.current}
      >
        <source src={clip.mp4} type="video/mp4" />
        <source src={clip.webm} type="video/webm" />
      </video>
      {description}
    </>
  );
}

/**
 * A capture or a chart that opens larger when clicked: in a list it is a thumbnail, and on a phone
 * a wide chart is unreadable at the width of the screen. The larger view is a native <dialog>
 * (Escape and the backdrop close it, focus comes back to the picture).
 *
 * `fit` "figure" is for a chart on white; `frame` adds classes to the picture's frame (its ratio
 * in a list); `clip` is a recording played over the picture (see useClip), `name` what it shows and
 * `compact` its small button, for a thumbnail; `loading` and `fetchpriority` are passed to the image.
 * With a clip, the larger view plays the recording in its own size (see LargeClip). `thumb` is for
 * a picture too small to hold a button: a play mark says that the larger view moves, and a mouse
 * resting on it still previews the clip. `small` is a light file of the same picture for it: `src`
 * is then fetched only with the larger view.
 */
export function Zoomable({ src, small, width, height, alt, fit, frame = "", imgClassName = "h-auto w-full", clip, name, compact, thumb = false, children, ...imageProps }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [startAt, setStartAt] = useState(0);
  const dialogRef = useRef(null);
  const moving = useClip(clip, name || alt, { compact });
  const describedBy = useRef(null);
  if (!describedBy.current) {
    clipCount += 1;
    describedBy.current = `clip-${clipCount}`;
  }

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
      <div className="relative" {...moving.bind}>
        <button
          type="button"
          onClick={() => {
            // One recording at a time: the larger view takes over from where the small one was.
            setStartAt(moving.time());
            moving.stop();
            setOpen(true);
          }}
          aria-haspopup="dialog"
          aria-label={`${t({ fr: "Agrandir l'image", en: "Enlarge the picture" })}${t({ fr: " : ", en: ": " })}${alt}`}
          aria-describedby={thumb && moving.control ? describedBy.current : undefined}
          className={`zoomable relative block w-full cursor-zoom-in overflow-hidden border border-line ${
            thumb ? `rounded ${fit === "figure" ? "figure-sheet p-0.5" : "bg-wash"}` : `rounded-md ${PICTURE[fit === "figure" ? "figure" : "capture"]}`
          } ${frame}`}
        >
          <img
            src={small || src}
            alt={alt}
            width={width}
            height={height}
            style={thumb ? undefined : { aspectRatio: `${width} / ${height}` }}
            decoding="async"
            className={`block ${imgClassName}`}
            {...imageProps}
          />
          {moving.video}
          {thumb && moving.control && (
            <span className="thumb-mark" aria-hidden="true">
              <FiPlay />
            </span>
          )}
        </button>
        {thumb && moving.control ? (
          <span id={describedBy.current} hidden>
            {t(CLIP.thumb)} {t(clip.shows)}
          </span>
        ) : (
          moving.control
        )}
      </div>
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
          <div className={`overflow-auto ${fit === "figure" ? "figure-sheet" : "bg-wash"}`}>
            {clip ? (
              <LargeClip clip={clip} name={name || alt} src={src} width={width} height={height} startAt={startAt} />
            ) : (
              <img src={src} alt={alt} width={width} height={height} className="zoom-img block h-auto" style={{ "--natural": `${width}px` }} />
            )}
          </div>
        </dialog>
      )}
    </>
  );
}

/** A picture with its caption, as used on a project page; `clip` and `name` as for Zoomable. */
/**
 * The spoken video of a project, opened over the page. The player comes from YouTube, without its
 * cookies, with a link to the video there; a video that is not on YouTube yet plays from its own
 * file. Nothing is loaded before the button is pressed.
 */
export function VideoButton({ video, name, short = false }) {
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
    if (typeof dialogRef.current?.close === "function") dialogRef.current.close();
    else setOpen(false);
  };
  const title = t({ fr: `Vidéo : ${name}`, en: `Video: ${name}` });

  return (
    <>
      <button type="button" className="link video-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <FiPlay aria-hidden="true" />
        {t(short ? video.short : video.label)}
        <span className="sr-only">, {name}</span>
      </button>
      {open && (
        // A click on the backdrop lands on the dialog itself: it closes.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <dialog ref={dialogRef} className="zoom zoom-video" aria-label={title} onClick={(event) => event.target === dialogRef.current && close()}>
          <div className="flex items-center justify-between gap-4 border-b border-line py-1 pl-4 pr-2">
            <p className="links note min-w-0">
              {video.href ? <Ext href={video.href}>{t({ fr: "Ouvrir sur YouTube", en: "Open on YouTube" })}</Ext> : name}
            </p>
            <button type="button" onClick={close} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md hover:bg-wash" aria-label={t({ fr: "Fermer la vidéo", en: "Close the video" })}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          {video.youtube ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&playsinline=1`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            // eslint-disable-next-line jsx-a11y/media-has-caption -- the words are written in the picture
            <video src={video.file} aria-label={title} controls autoPlay playsInline />
          )}
        </dialog>
      )}
    </>
  );
}

export function Figure({ picture, clip, name, priority = false, className = "" }) {
  const t = useT();
  const { src, width, height, fit } = picture;
  const caption = t(picture.caption);
  return (
    <figure className={`m-0 ${className}`}>
      <Zoomable src={src} width={width} height={height} alt={t(picture.alt)} fit={fit} clip={clip} name={name} loading={priority ? "eager" : "lazy"} fetchpriority={priority ? "high" : undefined}>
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
  const block = lift();
  return (
    <nav className="band no-print" aria-label={t({ fr: "Suite de la visite", en: "Where to go next" })}>
      <div className="page">
        {/* The next page is one block to click; the other ways on stay beside it. */}
        <div {...block} className={`${block.className} max-w-measure [--lift-y:1rem]`}>
          <p className="text-soft">{t(label)}</p>
          <p className="mt-1.5">
            <PageLink to={to} data-main className="link marker font-display text-[1.9rem] leading-[1.12] sm:text-[2.5rem]">
              {t(title)}
            </PageLink>
          </p>
          {children && <p className="mt-3 text-soft">{children}</p>}
        </div>
        {more.length > 0 && (
          <ul className="links mt-7 flex flex-wrap gap-x-6 gap-y-2">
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
