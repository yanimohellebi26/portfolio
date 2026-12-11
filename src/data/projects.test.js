import { projects, CATEGORIES } from "./projects";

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

test("concept (no code yet) and in-progress (no live demo yet) cards are never featured", () => {
  const flagged = projects.filter((p) => p.status !== undefined);
  expect(flagged.map((p) => p.status).filter((s) => !["concept", "wip"].includes(s))).toEqual([]);
  expect(flagged.filter((p) => p.featured).map((p) => p.id)).toEqual([]);
});

test.each(projects.map((p) => [p.id, p]))("%s has consistent links", (_, p) => {
  // A private repository answers 404 to visitors: it must not also get a GitHub link.
  expect(Boolean(p.ghLink && p.privateRepo)).toBe(false);
  // Collaboration links open issues, which only exist on public repositories.
  expect(Boolean(p.collabLink && !p.ghLink)).toBe(false);
  const urls = [p.ghLink, p.demoLink, p.collabLink].filter(Boolean);
  expect(urls.filter((url) => !url.startsWith("https://"))).toEqual([]);
});

test.each(projects.filter((p) => p.ghLink).map((p) => [p.id, p.ghLink]))(
  "%s links to a repository of the profile",
  (_, ghLink) => {
    expect(ghLink).toMatch(/^https:\/\/github\.com\/yanimohellebi26\/[\w.-]+$/);
  },
);
