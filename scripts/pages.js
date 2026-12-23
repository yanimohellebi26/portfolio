"use strict";

/*
 * Runs after `react-scripts build`: gives every page its own HTML file (build/project/index.html,
 * build/project/<id>/index.html...), the application's page with the title, description, canonical
 * address and share picture of that page. LinkedIn, Slack or Teams read these without running
 * JavaScript; for a visitor nothing changes, the same application starts.
 *
 * The list is shared/pages.json, generated from the site's data (npm run prompt).
 */
const fs = require("fs");
const path = require("path");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The application's HTML with the head of one page. Fails when a tag to replace is missing. */
function withHead(html, page) {
  const replace = (source, pattern, value) => {
    if (source.match(new RegExp(pattern.source, "g"))?.length !== 1) throw new Error(`${page.path}: expected one ${pattern} in index.html`);
    return source.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`);
  };
  const tag = (attribute, name) => new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`);
  return [
    [/(<title>)[^<]*(<\/title>)/, page.title],
    [tag("name", "description"), page.description],
    [/(<link rel="canonical" href=")[^"]*(")/, page.url],
    [tag("property", "og:type"), page.type],
    [tag("property", "og:url"), page.url],
    [tag("property", "og:title"), page.title],
    [tag("property", "og:description"), page.description],
    [tag("property", "og:image"), page.image],
    [tag("property", "og:image:alt"), page.imageAlt],
    [tag("name", "twitter:title"), page.title],
    [tag("name", "twitter:description"), page.description],
    [tag("name", "twitter:image"), page.image],
  ].reduce((source, [pattern, value]) => replace(source, pattern, value), html);
}

function write(build) {
  const pages = JSON.parse(fs.readFileSync(path.join(__dirname, "../shared/pages.json"), "utf8"));
  const html = fs.readFileSync(path.join(build, "index.html"), "utf8");
  pages.forEach((page) => {
    const folder = path.join(build, page.path);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "index.html"), withHead(html, page));
  });
  return pages.length;
}

module.exports = { withHead };

if (require.main === module) console.log(`${write(path.join(__dirname, "../build"))} pages with their own HTML.`);
