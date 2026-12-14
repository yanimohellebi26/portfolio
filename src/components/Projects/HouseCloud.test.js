import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Projects from "./Projects";
import { projects } from "../../data/projects";
import { projectName } from "../../data/projectText";

// The demo's code cannot be had: offline, or the site has changed since the page was opened.
jest.mock("./HouseCloud", () => ({
  __esModule: true,
  default: () => {
    throw new Error("The demo's code could not be fetched.");
  },
}));

test("a drawn demo that cannot come leaves the picture as it was, and the page with it", async () => {
  // React reports the error it caught; the test only needs the page to stand.
  const report = jest.spyOn(console, "error").mockImplementation(() => {});
  try {
    render(
      <MemoryRouter initialEntries={["/project"]}>
        <Projects />
      </MemoryRouter>,
    );
    const p = projects.find((project) => project.clip?.live);
    const name = projectName(p, "en");
    const card = screen.getAllByRole("article").find((article) => within(article).queryByRole("heading", { name }));
    fireEvent.click(within(card).getByRole("button", { name: /^Play the demo/ }));
    // The button goes, since there is nothing to play; the picture and the rest of the page stay.
    await screen.findByRole("heading", { level: 1 });
    expect(await within(card).findByRole("button", { name: /^Enlarge the picture/ })).toBeInTheDocument();
    expect(within(card).queryByRole("button", { name: /demo/ })).toBeNull();
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  } finally {
    report.mockRestore();
  }
});
