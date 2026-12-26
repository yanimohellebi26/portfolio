import { actions } from "./actions";
import { projects, CATEGORIES, FEATURED_IDS, publicRepoLinks } from "./projects";
import { studyOf } from "./studies";
import { cardText, demoLabel, projectName, projectText, splitTitle } from "./projectText";
import { LIVE_DEMOS } from "../components/ui";

const categoryIds = CATEGORIES.map((c) => c.id);

test("project ids are unique", () => {
  const ids = projects.map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test.each(projects.map((p) => [p.id, p]))("%s has a bilingual title and description", (_, p) => {
  for (const field of ["title", "description"]) {
    expect(p[field].en).toEqual(expect.any(String));
    expect(p[field].fr).toEqual(expect.any(String));
  }
});

test.each(projects.map((p) => [p.id, p]))("%s uses a known category", (_, p) => {
  expect(categoryIds).toContain(p.category);
});

test("the featured selection names existing cards, each starred, and no other card is starred", () => {
  const starred = projects.filter((p) => p.featured).map((p) => p.id);
  expect([...starred].sort()).toEqual([...FEATURED_IDS].sort());
  expect(new Set(FEATURED_IDS).size).toBe(FEATURED_IDS.length);
});

test("concept (no code yet) and in-progress (no live demo yet) cards are never featured", () => {
  const flagged = projects.filter((p) => p.status !== undefined);
  expect(flagged.map((p) => p.status).filter((s) => !["concept", "wip"].includes(s))).toEqual([]);
  expect(flagged.filter((p) => p.featured).map((p) => p.id)).toEqual([]);
});

test.each(projects.map((p) => [p.id, p]))("%s has consistent links", (_, p) => {
  // A private repository answers 404 to visitors: it must not also get a GitHub link.
  expect(Boolean(p.ghLink && p.privateRepo)).toBe(false);
  // Collaboration links open issues, which only exist on public repositories.
  expect(Boolean(p.collabLink && publicRepoLinks(p).length === 0)).toBe(false);
  const urls = [...publicRepoLinks(p), p.demoLink, p.demoLinkEn, p.collabLink].filter(Boolean);
  expect(urls.filter((url) => !url.startsWith("https://"))).toEqual([]);
});

test.each(projects.filter((p) => p.repos).map((p) => [p.id, p]))(
  "%s lists its repositories in one place, each labelled and either public or private",
  (_, p) => {
    // A card has either one repository (ghLink / privateRepo) or a list of them (repos).
    expect(p.ghLink).toBeUndefined();
    expect(p.privateRepo).toBeUndefined();
    expect(p.repos.length).toBeGreaterThan(1);
    for (const repo of p.repos) {
      const labels = typeof repo.label === "string" ? [repo.label] : [repo.label.en, repo.label.fr];
      for (const label of labels) expect(label).toEqual(expect.any(String));
      expect(Boolean(repo.ghLink) !== Boolean(repo.privateRepo)).toBe(true);
    }
  },
);

test.each(projects.flatMap((p) => publicRepoLinks(p).map((url) => [p.id, url])))(
  "%s links to a repository of the profile (%s)",
  (_, ghLink) => {
    expect(ghLink).toMatch(/^https:\/\/github\.com\/yanimohellebi26\/[\w.-]+$/);
  },
);

/* ── Texts as the lists show them (see projectText.js) ── */

test("a title splits into a name and what the project is", () => {
  expect(splitTitle("Hémicycle 12 — Multi-agent simulation")).toEqual({ name: "Hémicycle 12", tagline: "Multi-agent simulation" });
  expect(splitTitle("Alone")).toEqual({ name: "Alone", tagline: "" });
});

test("a description splits into a first sentence, the rest, and the technologies", () => {
  const text = cardText({ title: "A — B", description: "It does X (v1.2). Then more.\nAnd a second paragraph.\n\n**Tech stack:** Python, D3.js" });
  expect(text.summary).toBe("It does X (v1.2).");
  expect(text.details).toEqual(["Then more.", "And a second paragraph."]);
  expect(text.stack).toEqual(["Python", "D3.js"]);
  // A card's own summary replaces the first sentence; the whole description then stays in the details.
  expect(cardText({ title: "A", description: "One. Two.", summary: "Short." })).toMatchObject({ summary: "Short.", details: ["One. Two."] });
});

test.each(projects.flatMap((p) => ["en", "fr"].map((language) => [p.id, language, p])))(
  "%s (%s) has a name, a subtitle, a short summary and its technologies",
  (_, language, p) => {
    const text = projectText(p, language);
    expect(text.name.length).toBeGreaterThan(1);
    expect(text.tagline.length).toBeGreaterThan(1);
    expect(text.summary.length).toBeGreaterThan(20);
    // One line of a list, not a paragraph: longer first sentences get a `summary` in the data.
    expect(text.summary.length).toBeLessThanOrEqual(270);
    expect(text.stack.length).toBeGreaterThan(1);
  },
);

test.each(projects.map((p) => [p.id, p]))("%s has its own summary, of thirty words at most in each language", (_, p) => {
  for (const language of ["en", "fr"]) {
    // French puts a space before : ; ? ! and %, which are not words.
    const words = p.summary[language].split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
    expect(words.length).toBeGreaterThan(5);
    expect(words.length).toBeLessThanOrEqual(30);
  }
  const figures = (text) => (text.match(/\d+/g) || []).join(" ");
  expect(figures(p.summary.fr)).toBe(figures(p.summary.en));
});

test("project names are unique in each language (they are headings and search results)", () => {
  for (const language of ["en", "fr"]) {
    const names = projects.map((p) => projectName(p, language));
    expect(new Set(names).size).toBe(names.length);
  }
});

test.each(projects.filter((p) => p.demoLabel).map((p) => [p.id, p]))("%s names its demo link in both languages", (_, p) => {
  expect(p.demoLink).toEqual(expect.any(String));
  expect(p.demoLabel).toEqual({ en: expect.any(String), fr: expect.any(String) });
});

test("the English link of a demo that speaks only French says so", () => {
  const french = projects.filter((p) => p.demoLang);
  expect(french.length).toBeGreaterThan(0);
  french.forEach((p) => {
    expect(p.demoLang).toBe("fr");
    expect(p.demoLink).toEqual(expect.any(String));
    expect(demoLabel(p).en).toMatch(/\(in French\)$/);
    expect(p.demoLinkEn).toBeUndefined();
    expect(demoLabel(p).fr).not.toMatch(/French/);
  });
  expect(demoLabel({})).toEqual({ fr: "Démo", en: "Demo" });
});

test.each(projects.flatMap((p) => (p.moreLinks || []).map((link) => [p.id, link])))("%s has a labelled, secure extra link", (_, link) => {
  expect(link.href).toMatch(/^https:\/\//);
  expect(link.hrefEn || link.href).toMatch(/^https:\/\//);
  // A link that opens an English page does not say "in French".
  expect(Boolean(link.hrefEn) && /French/.test(link.label.en)).toBe(false);
  expect(link.label).toEqual({ en: expect.any(String), fr: expect.any(String) });
});

test("project pictures are captures or figures kept in Assets/Projects/real", () => {
  // eslint-disable-next-line global-require
  const source = require("fs").readFileSync(require("path").join(__dirname, "projects.js"), "utf8");
  const imports = source.match(/^import \w+ from "[^"]+\.(webp|png|jpe?g|avif)";$/gm) || [];
  expect(imports.length).toBeGreaterThan(0);
  imports.forEach((line) => expect(line).toMatch(/from "\.\.\/Assets\/Projects\/real\//));
});

/** Width and height of a WebP file, read from its header (lossy, lossless and extended formats). */
function webpSize(file) {
  // eslint-disable-next-line global-require
  const bytes = require("fs").readFileSync(file);
  const format = bytes.toString("ascii", 12, 16);
  if (format === "VP8X") return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)];
  if (format === "VP8 ") return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  if (format === "VP8L") {
    const bits = bytes.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  throw new Error(`Unknown WebP format in ${file}`);
}

test("each picture is declared with the size of its file, so the page keeps its place before it loads", () => {
  // eslint-disable-next-line global-require
  const path = require("path");
  // eslint-disable-next-line global-require
  const source = require("fs").readFileSync(path.join(__dirname, "projects.js"), "utf8");
  const files = Object.fromEntries([...source.matchAll(/^import (\w+) from "\.\.\/([^"]+\.webp)";$/gm)].map((m) => [m[1], m[2]]));
  const declared = [...source.matchAll(/^ +imgPath: (\w+),\n +imgSize: \[(\d+), (\d+)\],$/gm)].map((m) => [m[1], [Number(m[2]), Number(m[3])]]);
  // Every picture has a size next to it...
  expect(declared).toHaveLength(projects.filter((p) => p.imgPath).length);
  expect(projects.filter((p) => Boolean(p.imgPath) !== Boolean(p.imgSize)).map((p) => p.id)).toEqual([]);
  // ...and it is the file's.
  expect(declared.map(([name, size]) => [name, size])).toEqual(declared.map(([name]) => [name, webpSize(path.join(__dirname, "..", files[name]))]));
});

test("each line of the list has a light thumbnail, made from its current picture (python3 scripts/thumbs.py)", () => {
  // eslint-disable-next-line global-require
  const fs = require("fs");
  // eslint-disable-next-line global-require
  const path = require("path");
  // eslint-disable-next-line global-require
  const { createHash } = require("crypto");
  const root = path.join(__dirname, "../..");
  const source = fs.readFileSync(path.join(__dirname, "projects.js"), "utf8");
  const files = Object.fromEntries([...source.matchAll(/^import (\w+) from "\.\.\/([^"]+\.webp)";$/gm)].map((m) => [m[1], m[2]]));
  const pictures = Object.fromEntries([...source.matchAll(/^ {4}id: "([\w-]+)",\n {4}imgPath: (\w+),$/gm)].map((m) => [m[1], files[m[2]]]));
  const rows = projects.filter((p) => p.imgPath && !studyOf(p.id));
  const made = JSON.parse(fs.readFileSync(path.join(root, "shared/thumbs.json"), "utf8"));
  expect(Object.keys(made).sort()).toEqual(rows.map((p) => p.id).sort());
  const fingerprint = (id) => createHash("sha256").update(fs.readFileSync(path.join(__dirname, "..", pictures[id]))).digest("hex");
  expect(rows.filter((p) => made[p.id] !== fingerprint(p.id)).map((p) => p.id)).toEqual([]);
  rows.forEach((p) => {
    const file = path.join(root, `public/thumbs/${p.id}.webp`);
    expect(webpSize(file)).toEqual([320, Math.round((p.imgSize[1] * 320) / p.imgSize[0])]);
    expect(fs.statSync(file).size).toBeLessThan(30 * 1024);
  });
});

/** Width and height of an MP4 file's picture, read from its track header. */
function mp4Size(file) {
  // eslint-disable-next-line global-require
  const bytes = require("fs").readFileSync(file);
  const box = bytes.indexOf("tkhd", 0, "ascii");
  if (box < 0) throw new Error(`No track header in ${file}`);
  // After the box's name: version and flags, times and ids (longer in version 1), reserved bytes,
  // layer to volume, the matrix, then width and height as 16.16 numbers.
  const at = box + 4 + 4 + (bytes[box + 4] === 1 ? 32 : 20) + 8 + 8 + 36;
  return [bytes.readUInt16BE(at), bytes.readUInt16BE(at + 4)];
}

test("a demo clip is a light recording of a demo, shaped like the pictures it plays over", () => {
  // eslint-disable-next-line global-require
  const path = require("path");
  // eslint-disable-next-line global-require
  const fs = require("fs");
  const source = fs.readFileSync(path.join(__dirname, "projects.js"), "utf8");
  const files = Object.fromEntries([...source.matchAll(/^import (\w+) from "\.\.\/([^"]+\.(?:mp4|webm))";$/gm)].map((m) => [m[1], path.join(__dirname, "..", m[2])]));
  const declared = [...source.matchAll(/^ +clip: \{\n +mp4: (\w+),\n +webm: (\w+),\n +size: \[(\d+), (\d+)\],$/gm)];
  const moving = projects.filter((p) => p.clip && !p.clip.live);
  expect(moving.length).toBeGreaterThan(0);
  expect(declared).toHaveLength(moving.length);
  // The declared size is the file's, and neither file is heavy: they are fetched on a phone too.
  expect(declared.map(([, mp4, , width, height]) => [mp4, [Number(width), Number(height)]])).toEqual(declared.map(([, mp4]) => [mp4, mp4Size(files[mp4])]));
  expect(declared.flatMap(([, mp4, webm]) => [mp4, webm]).filter((name) => fs.statSync(files[name]).size > 1000 * 1000)).toEqual([]);
  // The WebM file is a WebM file (EBML header), not a renamed copy.
  expect(declared.map(([, , webm]) => fs.readFileSync(files[webm]).readUInt32BE(0))).toEqual(declared.map(() => 0x1a45dfa3));

  const off = (a, b) => Math.abs(a / b - 1) > 0.015;
  const shape = (p) => p.clip.size[0] / p.clip.size[1];
  // It films the demo a visitor can open, or says it was filmed on a local run (`local`), over a capture (not a chart)...
  expect(moving.filter((p) => Boolean(p.demoLink) === Boolean(p.clip.local) || !p.imgPath || p.imgFit).map((p) => p.id)).toEqual([]);
  // ...with the proportions of the list's picture and of the cover of the project's page...
  expect(moving.filter((p) => off(p.imgSize[0] / p.imgSize[1], shape(p))).map((p) => p.id)).toEqual([]);
  expect(moving.filter((p) => studyOf(p.id)?.cover && off(studyOf(p.id).cover.width / studyOf(p.id).cover.height, shape(p))).map((p) => p.id)).toEqual([]);
  // ...and lasts a few seconds.
  expect(moving.filter((p) => !(p.clip.seconds >= 4 && p.clip.seconds <= 15)).map((p) => p.id)).toEqual([]);
  // A sentence in each language says what it shows, for a visitor who cannot see it.
  const sentence = (text) => typeof text === "string" && text.length >= 40 && text.length <= 220 && text.endsWith(".");
  expect(moving.filter((p) => !sentence(p.clip.shows?.en) || !sentence(p.clip.shows?.fr)).map((p) => p.id)).toEqual([]);
});

test("a demo drawn in the page is one the site has, plays over its project's picture and says what it is", () => {
  const drawn = projects.filter((p) => p.clip?.live);
  // Only a project whose work cannot run online: the others are filmed from their live demo.
  // None at the moment: the point-cloud project now has live demos, filmed like the others.
  expect(drawn.map((p) => p.id)).toEqual([]);
  expect(drawn.filter((p) => !LIVE_DEMOS.includes(p.clip.live) || !p.imgPath || p.demoLink).map((p) => p.id)).toEqual([]);
  // Nothing to fetch but its code: no file, no size of its own (it fills the picture's frame).
  expect(drawn.filter((p) => p.clip.mp4 || p.clip.webm || p.clip.size).map((p) => p.id)).toEqual([]);
  expect(drawn.filter((p) => !(p.clip.seconds >= 4 && p.clip.seconds <= 15)).map((p) => p.id)).toEqual([]);
  const sentence = (text) => typeof text === "string" && text.length >= 40 && text.length <= 220 && text.endsWith(".");
  expect(drawn.filter((p) => !sentence(p.clip.shows?.en) || !sentence(p.clip.shows?.fr)).map((p) => p.id)).toEqual([]);
});

test("every live demo has its own words for its button, and no other project has any", () => {
  const demos = projects.filter((p) => p.demoLink).map((p) => p.id);
  expect(Object.keys(actions).sort()).toEqual([...demos].sort());
});
