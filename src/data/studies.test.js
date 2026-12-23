import { FEATURED_IDS, pageOf, projectHref, projects, studied } from "./projects";
import { studies, studyOf } from "./studies";

const SECTIONS = ["question", "built", "results", "limits"];
const entries = Object.entries(studies);
const paragraphs = (study) => SECTIONS.flatMap((key) => study[key] || []);
const titles = (study) => SECTIONS.map((key) => study[`${key}Title`]).filter(Boolean);
// Sentences: the line under the title, the paragraphs, and what is said of each picture.
const sentences = (study) => [study.context, ...paragraphs(study), ...[study.cover, study.figure].filter(Boolean).flatMap((picture) => [picture.alt, picture.caption])];
const texts = (study) => [...sentences(study), ...titles(study)];

test("every write-up belongs to a project, and every selected project has one", () => {
  const ids = projects.map((p) => p.id);
  entries.forEach(([id]) => expect(ids).toContain(id));
  FEATURED_IDS.forEach((id) => expect(studyOf(id)).not.toBeNull());
});

test("a project with a write-up is read on its own page, the others in the list", () => {
  const withPage = projects.find((p) => studies[p.id]);
  const without = projects.find((p) => !studies[p.id]);
  expect(pageOf(withPage)).toBe(`/project/${withPage.id}`);
  expect(projectHref(withPage)).toBe(`/project/${withPage.id}`);
  expect(pageOf(without)).toBeUndefined();
  expect(projectHref(without)).toBe(`/project#p-${without.id}`);
  // Reading order: the selected projects first, each project once.
  expect(studied().map((p) => p.id)).toEqual([...FEATURED_IDS, ...Object.keys(studies).filter((id) => !FEATURED_IDS.includes(id))]);
});

test.each(entries)("the write-up of %s says what was asked, built and found, in both languages", (_, study) => {
  for (const key of ["question", "built", "results"]) expect(study[key].length).toBeGreaterThan(0);
  texts(study).forEach((text) => {
    expect(text.fr).toEqual(expect.any(String));
    expect(text.en).toEqual(expect.any(String));
  });
  sentences(study).forEach((text) => {
    expect(text.fr.length).toBeGreaterThan(20);
    expect(text.en.length).toBeGreaterThan(20);
  });
  // The two languages say the same things, paragraph for paragraph: one cannot be far longer than the other.
  paragraphs(study).forEach((p) => expect(p.fr.length / p.en.length).toBeGreaterThan(0.6));
  paragraphs(study).forEach((p) => expect(p.fr.length / p.en.length).toBeLessThan(1.7));
});

test.each(entries)("the write-up of %s is written plainly: no dash used as punctuation, balanced bold marks", (_, study) => {
  texts(study).forEach((text) => {
    for (const value of [text.fr, text.en]) {
      expect(value).not.toMatch(/[—–]/);
      expect((value.match(/\*\*/g) || []).length % 2).toBe(0);
    }
  });
});

test.each(entries)("the numbers of %s are the same in both languages", (_, study) => {
  // "4,4 km" and "4.4 km", "84,2 %" and "84.2%", "4 002" and "4,002": compare the digits only.
  const digits = (value) => (value.match(/\d+/g) || []).join(" ");
  paragraphs(study).forEach((p) => expect(digits(p.fr)).toBe(digits(p.en)));
});

test.each(entries)("the pictures of %s have a size, a description and a caption", (_, study) => {
  const pictures = [study.cover, study.figure].filter(Boolean);
  expect(study.cover).toBeDefined();
  pictures.forEach((picture) => {
    expect(picture.src).toEqual(expect.any(String));
    expect(picture.width).toBeGreaterThan(600);
    expect(picture.height).toBeGreaterThan(200);
    expect([undefined, "figure"]).toContain(picture.fit);
  });
  expect([undefined, ...SECTIONS]).toContain(study.figure?.after);
});

test("a table of scores is complete: a value per column, in percent, titles in both languages with the same figures", () => {
  const tables = entries.map(([, study]) => study.table).filter(Boolean);
  expect(tables.length).toBeGreaterThan(0);
  const digits = (value) => (value.match(/\d+/g) || []).join("");
  tables.forEach(({ caption, columns, groups }) => {
    [caption, ...columns, ...groups.map((group) => group.title)].forEach((text) => expect(text).toEqual({ fr: expect.any(String), en: expect.any(String) }));
    groups.forEach(({ title, rows }) => {
      expect(digits(title.fr)).toBe(digits(title.en));
      rows.forEach((row) => {
        expect(row.values).toHaveLength(columns.length - 1);
        expect(row.values.filter((value) => !(value >= 0 && value <= 100))).toEqual([]);
      });
    });
  });
});

test("the pictures of the write-ups are captures or figures kept in Assets/Projects/real", () => {
  // eslint-disable-next-line global-require
  const source = require("fs").readFileSync(require("path").join(__dirname, "studies.js"), "utf8");
  const imports = source.match(/^import \w+ from "[^"]+\.(webp|png|jpe?g|avif)";$/gm) || [];
  expect(imports.length).toBeGreaterThanOrEqual(entries.length);
  imports.forEach((line) => expect(line).toMatch(/from "\.\.\/Assets\/Projects\/real\//));
  // Every file named exists, and every imported picture is used.
  imports.forEach((line) => {
    const [, name, file] = line.match(/^import (\w+) from "\.\.\/([^"]+)";$/);
    // eslint-disable-next-line global-require
    expect(require("fs").existsSync(require("path").join(__dirname, "..", file))).toBe(true);
    expect(source.split(name).length).toBeGreaterThan(2);
  });
});

test("the sitemap lists the page of every write-up, and no project page that does not exist", () => {
  // eslint-disable-next-line global-require
  const sitemap = require("fs").readFileSync(require("path").join(__dirname, "..", "..", "public", "sitemap.xml"), "utf8");
  const listed = [...sitemap.matchAll(/<loc>https:\/\/www\.yanimohellebi\.tech\/project\/([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(listed.sort()).toEqual(Object.keys(studies).sort());
});
