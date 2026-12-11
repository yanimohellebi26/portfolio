import React, { lazy } from "react";
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import ResumeNew from "./components/Resume/ResumeNew";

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

/**
 * The landing, projects and résumé pages ship in the main bundle: as lazy chunks they could
 * only be requested once main.js had run, a second round trip before their title or button
 * (the LCP) could render. The projects page adds ~1.5 kB gzipped (its cards and data are
 * already in main.js for the home page), the résumé page under 1 kB: its PDF viewer (pdf.js,
 * ~450 KB) stays a separate chunk, fetched once the page has painted (see ResumeNew.js).
 */
function eager(Component) {
  const Page = (props) => <Component {...props} />;
  Page.preload = () => Promise.resolve();
  return Page;
}

export const pages = {
  "/": eager(Home),
  "/about": lazyWithPreload(() => import("./components/About/About")),
  "/project": eager(Projects),
  "/resume": eager(ResumeNew),
  "/contact": lazyWithPreload(() => import("./components/Contact/Contact")),
  "/blog": lazyWithPreload(() => import("./components/Blog/Blog")),
};

/** Start downloading a page (e.g. when its link is hovered or focused). */
export function preloadRoute(path) {
  const page = pages[path];
  if (page) page.preload().catch(() => {});
}

/** Once the current page is idle, quietly fetch the other pages so later clicks are instant. */
export function preloadAllWhenIdle() {
  const run = () => Object.keys(pages).forEach(preloadRoute);
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 3000 });
  else setTimeout(run, 1500);
}
