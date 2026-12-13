import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import Research from "./components/Research/Research";
import About from "./components/About/About";
import Resume from "./components/Resume/ResumeNew";
import Contact from "./components/Contact/Contact";

/*
 * Every page ships in the main bundle. The four smaller ones weigh about 6 kB together once
 * compressed: as separate chunks they saved nothing, and a visitor landing on one of them saw
 * the footer jump when the page arrived.
 */
export const pages = {
  "/": Home,
  "/project": Projects,
  "/research": Research,
  "/about": About,
  "/resume": Resume,
  "/contact": Contact,
};

/* Addresses of the previous site, and the plural a visitor may type: same pages, canonical URL above. */
export const aliases = {
  "/blog": "/research",
  "/projects": "/project",
  "/cv": "/resume",
  "/parcours": "/about",
};
