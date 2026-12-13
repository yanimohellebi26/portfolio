import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Projects from "./Projects";
import ProjectCard from "./ProjectCards";
import { projects } from "../../data/projects";
import { projectName } from "../../data/projectText";

const renderPage = (address = "/project") =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <Projects />
    </MemoryRouter>,
  );

const cardOf = (name) => screen.getAllByRole("article").find((card) => within(card).queryByRole("heading", { name }));
const names = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
const nameOf = (project) => projectName(project, "en");

test("lists every project by name, AI work first", () => {
  renderPage();
  expect(names()).toEqual(projects.map(nameOf));
  expect(screen.getByRole("status")).toHaveTextContent(`${projects.length} projects`);
});

test("a private repository is named as such instead of getting a code link", () => {
  renderPage();
  const p = projects.find((x) => x.privateRepo);
  const card = cardOf(nameOf(p));
  expect(within(card).getByText("Private repository")).toBeInTheDocument();
  expect(within(card).queryByRole("link", { name: /^code/i })).toBeNull();
});

test("an entry grouping several repositories links each public one and names the private ones", () => {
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
  expect(links[0]).toHaveAccessibleName("Code: Version 1");
  expect(within(card).getByText("Private repositories: Version 2, Version 3")).toBeInTheDocument();
});

test("every grouped entry of the site shows all its repositories", () => {
  renderPage();
  for (const p of projects.filter((x) => x.repos)) {
    const card = cardOf(nameOf(p));
    const publicCount = p.repos.filter((r) => r.ghLink).length;
    expect(within(card).queryAllByRole("link", { name: /^Code: / })).toHaveLength(publicCount);
    for (const repo of p.repos.filter((r) => r.privateRepo)) {
      const label = typeof repo.label === "string" ? repo.label : repo.label.en;
      expect(within(card).getByText(new RegExp(`^Private repositor.*${label.replace(/[()]/g, "\\$&")}`))).toBeInTheDocument();
    }
  }
});

test("an entry shows its title in two parts, one line of summary and its technologies", () => {
  render(<ProjectCard title="Name — What it is" description={"First sentence. Second sentence.\n\n**Tech stack:** Python, FastAPI"} />);
  const card = cardOf("Name");
  expect(within(card).getByText("What it is")).toBeInTheDocument();
  expect(within(card).getByText("First sentence.")).toBeInTheDocument();
  expect(within(card).getByText("Python, FastAPI")).toBeInTheDocument();
  // The rest of the description waits in a disclosure (a <details>, read as a group).
  const disclosure = within(card).getByRole("group");
  expect(disclosure).not.toHaveAttribute("open");
  expect(within(disclosure).getByText("Second sentence.")).toBeInTheDocument();
});

test("a demo link says what it is when it is not a live demo", () => {
  renderPage();
  for (const p of projects.filter((x) => x.demoLink)) {
    const link = within(cardOf(nameOf(p)))
      .getAllByRole("link")
      .find((a) => a.getAttribute("href") === p.demoLink);
    expect(link).toHaveAccessibleName(p.demoLabel ? p.demoLabel.en : "Live demo");
  }
});

test("a project without code yet is labelled as a concept", () => {
  // No entry has this status today: render one directly so the label stays covered.
  render(<ProjectCard title="Idea" description="Not written yet." status="concept" />);
  expect(within(cardOf("Idea")).getByText("Concept")).toBeInTheDocument();
});

test("only concept entries get the concept label", () => {
  renderPage();
  const concepts = projects.filter((x) => x.status === "concept");
  expect(screen.queryAllByText("Concept")).toHaveLength(concepts.length);
});

test("a project built but not online yet is labelled as in progress", () => {
  renderPage();
  const wip = projects.filter((x) => x.status === "wip");
  expect(screen.getAllByText("In progress")).toHaveLength(wip.length);
  expect(within(cardOf(nameOf(wip[0]))).getByText("In progress")).toBeInTheDocument();
});

test("the address can ask for one field, or for the projects with a demo", () => {
  const { unmount } = renderPage("/project?cat=ml");
  expect(names()).toEqual(projects.filter((p) => p.category === "ml").map(nameOf));
  expect(screen.getByRole("button", { name: /^ML and data/ })).toHaveAttribute("aria-pressed", "true");
  unmount();
  renderPage("/project?demo=1");
  expect(names()).toEqual(projects.filter((p) => p.demoLink).map(nameOf));
});

test("choosing a field filters the list, and the two filters combine", () => {
  renderPage();
  fireEvent.click(screen.getByRole("button", { name: /^Agents and LLM/ }));
  expect(names()).toEqual(projects.filter((p) => p.category === "agentic").map(nameOf));
  fireEvent.click(screen.getByRole("button", { name: /^With a demo/ }));
  expect(names()).toEqual(projects.filter((p) => p.category === "agentic" && p.demoLink).map(nameOf));
  fireEvent.click(screen.getByRole("button", { name: /^All/ }));
  expect(names()).toEqual(projects.filter((p) => p.demoLink).map(nameOf));
});

test("an unknown field in the address shows everything", () => {
  renderPage("/project?cat=nope");
  expect(names()).toHaveLength(projects.length);
});

test("a link to one entry shows the whole list with that entry unfolded", () => {
  renderPage("/project?cat=web#p-xai-graph");
  expect(names()).toHaveLength(projects.length);
  const target = projects.find((p) => p.id === "xai-graph");
  expect(within(cardOf(nameOf(target))).getByRole("group")).toHaveAttribute("open");
  expect(within(cardOf(nameOf(projects[0]))).getByRole("group")).not.toHaveAttribute("open");
});

test("a picture is shown only for the projects that have a capture or a figure", () => {
  renderPage();
  const shown = projects.map((project) => [project.id, within(cardOf(nameOf(project))).queryAllByRole("img").length]);
  expect(shown).toEqual(projects.map((project) => [project.id, project.imgPath ? 1 : 0]));
});

test("each picture is named after its project", () => {
  renderPage();
  projects
    .filter((project) => project.imgPath)
    .forEach((project) => {
      expect(within(cardOf(nameOf(project))).getByRole("img")).toHaveAccessibleName(`${nameOf(project)}, preview`);
    });
});

test("the filters show how many projects each one keeps", () => {
  renderPage();
  expect(screen.getByRole("button", { name: /^All/ })).toHaveTextContent(String(projects.length));
  expect(screen.getByRole("button", { name: /^With a demo/ })).toHaveTextContent(String(projects.filter((p) => p.demoLink).length));
  expect(screen.getByRole("status")).toHaveTextContent(`${projects.length} projects`);
});
