import { render, screen, within } from "@testing-library/react";
import Projects from "./Projects";
import ProjectCard from "./ProjectCards";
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

test("a card grouping several repositories links each public one and lists the private ones", () => {
  render(
    <ProjectCard
      title="Merged"
      description="Two versions."
      repos={[
        { label: { en: "Version 1", fr: "Version 1" }, ghLink: "https://github.com/yanimohellebi26/v1" },
        { label: "Version 2", privateRepo: true },
        { label: "Version 3", privateRepo: true },
      ]}
    />,
  );
  const card = cardOf("Merged");
  const links = within(card).getAllByRole("link");
  expect(links.map((a) => a.getAttribute("href"))).toEqual(["https://github.com/yanimohellebi26/v1"]);
  expect(links[0]).toHaveAccessibleName("GitHub: Version 1");
  expect(within(card).getByText("Private repositories: Version 2 · Version 3")).toBeInTheDocument();
});

test("every merged card of the site shows all its repositories", () => {
  render(<Projects />);
  for (const p of projects.filter((x) => x.repos)) {
    const card = cardOf(p.title.en);
    const publicCount = p.repos.filter((r) => r.ghLink).length;
    expect(within(card).queryAllByRole("link", { name: /^GitHub: / })).toHaveLength(publicCount);
    for (const repo of p.repos.filter((r) => r.privateRepo)) {
      const label = typeof repo.label === "string" ? repo.label : repo.label.en;
      expect(within(card).getByText(new RegExp(`^Private repositor.*${label.replace(/[()]/g, "\\$&")}`))).toBeInTheDocument();
    }
  }
});

test("a project without code yet is labelled as a concept", () => {
  // No card has this status today: render one directly so the badge stays covered.
  render(<ProjectCard title="Idea" description="Not written yet." status="concept" />);
  expect(within(cardOf("Idea")).getByText("Concept")).toBeInTheDocument();
});

test("only concept cards get the concept badge", () => {
  render(<Projects />);
  const concepts = projects.filter((x) => x.status === "concept");
  expect(screen.queryAllByText("Concept")).toHaveLength(concepts.length);
});

test("a project built but not online yet is labelled as in progress", () => {
  render(<Projects />);
  const wip = projects.filter((x) => x.status === "wip");
  expect(screen.getAllByText("In progress")).toHaveLength(wip.length);
  expect(within(cardOf(wip[0].title.en)).getByText("In progress")).toBeInTheDocument();
});
