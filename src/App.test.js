import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";
import { typo } from "./i18n";
import { SITE_URL, experience, person } from "./data/profile";
import { FEATURED_IDS, pageOf, projectHref, projects } from "./data/projects";
import { projectName } from "./data/projectText";
import { studies } from "./data/studies";

const renderAt = (address) => {
  window.history.pushState({}, "", address);
  return render(<App />);
};

afterEach(() => window.history.pushState({}, "", "/"));

test("the home page shows who the site is about and when he is available", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: person.name })).toBeInTheDocument();
  expect(screen.getByText(person.availabilityRow.when.en)).toBeInTheDocument();
});

test("the main pages are one click away, and the content can be reached without the menu", () => {
  render(<App />);
  const nav = screen.getByRole("navigation", { name: "Main navigation" });
  const links = within(nav).getAllByRole("link");
  expect(links.map((a) => a.getAttribute("href"))).toEqual(["/en/project", "/en/research", "/en/about", "/en/resume", "/en/contact"]);
  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");
});

test("the first screen leads to every page: each line of the summary is a link", () => {
  render(<App />);
  const hero = screen.getByRole("region", { name: person.name });
  const targets = within(hero)
    .getAllByRole("link")
    .map((a) => a.getAttribute("href"));
  expect(targets).toEqual(expect.arrayContaining(["/en/resume", "/en/contact", "/en/about", "/en/about#education", "/en/research", "/en/project"]));
  // The first selected projects are named, each a link to its own page.
  FEATURED_IDS.slice(0, 3).forEach((id) => expect(targets).toContain(`/en/project/${id}`));
});

test("the selected projects of the home page lead to their own pages", () => {
  render(<App />);
  const band = screen.getByRole("region", { name: "Selected projects" });
  FEATURED_IDS.forEach((id) => {
    const project = projects.find((p) => p.id === id);
    expect(within(band).getByRole("link", { name: projectName(project, "en") })).toHaveAttribute("href", `/en/project/${id}`);
  });
});

test("the current role comes right after the first screen, then the selected projects, each with its picture", () => {
  render(<App />);
  const band = screen.getByRole("region", { name: "Selected projects" });
  const shown = within(band)
    .getAllByRole("img")
    .map((img) => img.getAttribute("src"));
  expect(shown).toEqual(FEATURED_IDS.map((id) => projects.find((p) => p.id === id).imgPath));
  const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(headings.slice(0, 3)).toEqual(["Current role", "Selected projects", "Try it now"]);
  // The thumbnails have the small play button: the play mark and the length.
  within(band)
    .queryAllByRole("button", { name: /^Play the demo/ })
    .forEach((button) => expect(button).toHaveTextContent(/^\d+ s$/));
});

test("three apps can be tried at once: each opens its demo and leads to how it was made", () => {
  render(<App />);
  const band = screen.getByRole("region", { name: "Try it now" });
  ["lyon", "cine-agent", "serie"].forEach((id) => {
    const project = projects.find((p) => p.id === id);
    const targets = within(band)
      .getAllByRole("link", { name: new RegExp(projectName(project, "en").replace(".", "\\.")) })
      .map((link) => link.getAttribute("href"));
    expect(targets).toEqual([project.demoLinkEn || project.demoLink, projectHref(project).replace(/^/, "/en")]);
  });
});

test("the home page sums up the current role in one line per tool; its points are on the background page", () => {
  const job = experience.find((entry) => entry.current);
  const shown = (text) => typo(text.replace(/\*\*/g, ""), "en");
  const { unmount } = render(<App />);
  const band = screen.getByRole("region", { name: "Current role" });
  expect(within(band).getAllByRole("listitem").map((item) => item.textContent)).toEqual(job.brief.map((line) => shown(line.en)));
  expect(within(band).getByRole("link", { name: "Full background" })).toHaveAttribute("href", "/en/about");
  // The figures of the short version are the ones of the points.
  const all = job.points.map((point) => point.en).join(" ");
  job.brief.flatMap((line) => line.en.match(/\d[\d,]*/g)).forEach((figure) => expect(all).toContain(figure));
  unmount();
  renderAt("/about");
  job.points.forEach((point) => expect(screen.getByRole("main")).toHaveTextContent(shown(point.en)));
});

