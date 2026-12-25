"use strict";

/*
 * Runs after `react-scripts build`: gives every address its own HTML file (build/project/index.html,
 * build/en/project/<id>/index.html...), the application's page with the language, title, description,
 * canonical address and share picture of that page. LinkedIn, Slack or Teams read these without
 * running JavaScript; for a visitor the same application starts, and the picture the page opens on
 * is asked for with the first files, not after the JavaScript has run.
 *
 * The list is shared/pages.json, generated from the site's data (npm run prompt).
 */
const fs = require("fs");
const path = require("path");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* What public/index.html says in French outside the tags of a page. */
const ENGLISH = [
  [/(<html lang=")fr(")/, "en"],
  [/(<meta property="og:locale" content=")[^"]*(")/, "en_GB"],
  [/(<meta property="og:locale:alternate" content=")[^"]*(")/, "fr_FR"],
  [/(<p>)Ingénieur IA\.[^<]*(<\/p>)/, "AI engineer. LLM agents, RAG, evaluation. Available from September 2027 for a permanent position, a graduate programme or a PhD."],
  [/(<p>)Ce site a besoin de JavaScript[^<]*(<a )/, "This site needs JavaScript to show its pages. Without it: "],
];

/** The application's HTML with the head of one page. Fails when a tag to replace is missing. */
function withHead(html, page) {
  const replace = (source, pattern, value) => {
    if (source.match(new RegExp(pattern.source, "g"))?.length !== 1) throw new Error(`${page.path}: expected one ${pattern} in index.html`);
    return source.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`);
  };
  const tag = (attribute, name) => new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`);
  const alternate = (language) => new RegExp(`(<link rel="alternate" hreflang="${language}" href=")[^"]*(")`);
  const url = page.alternates[page.language];
  return [
    [/(<title>)[^<]*(<\/title>)/, page.title],
    [tag("name", "description"), page.description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [alternate("fr"), page.alternates.fr],
    [alternate("en"), page.alternates.en],
    [alternate("x-default"), page.alternates.fr],
    [tag("property", "og:type"), page.type],
    [tag("property", "og:url"), url],
    [tag("property", "og:title"), page.title],
    [tag("property", "og:description"), page.description],
    [tag("property", "og:image"), page.image],
    [tag("property", "og:image:alt"), page.imageAlt],
    [tag("name", "twitter:title"), page.title],
    [tag("name", "twitter:description"), page.description],
    [tag("name", "twitter:image"), page.image],
    ...(page.language === "en" ? ENGLISH : []),
  ].reduce((source, [pattern, value]) => replace(source, pattern, value), html);
}

/** The HTML with the early request of the picture the page opens on; `files` maps the name of a file to its address in the build. */
function withLead(html, { path: address, lead }, files) {
  if (!lead) return html;
  const at = (name) => {
    const url = files[`static/media/${name}`];
    if (!url) throw new Error(`${address}: ${name} is not in the build`);
    return url;
  };
  // Two languages: the head has already chosen one (public/index.html), only its picture is asked for.
  const tag =
    typeof lead === "string"
      ? `<link rel="preload" as="image" href="${at(lead)}" fetchpriority="high" />`
      : `<script>(function () { var link = document.createElement("link"); link.rel = "preload"; link.as = "image"; link.setAttribute("fetchpriority", "high"); link.href = document.documentElement.lang === "fr" ? "${at(lead.fr)}" : "${at(lead.en)}"; document.head.appendChild(link); })();</script>`;
  return html.replace("</head>", () => `${tag}</head>`);
}

/**
 * The sitemap with both addresses of each page, each naming the other. public/sitemap.xml lists
 * the French ones with their dates; the English pages change with them.
 */
function withLanguages(sitemap, pages) {
  const site = new URL(pages[0].alternates.fr).origin;
  const pairs = new Map([[`${site}/`, { fr: `${site}/`, en: `${site}/en` }], ...pages.map((page) => [page.alternates.fr, page.alternates])]);
  return sitemap
    .replace("<urlset ", '<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" ')
    .replace(/^ *<url><loc>([^<]+)<\/loc>(.*)<\/url>$/gm, (_, url, rest) => {
      const pair = pairs.get(url);
      if (!pair) throw new Error(`sitemap.xml: ${url} is not a page of the site`);
      const links = [["fr", pair.fr], ["en", pair.en], ["x-default", pair.fr]]
        .map(([language, href]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${href}"/>`)
        .join("");
      return [pair.fr, pair.en].map((loc) => `  <url><loc>${loc}</loc>${rest}${links}</url>`).join("\n");
    });
}

function write(build) {
  const pages = JSON.parse(fs.readFileSync(path.join(__dirname, "../shared/pages.json"), "utf8"));
  const html = fs.readFileSync(path.join(build, "index.html"), "utf8");
  const { files } = JSON.parse(fs.readFileSync(path.join(build, "asset-manifest.json"), "utf8"));
  pages.forEach((page) => {
    const folder = path.join(build, page.path);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "index.html"), withLead(withHead(html, page), page, files));
  });
  fs.writeFileSync(path.join(build, "sitemap.xml"), withLanguages(fs.readFileSync(path.join(__dirname, "../public/sitemap.xml"), "utf8"), pages));
  // The résumés also at addresses that do not change, to give to someone: the ones of the page carry a hash.
  fs.copyFileSync(path.join(__dirname, "../src/Assets/CV-fr.pdf"), path.join(build, "cv-yani-mohellebi-fr.pdf"));
  fs.copyFileSync(path.join(__dirname, "../src/Assets/CV.pdf"), path.join(build, "cv-yani-mohellebi-en.pdf"));
  return pages.length;
}

module.exports = { withHead, withLanguages, withLead };

if (require.main === module) console.log(`${write(path.join(__dirname, "../build"))} pages with their own HTML.`);
