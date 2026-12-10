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

test.each(projects.map((p) => [p.id, p]))("%s has consistent links", (_, p) => {
  // A private repository answers 404 to visitors: it must not also get a GitHub link.
  expect(p.ghLink && p.privateRepo).toBeFalsy();
  // Collaboration links open issues, which only exist on public repositories.
  if (p.collabLink) expect(p.ghLink).toBeTruthy();
  for (const url of [p.ghLink, p.demoLink, p.collabLink].filter(Boolean)) {
    expect(url).toMatch(/^https:\/\//);
  }
  if (p.ghLink) expect(p.ghLink).toMatch(/^https:\/\/github\.com\/yanimohellebi26\/[\w.-]+$/);
});
