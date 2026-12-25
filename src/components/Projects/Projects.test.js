import { videos } from "../../data/videos";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import Projects from "./Projects";
import ProjectCard from "./ProjectCards";
import { pageOf, projects } from "../../data/projects";
import { demoLabel, projectName, projectText } from "../../data/projectText";

const renderPage = (address = "/project") =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <Projects />
    </MemoryRouter>,
  );

// The entry a name stands in. Reading every role of a page of 35 entries is slow, so it is found by its text.
// eslint-disable-next-line testing-library/no-node-access
const cardOf = (name) => screen.getByText(name, { selector: "h3 .marker, h4 .marker" }).closest("article");
// On the page, the groups are level 3 headings and the project names level 4.
const names = () => screen.getAllByRole("heading", { level: 4 }).map((h) => h.textContent);
const nameOf = (project) => projectName(project, "en");
// The page's order: the projects that have their own page first, then the active projects, then
// the earlier undergraduate work and mock-ups (folded when the list is complete).
const inPageOrder = (list) => [...list.filter((p) => pageOf(p)), ...list.filter((p) => !pageOf(p) && !p.earlier), ...list.filter((p) => !pageOf(p) && p.earlier)];
const withDetails = projects.find((p) => !pageOf(p) && !p.earlier && projectText(p, "en").details.length > 0);
// A line of the parts list: its name is the button that unfolds the description under it.
const foldOf = (project) => within(cardOf(nameOf(project))).getByRole("button", { name: nameOf(project) });

test("lists every project by name, the ones with a page first, AI work first in each group", () => {
  renderPage();
  expect(names()).toEqual(inPageOrder(projects).map(nameOf));
  expect(screen.getByRole("status")).toHaveTextContent(`${projects.length} projects`);
  expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["With a detailed page", "The other projects"]);
  const earlierCount = projects.filter((p) => !pageOf(p) && p.earlier).length;
  expect(screen.getByText(`Earlier university work and mock-ups (${earlierCount})`)).toBeInTheDocument();
});

test("a project that has its own page leads to it by its name, its picture and a link, and unfolds nothing in the list", () => {
  renderPage();
  const studied = projects.filter((p) => pageOf(p));
  expect(studied.length).toBeGreaterThan(0);
  for (const p of studied) {
    const card = cardOf(nameOf(p));
    const toPage = within(card)
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === `/project/${p.id}`);
    expect(toPage.map((a) => a.textContent)).toEqual(expect.arrayContaining([nameOf(p), `How it works, ${nameOf(p)}`]));
    expect(within(card).queryByRole("group")).toBeNull();
    expect(within(card).queryByRole("button", { expanded: false })).toBeNull();
  }
});

test("a project without a page is a numbered line: what it is, its result, and its description folded", () => {
  renderPage();
  const lines = inPageOrder(projects).filter((p) => !pageOf(p));
  lines.forEach((p, index) => {
    const line = cardOf(nameOf(p));
    const text = projectText(p, "en");
    const fold = foldOf(p);
    expect(within(line).getByText(String(index + 1))).toBeInTheDocument();
    expect(within(line).getByText(text.tagline)).toBeInTheDocument();
    expect(fold).toHaveAttribute("aria-expanded", "false");
    // The button names the block it unfolds, and that block holds the complete list of technologies.
    const details = within(line).getByText(`Technologies: ${text.stack.join(", ")}`);
    expect(details).not.toBeVisible();
    fireEvent.click(fold);
    expect(fold).toHaveAttribute("aria-expanded", "true");
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.getElementById(fold.getAttribute("aria-controls"))).toContainElement(details);
    fireEvent.click(fold);
  });
});

test("a line keeps its number when the list is filtered", () => {
  const { unmount } = renderPage();
  const p = inPageOrder(projects).filter((x) => !pageOf(x) && x.category === "web")[0];
  // eslint-disable-next-line testing-library/no-node-access
  const mark = () => cardOf(nameOf(p)).querySelector(".part-mark").textContent;
  const before = mark();
  unmount();
  renderPage("/project?cat=web");
  expect(mark()).toBe(before);
});

