import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SITE_URL, person } from "../data/profile";
import { META, shareImage } from "../data/pageMeta";

const SITE = SITE_URL;
const NAME = person.name;

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the tab title, description and canonical URL in sync with the current page and language. */
export default function PageMeta() {
  const location = useLocation();
  // "/project/" and "/project" are the same page.
  const pathname = location.pathname.replace(/(.)\/+$/, "$1");
  const { language } = useLanguage();

  useEffect(() => {
    const known = Boolean(META[pathname]);
    const entry = META[pathname] || META["/"];
    const [pageTitle, description] = entry[language] || entry.fr;
    const title = known ? pageTitle : language === "fr" ? `Page introuvable | ${NAME}` : `Page not found | ${NAME}`;
    const url = SITE + (known ? pathname : "/");
    document.title = title;
    // Unknown URLs render the 404 page: keep them out of search results.
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!known && !robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      robots.setAttribute("content", "noindex");
      document.head.appendChild(robots);
    } else if (known && robots) {
      robots.remove();
    }
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:image"]', "content", shareImage(pathname).image);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [pathname, language]);

  return null;
}