test.each(Object.keys(studies))("the page of %s shows its write-up, its links and a way on", (id) => {
  renderAt(`/project/${id}`);
  const project = projects.find((p) => p.id === id);
  const study = studies[id];
  expect(screen.getByRole("heading", { level: 1, name: projectName(project, "en") })).toBeInTheDocument();
  expect(document.title).toContain(projectName(project, "en"));
  // The first paragraph of each section the write-up fills, as displayed (bold marks read, apostrophes curled).
  const page = screen.getByRole("main");
  ["question", "built", "results", "limits"]
    .flatMap((key) => (study[key] || []).slice(0, 1))
    .forEach((paragraph) => expect(page).toHaveTextContent(typo(paragraph.en.replace(/\*\*|`/g, ""), "en")));
  const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
  expect(hrefs).toEqual(expect.arrayContaining([project.demoLinkEn || project.demoLink, project.ghLink].filter(Boolean)));
  expect(screen.getByRole("navigation", { name: "Where to go next" })).toBeInTheDocument();
  screen.getAllByRole("link", { name: "All projects" }).forEach((link) => expect(link).toHaveAttribute("href", "/en/project"));
});

test("a project without a write-up has no page of its own: its address shows its entry in the list", () => {
  const plain = projects.find((p) => !pageOf(p));
  renderAt(`/project/${plain.id}`);
  expect(window.location.pathname).toBe("/en/project");
  expect(window.location.hash).toBe(`#p-${plain.id}`);
  expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
});

test("an unknown project address is a page not found", () => {
  renderAt("/project/does-not-exist");
  expect(screen.getByRole("heading", { level: 1, name: "This page does not exist" })).toBeInTheDocument();
  // The page's metadata is not reachable through the queries of Testing Library.
  // eslint-disable-next-line testing-library/no-node-access
  expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});

describe("each language has its address", () => {
  const address = () => window.location.pathname + window.location.search + window.location.hash;
  const mainLink = (name) => within(screen.getByRole("navigation", { name: /^(Navigation principale|Main navigation)$/ })).getByRole("link", { name });
  afterEach(() => window.localStorage.removeItem("portfolio-language"));

  test("a link can ask for a language, and the address then says it by itself", () => {
    window.localStorage.setItem("portfolio-language", "en");
    renderAt("/en/research?lang=fr&x=1#works");
    expect(screen.getByRole("heading", { level: 1, name: "Recherche" })).toBeInTheDocument();
    expect(address()).toBe("/research?x=1#works");
  });

  test("an English address opens in English whatever was chosen before, and does not change that choice", () => {
    window.localStorage.setItem("portfolio-language", "fr");
    renderAt("/en/research");
    expect(screen.getByRole("heading", { level: 1, name: "Research" })).toBeInTheDocument();
    expect(address()).toBe("/en/research");
    expect(window.localStorage.getItem("portfolio-language")).toBe("fr");
  });

  test("the switch rewrites the address of the same page, the links follow, and Back stays in the chosen language", async () => {
    window.localStorage.setItem("portfolio-language", "fr");
    renderAt("/project?cat=web");
    fireEvent.click(mainLink("Recherche"));
    expect(address()).toBe("/research");
    const entries = window.history.length;
    fireEvent.click(screen.getAllByRole("button", { name: /English|^EN$/ })[0]);
    expect(screen.getByRole("heading", { level: 1, name: "Research" })).toBeInTheDocument();
    expect(address()).toBe("/en/research");
    expect(window.history).toHaveLength(entries);
    expect(window.localStorage.getItem("portfolio-language")).toBe("en");
    expect(mainLink("Contact")).toHaveAttribute("href", "/en/contact");
    window.history.back();
    await screen.findByRole("heading", { level: 1, name: "Projects" });
    expect(address()).toBe("/en/project?cat=web");
  });
});

test("the site opens on its blue theme, even where the system prefers a light one", () => {
  const original = window.matchMedia;
  window.matchMedia = (query) => ({ matches: query.includes("light"), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  try {
    render(<App />);
    expect(screen.getByRole("button", { name: "Switch to the light theme" })).toBeInTheDocument();
  } finally {
    window.matchMedia = original;
  }
});

test("a page opened from a link gives its title the focus; the landing page and a way back do not", async () => {
  renderAt("/project");
  expect(screen.getByRole("heading", { level: 1 })).not.toHaveFocus();
  fireEvent.click(within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: "Research" }));
  expect(screen.getByRole("heading", { level: 1, name: "Research" })).toHaveFocus();
  window.history.back();
  await screen.findByRole("heading", { level: 1, name: "Projects" });
  expect(screen.getByRole("heading", { level: 1, name: "Projects" })).not.toHaveFocus();
});

test("a question about a project starts with its name", () => {
  const project = projects.find((p) => p.id === "verified-cypher");
  renderAt("/project/verified-cypher");
  fireEvent.click(screen.getByRole("link", { name: "Ask me about this project" }));
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(`About ${projectName(project, "en")}: `);
});

test.each([
  ["siemens", "Background"],
  ["alternance", "Background"],
  ["disponib", "Contact"],
  ["lidar", "3D Vision on Point Clouds"],
])("the search finds %s", (words, name) => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /^Search a page or project/ }));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: words } });
  expect(screen.getAllByRole("option").some((option) => option.textContent.startsWith(name))).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Close the search" }));
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
});

