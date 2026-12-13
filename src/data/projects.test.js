import { projects, CATEGORIES, FEATURED_IDS, publicRepoLinks } from "./projects";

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
  const urls = [...publicRepoLinks(p), p.demoLink, p.collabLink].filter(Boolean);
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
