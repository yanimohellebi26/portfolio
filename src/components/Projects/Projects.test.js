import { render, screen, within } from "@testing-library/react";
import Projects from "./Projects";
import { projects } from "../../data/projects";

const cardOf = (title) =>
  screen.getAllByRole("article").find((card) => within(card).queryByRole("heading", { name: title }));

test("renders every project card, AI work first", () => {
  render(<Projects />);
  const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(titles).toEqual(projects.map((p) => p.title.en));
});

test("a private repository shows a badge instead of a GitHub link", () => {
  render(<Projects />);
  const p = projects.find((x) => x.privateRepo);
  const card = cardOf(p.title.en);
  expect(within(card).getByText("Private repository")).toBeInTheDocument();
  expect(within(card).queryByRole("link", { name: /github/i })).toBeNull();
});

test("a project without code yet is labelled as a concept", () => {
  render(<Projects />);
  const concepts = projects.filter((x) => x.status === "concept");
  expect(screen.getAllByText("Concept")).toHaveLength(concepts.length);
  expect(within(cardOf(concepts[0].title.en)).getByText("Concept")).toBeInTheDocument();
});

test("a project built but not online yet is labelled as in progress", () => {
  render(<Projects />);
  const wip = projects.filter((x) => x.status === "wip");
  expect(screen.getAllByText("In progress")).toHaveLength(wip.length);
  expect(within(cardOf(wip[0].title.en)).getByText("In progress")).toBeInTheDocument();
});
