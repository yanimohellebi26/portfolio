import fs from "fs";
import path from "path";
import { SITE_URL } from "./profile";
import { studies } from "./studies";
import { META, staticPages } from "./pageMeta";
import { withHead } from "../../scripts/pages";

const at = (file) => path.resolve(__dirname, "../..", file);
const PAGES = at("shared/pages.json");
const template = fs.readFileSync(at("public/index.html"), "utf8");
const pages = staticPages();

test("shared/pages.json is the list built from the site's data (npm run prompt rewrites it)", () => {
  const expected = `${JSON.stringify(pages, null, 2)}\n`;
  if (process.env.UPDATE_PROMPT) fs.writeFileSync(PAGES, expected);
  expect(fs.readFileSync(PAGES, "utf8")).toBe(expected);
});

test("every page but the home page has its own HTML, and so does every write-up", () => {
  const listed = pages.map((page) => page.path);
  expect(listed).toEqual(Object.keys(META).filter((address) => address !== "/"));
  Object.keys(studies).forEach((id) => expect(listed).toContain(`/project/${id}`));
  expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
  expect(new Set(pages.map((page) => page.description)).size).toBe(pages.length);
});

test.each(pages.map((page) => [page.path, page]))("the HTML of %s names that page without JavaScript", (address, page) => {
  const read = new DOMParser().parseFromString(withHead(template, page), "text/html");
  // eslint-disable-next-line testing-library/no-node-access
  const attribute = (selector, name = "content") => read.head.querySelector(selector).getAttribute(name);
  expect(read.title).toBe(page.title);
  expect(attribute('meta[property="og:title"]')).toBe(page.title);
  expect(attribute('meta[name="description"]')).toBe(page.description);
  expect(attribute('meta[property="og:description"]')).toBe(page.description);
  expect(attribute('link[rel="canonical"]', "href")).toBe(`${SITE_URL}${address}`);
  expect(attribute('meta[property="og:url"]')).toBe(`${SITE_URL}${address}`);
  expect(attribute('meta[property="og:image"]')).toBe(page.image);
  // The picture is a file of the site, in the size the page declares.
  const file = at(`public${page.image.replace(SITE_URL, "")}`);
  expect(fs.existsSync(file)).toBe(true);
  expect(attribute('meta[property="og:image:width"]')).toBe("1200");
  expect(fs.statSync(file).size).toBeLessThan(600 * 1024);
  // A project is shared with its own picture, the other pages with the site's card.
  const [, , id] = address.split("/");
  expect(page.image).toBe(`${SITE_URL}/${id ? `share/${id}.jpg` : "portfolio-preview.png"}`);
});
