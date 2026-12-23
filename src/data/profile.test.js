import * as profile from "./profile";
import { projects } from "./projects";
import { typo } from "../i18n";

const { education, engagements, experience, person, research, researchThemes, skills } = profile;
const projectIds = projects.map((p) => p.id);

/** Every { fr, en } pair found in a value, with the path that leads to it. */
function pairs(value, path = "profile") {
  if (!value || typeof value !== "object") return [];
  if (Array.isArray(value)) return value.flatMap((item, index) => pairs(item, `${path}[${index}]`));
  const keys = Object.keys(value);
  if (keys.includes("fr") || keys.includes("en")) return [[path, value]];
  return keys.flatMap((key) => pairs(value[key], `${path}.${key}`));
}

const allPairs = pairs(profile);

test("every text of the profile exists in French and in English", () => {
  expect(allPairs.length).toBeGreaterThan(40);
  for (const [path, pair] of allPairs) {
    expect([path, typeof pair.fr, typeof pair.en]).toEqual([path, "string", "string"]);
    expect([path, pair.fr.trim().length > 0 && pair.en.trim().length > 0]).toEqual([path, true]);
  }
});

test("the copy stays plain: no emoji, no dash used as a connector, no middle-dot list", () => {
  for (const [path, pair] of allPairs) {
    for (const text of [pair.fr, pair.en]) {
      // An en dash belongs in a range of dates (the `when` fields), never between two clauses.
      const dashes = path.endsWith(".when") ? /[—·]/ : /[—–·]/;
      expect([path, dashes.test(text)]).toEqual([path, false]);
      expect([path, /\p{Extended_Pictographic}/u.test(text)]).toEqual([path, false]);
    }
  }
});

test("the links from the profile to the projects name existing entries", () => {
  const cited = [
    ...skills.flatMap((group) => group.proof),
    ...research.map((work) => work.project),
    ...experience.map((job) => job.project),
    ...engagements.map((item) => item.project),
  ].filter(Boolean);
  expect(cited.filter((id) => !projectIds.includes(id))).toEqual([]);
  // Each skill group points to places where the skill can be checked.
  for (const group of skills) expect(group.proof.length).toBeGreaterThan(0);
});

test("the profile says the same thing as the résumé on the points recruiters check first", () => {
  expect(person.availability.fr).toContain("septembre 2027");
  expect(person.availability.en).toContain("September 2027");
  expect(education[0].org).toBe("Université Paris Dauphine-PSL");
  expect(education[0].when).toBe("2026 – 2027");
  const current = experience.filter((job) => job.current);
  expect(current).toHaveLength(1);
  expect(current[0].org).toBe("Siemens Digital Industries Software");
  expect(current[0].when.en).toBe("Oct 2025 – Sep 2027");
});

// My manager agreed to these points being published. The repository is public: a new point or a
// new tool name in this entry is a decision to take with the employer, so the test fails until it
// is updated on purpose.
test("the Siemens entry holds what the employer agreed to publish, and nothing internal", () => {
  const siemens = experience.find((job) => job.id === "siemens");
  expect(siemens.points).toHaveLength(5);
  const named = siemens.points.flatMap((point) => [...`${point.fr} ${point.en}`.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]));
  expect([...new Set(named)].sort()).toEqual([
    "14 development teams",
    "14 équipes de développement",
    "AI GitLab Reviewer",
    "Microsoft 365 MCP server",
    "RAG agentique",
    "Serveur MCP Microsoft 365",
    "Team Agent",
    "agentic RAG",
    "bot de support",
    "more than 3,000 users",
    "plus de 3 000 utilisateurs",
    "support bot",
  ]);
  expect(siemens.stack).toEqual(["TypeScript", "Python", "LangGraph", "MCP", "Azure OpenAI", "Codex CLI", "FastAPI", "Docker", "GitLab CI"]);
  const text = siemens.points.map((point) => `${point.fr} ${point.en}`).join(" ");
  // No address, ticket number, registration ID or team code.
  expect(text).not.toMatch(/https?:|www\.|\b[A-Z][A-Z0-9]+-\d+\b|[0-9a-f]{8}-[0-9a-f]{4}-|\bDI SW\b/);
});

test("research works and subjects are complete enough to be listed", () => {
  expect(researchThemes).toHaveLength(2);
  for (const work of research) {
    expect(work.when).toMatch(/^\d{4}$/);
    expect(work.stack.length).toBeGreaterThan(0);
  }
});

test("French punctuation gets its non-breaking spaces and both languages their apostrophes", () => {
  expect(typo("Cours : l'IA, vraiment ?", "fr")).toBe("Cours : l’IA, vraiment ?");
  expect(typo("« à 89 % »", "fr")).toBe("« à 89 % »");
  expect(typo("5 056 SMS en 88 s, 9 sorties", "fr")).toBe("5\u202f056 SMS en 88\u00a0s, 9 sorties");
  expect(typo("the team's tool: yes", "en")).toBe("the team’s tool: yes");
  // Addresses and code-like strings are left alone.
  expect(typo("https://example.org/a?b=1", "fr")).toBe("https://example.org/a?b=1");
});
