import React, { lazy } from "react";

/**
 * Code-split pages that can be preloaded.
 * React.lazy alone suspends (and shows the spinner) on first render even when the
 * chunk is already downloaded. Once preloaded, these render the real component directly.
 */
function lazyWithPreload(factory) {
  let Loaded = null;
  let promise = null;
  const load = () => {
    if (!promise) {
      promise = factory().then((module) => {
        Loaded = module.default;
        return module;
      });
    }
    return promise;
  };
  const Lazy = lazy(load);
  const Page = (props) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />);
  Page.preload = load;
  return Page;
}

export const pages = {
  "/": lazyWithPreload(() => import("./components/Home/Home")),
  "/about": lazyWithPreload(() => import("./components/About/About")),
  "/project": lazyWithPreload(() => import("./components/Projects/Projects")),
  "/resume": lazyWithPreload(() => import("./components/Resume/ResumeNew")),
  "/contact": lazyWithPreload(() => import("./components/Contact/Contact")),
  "/blog": lazyWithPreload(() => import("./components/Blog/Blog")),
};

/** Start downloading a page (e.g. when its link is hovered or focused). */
export function preloadRoute(path) {
  const page = pages[path];
  if (page) page.preload().catch(() => {});
}

// The résumé page embeds pdf.js (~450 KB): it is only fetched on intent
// (hover / focus / touch of its link), never in the background.
const HEAVY = ["/resume"];

/** Once the current page is idle, quietly fetch the light pages so later clicks are instant. */
export function preloadAllWhenIdle() {
  const run = () =>
    Object.keys(pages)
      .filter((path) => !HEAVY.includes(path))
      .forEach(preloadRoute);
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 3000 });
  else setTimeout(run, 1500);
}
