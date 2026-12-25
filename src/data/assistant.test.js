import fs from "fs";
import path from "path";
import { SUGGESTIONS, UNKNOWN, buildLlmsTxt, buildSystemPrompt, localAnswer, topicOf } from "./assistant";
import { experience, links } from "./profile";
import { projects } from "./projects";

const FILE = path.resolve(__dirname, "../../shared/systemPrompt.js");
const LLMS_FILE = path.resolve(__dirname, "../../public/llms.txt");

/* The prompt as a CommonJS module (api/chat.js and server/index.js require it), one line of text per line. */
const asModule = (prompt) =>
  [
    '"use strict";',
    "",
    "/*",
    " * Instructions and facts given to the language model behind the site assistant.",
    " * Generated from src/data/assistant.js: do not edit by hand, run `npm run prompt`.",
    " */",
    `module.exports = \`${prompt.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\`;`,
    "",
  ].join("\n");

test("shared/systemPrompt.js is the prompt built from the site's data (npm run prompt rewrites it)", () => {
  const expected = asModule(buildSystemPrompt());
  if (process.env.UPDATE_PROMPT) fs.writeFileSync(FILE, expected);
  expect(fs.readFileSync(FILE, "utf8")).toBe(expected);
});

test("public/llms.txt is generated from the site's data and follows llmstxt.org (npm run prompt rewrites it)", () => {
  const expected = buildLlmsTxt();
  if (process.env.UPDATE_PROMPT) fs.writeFileSync(LLMS_FILE, expected);
  expect(fs.readFileSync(LLMS_FILE, "utf8")).toBe(expected);
  expect(expected).toMatch(/^# Yani Mohellebi\n/);
  // Written in English, it leads to the English pages.
  expect(expected).toContain("https://www.yanimohellebi.tech/en/project/aiguilleur");
});

test("the prompt knows every detailed project and notable AI/ML project", () => {
  const prompt = buildSystemPrompt();
  expect(prompt).toContain("Aiguilleur");
  expect(prompt).toContain("https://www.yanimohellebi.tech/project/aiguilleur");
  expect(prompt).toContain("Perte hinge top-K lissée");
  expect(prompt).toContain("SHIELD");
});

test("the prompt dates the projects that have a page, and gives their English names", () => {
  const prompt = buildSystemPrompt();
  const line = prompt.split("\n").find((text) => text.startsWith("- Vision 3D"));
  expect(line).toContain("décembre 2026");
  expect(line).toContain("3D Vision on Point Clouds");
  // The language rule closes the prompt, in English: that is where it is followed best.
  expect(prompt.split("\n").pop()).toMatch(/language of the last question/);
});

test("the prompt states the current education, role and availability", () => {
  const prompt = buildSystemPrompt();
  expect(prompt).toContain("Paris Dauphine-PSL");
  expect(prompt).toContain("Siemens Digital Industries Software");
  expect(prompt).toContain("septembre 2027");
  expect(prompt).toContain(links.email);
});

test("the prompt describes the current role with the same points as the pages", () => {
  const prompt = buildSystemPrompt();
  const job = experience.find((entry) => entry.current);
  job.points.forEach((point) => expect(prompt).toContain(point.fr.replace(/\*\*/g, "")));
});

test("the prompt holds nothing that must stay out of a public page", () => {
  const prompt = buildSystemPrompt();
  // People around the apprenticeship, the office address and the internal team code.
  expect(prompt).not.toMatch(/tuteur|tutrice|tutor|responsable hiérarchique/i);
  expect(prompt).not.toMatch(/\b69\d{3}\b|\bBd\b|boulevard|\brue\b/i);
  expect(prompt).not.toMatch(/\bDI SW\b/);
  // Claims the source file contradicts.
  expect(prompt).not.toMatch(/autonomie complète|en autonomie|seul responsable/i);
});

test.each([
  ["Quel est son poste actuel ?", "job"],
  ["Sur quoi porte sa recherche ?", "research"],
  ["Quand est-il disponible ?", "availability"],
  ["Comment le contacter ?", "contact"],
  ["What is his current role?", "job"],
  ["Where did he study?", "education"],
  ["Quelles sont ses compétences en Python ?", "skills"],
  ["Parle-t-il anglais ?", "languages"],
  ["Tell me about the LE2I internship", "internship"],
  ["Quels projets a-t-il construits ?", "projects"],
])("without the model, %s is answered from the %s facts", (question, topic) => {
  expect(topicOf(question)?.id).toBe(topic);
  expect(localAnswer(question, "fr").length).toBeGreaterThan(20);
});

test("every suggested question has an answer without the model", () => {
  for (const language of ["fr", "en"]) {
    for (const question of SUGGESTIONS[language]) {
      expect(localAnswer(question, language)).not.toBe(UNKNOWN[language]);
    }
  }
});

test("an answer without the model leads to the page in its own language", () => {
  expect(localAnswer("Sur quoi porte sa recherche ?", "fr")).toContain("https://www.yanimohellebi.tech/research");
  expect(localAnswer("What is his research about?", "en")).toContain("https://www.yanimohellebi.tech/en/research");
});

test("a question outside the facts gets an honest answer with the email address", () => {
  expect(localAnswer("Quel est son plat préféré ?", "fr")).toBe(UNKNOWN.fr);
  expect(UNKNOWN.en).toContain(links.email);
});

test("a demo that differs from its project is described as it is, to the assistant, to crawlers and on the card", () => {
  const noted = projects.filter((p) => p.demoNote);
  expect(noted.map((p) => p.id)).toContain("hemicycle-12");
  for (const project of noted) {
    expect(project.demoLink).toEqual(expect.any(String));
    expect(buildSystemPrompt()).toContain(project.demoNote.fr);
    expect(buildLlmsTxt()).toContain(project.demoNote.en);
    for (const language of ["fr", "en"]) expect(project.description[language]).toContain(project.demoNote[language]);
  }
});