test("the assistant opens from the phone menu, the footer and the home page, where it has no button of its own on a phone", () => {
  render(<App />);
  const panel = () => screen.queryByRole("dialog", { name: "Site assistant" });
  const closePanel = () => fireEvent.click(screen.getByRole("button", { name: "Close the assistant" }));
  expect(panel()).not.toBeInTheDocument();

  // From the menu of a phone: the menu closes and the panel opens.
  fireEvent.click(screen.getByRole("button", { name: "Open the menu" }));
  fireEvent.click(within(screen.getByRole("banner")).getByRole("button", { name: "Ask the AI assistant" }));
  expect(panel()).toBeInTheDocument();
  expect(screen.queryByRole("navigation", { name: "Menu" })).not.toBeInTheDocument();
  closePanel();
  expect(panel()).not.toBeInTheDocument();

  // From the footer of any page.
  fireEvent.click(within(screen.getByRole("contentinfo")).getByRole("button", { name: "Site assistant" }));
  expect(panel()).toBeInTheDocument();
  closePanel();

  // From the contact band of the home page.
  fireEvent.click(within(screen.getByRole("main")).getByRole("button", { name: "The site assistant" }));
  expect(panel()).toBeInTheDocument();
});

test("an answer of the assistant that names a page of the site links to it in place", async () => {
  const page = `/en${pageOf(projects.find((p) => p.id === FEATURED_IDS[0]))}`;
  const fetchMock = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ reply: `The details are on ${SITE_URL}${page}.` }) }));
  global.fetch = fetchMock;
  render(<App />);
  fireEvent.click(within(screen.getByRole("contentinfo")).getByRole("button", { name: "Site assistant" }));
  const panel = screen.getByRole("dialog", { name: "Site assistant" });
  fireEvent.change(within(panel).getByRole("textbox"), { target: { value: "Where can I read about the first project?" } });
  fireEvent.click(within(panel).getByRole("button", { name: "Send" }));
  // A link of the site itself: no new tab, the address of the page.
  const link = await within(panel).findByRole("link", { name: `${SITE_URL.replace(/^https?:\/\/(www\.)?/, "")}${page}` });
  expect(link).toHaveAttribute("href", page);
  expect(link).not.toHaveAttribute("target");
  fireEvent.click(link);
  await waitFor(() => expect(window.location.pathname).toBe(page));
  delete global.fetch;
});