test("a long list of technologies is cut in the list and complete in the details", () => {
  const stack = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
  render(<ProjectCard title="Wide" description={`One sentence.\n\n**Tech stack:** ${stack.join(", ")}`} />);
  const card = cardOf("Wide");
  expect(within(card).getByText("A, B, C, D, E, F, and 3 more")).toBeInTheDocument();
  expect(within(card).getByRole("group")).toHaveTextContent(`All technologies: ${stack.join(", ")}`);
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

test("every grouped entry of the site shows all its repositories, or the main one when its page gives the others", () => {
  renderPage();
  for (const p of projects.filter((x) => x.repos)) {
    const card = cardOf(nameOf(p));
    const repos = pageOf(p) ? p.repos.slice(0, 1) : p.repos;
    const publicCount = repos.filter((r) => r.ghLink).length;
    expect(within(card).queryAllByRole("link", { name: /^Code: / })).toHaveLength(publicCount);
    for (const repo of repos.filter((r) => r.privateRepo)) {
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

test("the button of a demo says what to do there, and for which project", () => {
  renderPage();
  for (const p of projects.filter((x) => x.demoLink)) {
    const link = within(cardOf(nameOf(p)))
      .getAllByRole("link")
      .find((a) => a.getAttribute("href") === (p.demoLinkEn || p.demoLink));
    expect(link).toHaveTextContent(`${demoLabel(p).en}, ${nameOf(p)}`);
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
  // There may be none: every built project can be online.
  expect(screen.queryAllByText("In progress")).toHaveLength(wip.length);
  wip.forEach((x) => expect(within(cardOf(nameOf(x))).getByText("In progress")).toBeInTheDocument());
});

test("the address can ask for one field, or for the projects with a demo", () => {
  const { unmount } = renderPage("/project?cat=ml");
  expect(names()).toEqual(inPageOrder(projects.filter((p) => p.category === "ml")).map(nameOf));
  expect(screen.getByRole("button", { name: /^ML and data/ })).toHaveAttribute("aria-pressed", "true");
  unmount();
  renderPage("/project?demo=1");
  expect(names()).toEqual(inPageOrder(projects.filter((p) => p.demoLink)).map(nameOf));
});

test("choosing a field filters the list, and the two filters combine", () => {
  renderPage();
  fireEvent.click(screen.getByRole("button", { name: /^Agents and LLM/ }));
  expect(names()).toEqual(inPageOrder(projects.filter((p) => p.category === "agentic")).map(nameOf));
  expect(screen.getByRole("status")).toHaveTextContent(/^\d+ projects, Agents and LLM$/);
  fireEvent.click(screen.getByRole("button", { name: /^With a demo/ }));
  expect(names()).toEqual(inPageOrder(projects.filter((p) => p.category === "agentic" && p.demoLink)).map(nameOf));
  expect(screen.getByRole("status")).toHaveTextContent(/^\d+ projects?, Agents and LLM, with a demo$/);
  fireEvent.click(screen.getByRole("button", { name: /^All/ }));
  expect(names()).toEqual(inPageOrder(projects.filter((p) => p.demoLink)).map(nameOf));
});

test("with a single group on screen, its name is not shown", () => {
  const only = projects.find((p) => projects.filter((x) => x.category === p.category).every((x) => !pageOf(x)));
  renderPage(`/project?cat=${only.category}`);
  const groups = screen.getAllByRole("heading", { level: 3 });
  expect(groups).toHaveLength(1);
  expect(groups[0]).toHaveClass("sr-only");
});

test("an unknown field in the address shows everything", () => {
  renderPage("/project?cat=nope");
  expect(names()).toHaveLength(projects.length);
});

test("a link to one entry shows the whole list with that entry marked and unfolded", () => {
  renderPage(`/project?cat=web#p-${withDetails.id}`);
  expect(names()).toHaveLength(projects.length);
  expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "true");
  // One entry of the list carries the mark, and it is the one the link names.
  const marked = screen.getAllByRole("listitem").filter((item) => item.classList.contains("entry-current"));
  expect(marked).toHaveLength(1);
  expect(within(marked[0]).getByRole("heading", { name: nameOf(withDetails) })).toBeInTheDocument();
  const other = projects.find((p) => p !== withDetails && !pageOf(p) && projectText(p, "en").details.length > 0);
  expect(foldOf(other)).toHaveAttribute("aria-expanded", "false");
});

test("details unfolded by the visitor are still open when the list is shown again", () => {
  const { unmount } = renderPage();
  fireEvent.click(foldOf(withDetails));
  unmount();
  renderPage();
  expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(foldOf(withDetails));
});

test("a picture without a page of its own opens larger, and closes again", () => {
  // Every pictured project has a recording at the moment: a card without one is made here.
  const name = "Chart";
  render(<ProjectCard title={`${name} — A still picture`} description={"One chart.\n\n**Tech stack:** Python"} imgPath="chart.webp" imgSize={[800, 500]} />);
  const card = cardOf(name);
  fireEvent.click(within(card).getByRole("button", { name: `Enlarge the picture: ${name}, preview` }));
  const dialog = screen.getByRole("dialog", { name: `${name}, preview` });
  expect(within(dialog).getByRole("img")).toHaveAttribute("src", "chart.webp");
  fireEvent.click(within(dialog).getByRole("button", { name: "Close the picture" }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("enlarging a card's picture plays its recording larger, from its picture", () => {
  renderPage();
  const p = projects.find((x) => x.clip && !x.clip.live && !pageOf(x));
  const enlarge = within(cardOf(nameOf(p))).getByRole("button", { name: `Enlarge the picture: ${nameOf(p)}, preview` });
  expect(enlarge).toHaveAccessibleDescription(`The larger view plays the demo. ${p.clip.shows.en}`);
  fireEvent.click(enlarge);
  const video = within(screen.getByRole("dialog")).getByLabelText(`Demo: ${nameOf(p)}`);
  expect(video).toHaveAttribute("poster", p.imgPath);
  expect(video).toHaveAttribute("controls");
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

const moving = projects.filter((p) => p.clip && pageOf(p));
const mp4Of = (p) => `<source src="${p.clip.mp4}" type="video/mp4">`;
const playName = (p) => `Play the demo, ${p.clip.seconds} s: ${nameOf(p)}`;
// jsdom plays nothing: the test says when the first image of the clip is on screen. The clip is
// hidden from assistive technology, so no role or name leads to it.
// eslint-disable-next-line testing-library/no-node-access
const firstImage = (card) => fireEvent.playing(card.querySelector("video"));
const pictureLink = (card) =>
  within(card)
    .getAllByRole("link")
    .find((a) => within(a).queryByRole("img"));

test("a demo clip is fetched only when asked for: its button plays it over the picture, then stops it", () => {
  renderPage();
  const [p] = moving;
  const card = cardOf(nameOf(p));
  expect(card).not.toContainHTML(mp4Of(p));
  const play = within(card).getByRole("button", { name: playName(p) });
  expect(play).toHaveTextContent(`${p.clip.seconds} s`);
  // What the recording shows is said in words, for a visitor who cannot see it or hear anything in it.
  expect(play).toHaveAccessibleDescription(`Silent video, ${p.clip.seconds} seconds long. ${p.clip.shows.en}`);
  fireEvent.click(play);
  // Inside the picture's link, which still leads to the project's page; MP4 first, WebM as the other choice.
  expect(pictureLink(card)).toContainHTML(`${mp4Of(p)}<source src="${p.clip.webm}" type="video/webm">`);
  expect(pictureLink(card)).toHaveAttribute("href", `/project/${p.id}`);
  // While the file comes, the button says so, and a click on it gives up.
  const loading = within(card).getByRole("button", { name: `Stop loading the demo: ${nameOf(p)}` });
  expect(loading).toHaveTextContent("Loading");
  expect(loading).toHaveAttribute("aria-busy", "true");
  firstImage(card);
  expect(within(card).getByRole("button", { name: `Stop the demo: ${nameOf(p)}` })).toHaveTextContent("Stop");
  fireEvent.click(within(card).getByRole("button", { name: `Stop the demo: ${nameOf(p)}` }));
  expect(card).not.toContainHTML(mp4Of(p));
  expect(within(card).getByRole("button", { name: playName(p) })).toBeInTheDocument();
});

test("starting a second clip stops the first", () => {
  renderPage();
  const [first, second] = moving;
  fireEvent.click(within(cardOf(nameOf(first))).getByRole("button", { name: /^Play the demo/ }));
  fireEvent.click(within(cardOf(nameOf(second))).getByRole("button", { name: /^Play the demo/ }));
  expect(cardOf(nameOf(first))).not.toContainHTML(mp4Of(first));
  expect(cardOf(nameOf(second))).toContainHTML(mp4Of(second));
});

test("a project whose work cannot run online plays a demo drawn in the page, its code fetched the first time it plays", async () => {
  // jsdom draws nothing: here the canvas takes every stroke and keeps none.
  const getContext = HTMLCanvasElement.prototype.getContext;
  const strokes = { setTransform() {}, clearRect() {}, fillRect() {}, beginPath() {}, rect() {}, fill() {} };
  HTMLCanvasElement.prototype.getContext = () => strokes;
  try {
    // No card plays one at the moment: a card that would is made here.
    const clip = { live: "house", seconds: 8, shows: { en: "A synthetic house turns as a raw point cloud, then each point takes the colour of its part.", fr: "Une maison tourne en nuage de points, puis chaque point prend la couleur de sa partie." } };
    const name = "Houses";
    render(<ProjectCard title={`${name} — A drawn demo`} description={"One house.\n\n**Tech stack:** Python, Blender"} imgPath="house.webp" imgSize={[800, 440]} imgFit="figure" clip={clip} />);
    const card = cardOf(name);
    const playLabel = `Play the demo, ${clip.seconds} s: ${name}`;
    const play = within(card).getByRole("button", { name: playLabel });
    expect(play).toHaveTextContent(`${clip.seconds} s`);
    expect(play).toHaveAccessibleDescription(`Silent animation, ${clip.seconds} seconds long. ${clip.shows.en}`);
    fireEvent.click(play);
    // Its first image drawn, the button stops it; nothing was recorded, so there is no video.
    const stop = await within(card).findByRole("button", { name: `Stop the demo: ${name}` });
    // eslint-disable-next-line testing-library/no-node-access
    expect(card.querySelector("canvas.clip[data-shown]")).toHaveAttribute("aria-hidden", "true");
    // eslint-disable-next-line testing-library/no-node-access
    expect(card.querySelector("video")).toBeNull();
    // The picture still opens larger.
    expect(within(card).getByRole("button", { name: /^Enlarge the picture/ })).toBeInTheDocument();
    fireEvent.click(stop);
    // eslint-disable-next-line testing-library/no-node-access
    expect(card.querySelector("canvas")).toBeNull();
    expect(within(card).getByRole("button", { name: playLabel })).toBeInTheDocument();
  } finally {
    HTMLCanvasElement.prototype.getContext = getContext;
  }
});

describe("a mouse resting on a project", () => {
  const original = window.matchMedia;
  const answer = (yes) => (query) => ({ matches: yes(query), media: query, addEventListener() {}, removeEventListener() {} });
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.useRealTimers();
    window.matchMedia = original;
  });
  const rest = (card, ms = 300) => {
    fireEvent.mouseEnter(card);
    act(() => {
      jest.advanceTimersByTime(ms);
    });
  };

  test("plays the clip after a moment, and leaving stops it", () => {
    window.matchMedia = answer((query) => query.includes("hover: hover"));
    renderPage();
    const [p] = moving;
    const card = cardOf(nameOf(p));
    // Crossing the entry is not resting on it.
    rest(card, 50);
    expect(card).not.toContainHTML(mp4Of(p));
    rest(card);
    expect(card).toContainHTML(mp4Of(p));
    fireEvent.mouseLeave(card);
    expect(card).not.toContainHTML(mp4Of(p));
  });

  test("only previews: the button still says play, and a click on it keeps the clip playing after the mouse leaves", () => {
    window.matchMedia = answer((query) => query.includes("hover: hover"));
    renderPage();
    const [p] = moving;
    const card = cardOf(nameOf(p));
    rest(card);
    expect(card).toContainHTML(mp4Of(p));
    firstImage(card);
    fireEvent.click(within(card).getByRole("button", { name: playName(p) }));
    expect(within(card).getByRole("button", { name: `Stop the demo: ${nameOf(p)}` })).toBeInTheDocument();
    fireEvent.mouseLeave(card);
    expect(card).toContainHTML(mp4Of(p));
  });

  test("does not take over a clip started from the button a moment before", () => {
    window.matchMedia = answer((query) => query.includes("hover: hover"));
    renderPage();
    const [p] = moving;
    const card = cardOf(nameOf(p));
    // The pointer arrives on the entry and clicks the button before the clip has started on its own.
    fireEvent.mouseEnter(card);
    fireEvent.click(within(card).getByRole("button", { name: /^Play the demo/ }));
    act(() => {
      jest.advanceTimersByTime(300);
    });
    fireEvent.mouseLeave(card);
    expect(card).toContainHTML(mp4Of(p));
  });

  test("starts nothing for a visitor who asked for less motion, or on a screen without a mouse", () => {
    window.matchMedia = answer(() => true);
    renderPage();
    const [p] = moving;
    rest(cardOf(nameOf(p)));
    expect(cardOf(nameOf(p))).not.toContainHTML(mp4Of(p));
    window.matchMedia = answer(() => false);
    rest(cardOf(nameOf(p)));
    expect(cardOf(nameOf(p))).not.toContainHTML(mp4Of(p));
    // The button is still there for them.
    expect(within(cardOf(nameOf(p))).getByRole("button", { name: /^Play the demo/ })).toBeInTheDocument();
  });
});

test("a clip started with the button keeps playing when the mouse leaves", () => {
  renderPage();
  const [p] = moving;
  const card = cardOf(nameOf(p));
  fireEvent.click(within(card).getByRole("button", { name: /^Play the demo/ }));
  fireEvent.mouseLeave(within(card).getByRole("img"));
  expect(card).toContainHTML(mp4Of(p));
});

describe("under a mouse, a whole entry is the target of what it opens", () => {
  const original = window.matchMedia;
  const pointer = (resting) => (query) => ({ matches: resting, media: query, addEventListener() {}, removeEventListener() {} });
  beforeEach(() => {
    window.matchMedia = pointer(true);
  });
  afterEach(() => {
    window.matchMedia = original;
    jest.restoreAllMocks();
  });

  const Where = () => <output aria-label="address">{useLocation().pathname}</output>;
  const renderList = () =>
    render(
      <MemoryRouter initialEntries={["/project"]}>
        <Projects />
        <Where />
      </MemoryRouter>,
    );
  const address = () => screen.getByRole("status", { name: "address" }).textContent;
  const paged = projects.find((p) => pageOf(p));
  // A click beside the name: on the entry, and on none of its controls.
  const beside = (project) => within(cardOf(nameOf(project))).getByRole("heading", { name: nameOf(project) });

  test("an entry that has a page opens it", () => {
    renderList();
    fireEvent.click(beside(paged));
    expect(address()).toBe(pageOf(paged));
  });

  test("with a modifier key the page opens beside the list", () => {
    const opened = jest.spyOn(window, "open").mockImplementation(() => null);
    renderList();
    fireEvent.click(beside(paged), { ctrlKey: true });
    expect(opened).toHaveBeenCalledWith(expect.stringMatching(new RegExp(`${pageOf(paged)}$`)), "_blank", "noopener");
    expect(address()).toBe("/project");
  });

  test("an entry without a page folds and unfolds its details, and a click in the unfolded text leaves them open", () => {
    renderList();
    expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(beside(withDetails));
    expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(within(cardOf(nameOf(withDetails))).getByText(/^Technologies: /));
    expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(beside(withDetails));
    expect(foldOf(withDetails)).toHaveAttribute("aria-expanded", "false");
    expect(address()).toBe("/project");
  });

  test("a control inside the entry does its own job only", () => {
    renderList();
    const [p] = moving;
    fireEvent.click(within(cardOf(nameOf(p))).getByRole("button", { name: /^Play the demo/ }));
    expect(cardOf(nameOf(p))).toContainHTML(mp4Of(p));
    expect(address()).toBe("/project");
  });

  test("selecting text is not a click on the entry: neither a drag over some words nor a double click", () => {
    renderList();
    fireEvent.click(beside(paged), { detail: 2 });
    expect(address()).toBe("/project");
    jest.spyOn(window, "getSelection").mockReturnValue({ toString: () => "selected words" });
    fireEvent.click(beside(paged));
    expect(address()).toBe("/project");
  });

  test("without a mouse the entry is not a target, its links are", () => {
    window.matchMedia = pointer(false);
    renderList();
    fireEvent.click(beside(paged));
    expect(address()).toBe("/project");
    window.matchMedia = undefined;
    fireEvent.click(beside(paged));
    expect(address()).toBe("/project");
    fireEvent.click(within(cardOf(nameOf(paged))).getByRole("link", { name: nameOf(paged) }));
    expect(address()).toBe(pageOf(paged));
  });

  test("an entry rises only when it opens something, and the link it follows is marked", () => {
    renderList();
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(projects.length);
    cards.forEach((card) => {
      const follows = within(card)
        .queryAllByRole("link")
        .filter((link) => link.hasAttribute("data-main"));
      const folds = within(card).queryAllByRole("button", { expanded: false });
      expect(follows.length + folds.length).toBe(1);
      // A line of the parts list gives way like a row, an entry with a page like a sheet.
      expect(card).toHaveClass(follows.length ? "lift" : "lift-row");
    });
    expect(within(cardOf(nameOf(paged))).getByRole("link", { name: nameOf(paged) })).toHaveAttribute("data-main");
  });
});

test("an entry with nothing to open stays flat", () => {
  render(<ProjectCard title="Short" description="One sentence." />);
  expect(screen.getByRole("article")).not.toHaveClass("lift");
});

describe("the video of a project", () => {
  const known = videos.serie;
  afterEach(() => {
    videos.serie = known;
  });
  const openVideo = () => {
    renderPage();
    const card = cardOf(nameOf(projects.find((p) => p.id === "serie")));
    expect(screen.queryByTitle(/^Video: /)).toBeNull();
    fireEvent.click(within(card).getByRole("button", { name: /^Video \(40 s\)/ }));
    return card;
  };

  test("opens over the page from YouTube, without its cookies, and only when asked", () => {
    videos.serie = { ...known, youtube: "abcdefghijk" };
    const card = openVideo();
    expect(screen.getByTitle(/^Video: /)).toHaveAttribute("src", expect.stringContaining("https://www.youtube-nocookie.com/embed/abcdefghijk?"));
    expect(within(card).getByRole("link", { name: "Open on YouTube" })).toHaveAttribute("href", "https://www.youtube.com/shorts/abcdefghijk");
    fireEvent.click(within(card).getByRole("button", { name: "Close the video" }));
    expect(screen.queryByTitle(/^Video: /)).toBeNull();
  });

  test("plays from its own file while it is not on YouTube", () => {
    videos.serie = { file: "serie", seconds: 40 };
    const card = openVideo();
    expect(within(card).getByLabelText(/^Video: /, { selector: "video" })).toHaveAttribute("src", expect.stringMatching(/\/serie\.mp4$/));
    expect(within(card).queryByRole("link", { name: "Open on YouTube" })).toBeNull();
  });
});
