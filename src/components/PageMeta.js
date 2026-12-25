import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { person } from "../data/profile";
import { META, alternates, shareImage } from "../data/pageMeta";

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
    const page = known ? pathname : "/";
    const [pageTitle, description] = META[page][language];
    const title = known ? pageTitle : language === "fr" ? `Page introuvable | ${NAME}` : `Page not found | ${NAME}`;
    const urls = alternates(page);
    const { image, imageAlt } = shareImage(page, language);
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
    setMeta('link[rel="canonical"]', "href", urls[language]);
    setMeta('link[hreflang="fr"]', "href", urls.fr);
    setMeta('link[hreflang="en"]', "href", urls.en);
    setMeta('link[hreflang="x-default"]', "href", urls.fr);
    setMeta('meta[property="og:url"]', "content", urls[language]);
    setMeta('meta[property="og:locale"]', "content", language === "fr" ? "fr_FR" : "en_GB");
    setMeta('meta[property="og:locale:alternate"]', "content", language === "fr" ? "en_GB" : "fr_FR");
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:image"]', "content", image);
    setMeta('meta[property="og:image:alt"]', "content", imageAlt);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", image);
  }, [pathname, language]);

  return null;
}