test("a project page plays the clip of its demo over its cover, and the larger view plays it in its own size", () => {
  const project = projects.find((p) => p.clip && studies[p.id]?.cover);
  const name = projectName(project, "en");
  renderAt(`/project/${project.id}`);
  const play = screen.getByRole("button", { name: `Play the demo, ${project.clip.seconds} s: ${name}` });
  expect(play).toHaveTextContent(`Play the demo(${project.clip.seconds} s)`);
  fireEvent.click(play);
  expect(screen.getByRole("button", { name: `Stop loading the demo: ${name}` })).toBeInTheDocument();
  // The cover is the first picture of the page.
  fireEvent.click(screen.getAllByRole("button", { name: /^Enlarge the picture/ })[0]);
  const dialog = screen.getByRole("dialog");
  // One recording at a time: the small one stops, the larger view plays it with the browser's controls.
  expect(screen.getByRole("button", { name: `Play the demo, ${project.clip.seconds} s: ${name}`, hidden: true })).toBeInTheDocument();
  const video = within(dialog).getByLabelText(`Demo: ${name}`);
  expect(video.tagName).toBe("VIDEO");
  expect(video).toHaveAttribute("controls");
  expect(video).toHaveAttribute("width", String(project.clip.size[0]));
  expect(video).toHaveAccessibleDescription(new RegExp(`^Silent video, ${project.clip.seconds} seconds long\\.`));
});

test("under a mouse, a research work and the block of the next page are one target each", () => {
  const original = window.matchMedia;
  window.matchMedia = (query) => ({ matches: query.includes("hover: hover"), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  try {
    renderAt("/research");
    // A work whose project has a page: a click beside its link opens that page.
    const project = projects.find((p) => pageOf(p) && screen.queryAllByRole("link").some((a) => a.hasAttribute("data-main") && a.getAttribute("href") === `/en${pageOf(p)}`));
    const link = screen.getAllByRole("link").find((a) => a.hasAttribute("data-main") && a.getAttribute("href") === `/en${pageOf(project)}`);
    // eslint-disable-next-line testing-library/no-node-access -- the list item around the link is the block.
    fireEvent.click(link.closest("li"));
    expect(window.location.pathname).toBe(`/en${pageOf(project)}`);

    // The block that names what comes next, at the foot of a page: a click on it, beside its link.
    const next = within(screen.getByRole("navigation", { name: "Where to go next" }))
      .getAllByRole("link")
      .find((a) => a.hasAttribute("data-main"));
    const target = next.getAttribute("href");
    expect(target).not.toBe(`/en${pageOf(project)}`);
    // eslint-disable-next-line testing-library/no-node-access -- the block around the link.
    fireEvent.click(next.closest(".lift"));
    expect(window.location.pathname).toBe(target);
  } finally {
    window.matchMedia = original;
  }
});

test("the home page shows his portrait, in four sizes the browser picks from", () => {
  render(<App />);
  const portrait = screen.getByRole("img", { name: `Portrait of ${person.name}` });
  expect(portrait.getAttribute("srcset").split(", ").map((candidate) => candidate.split(" ")[1])).toEqual(["288w", "384w", "576w", "768w"]);
  // Its frame is known before the file arrives, so nothing moves when it does.
  expect(portrait).toHaveAttribute("width", "768");
  expect(portrait).toHaveAttribute("height", "958");
});

describe("a light that follows the mouse over the page", () => {
  const original = window.matchMedia;
  const screenWith = ({ mouse, lessMotion = false }) => (query) => ({
    matches: query.includes("reduced-motion") ? lessMotion : mouse,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  afterEach(() => {
    window.matchMedia = original;
  });
  const lightOf = (container) =>
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access -- the light is hidden from assistive technology.
    container.querySelector(".pointer-light");
  const moveTo = (x, y) => window.dispatchEvent(new MouseEvent("pointermove", { clientX: x, clientY: y }));
  const aFrameLater = () => new Promise((done) => setTimeout(done, 60));

  test("comes on where the mouse is, and is hidden from assistive technology", async () => {
    window.matchMedia = screenWith({ mouse: true });
    const { container } = render(<App />);
    const light = lightOf(container);
    expect(light).toHaveAttribute("aria-hidden", "true");
    expect(light).not.toHaveAttribute("data-on");
    moveTo(120, 80);
    await waitFor(() => expect(light).toHaveAttribute("data-on"));
    expect(light.style.transform).toBe("translate3d(120px, 80px, 0)");
  });

  test("stays off on a screen without a mouse, and for a visitor who asked for less motion", async () => {
    for (const screenKind of [{ mouse: false }, { mouse: true, lessMotion: true }]) {
      window.matchMedia = screenWith(screenKind);
      const { container, unmount } = render(<App />);
      moveTo(120, 80);
      await aFrameLater();
      expect(lightOf(container)).not.toHaveAttribute("data-on");
      unmount();
    }
  });
});
