import { fireEvent, render, screen } from "@testing-library/react";
import { Zoomable } from "../ui";

// The demo's code cannot be had: offline, or the site has changed since the page was opened.
jest.mock("./HouseCloud", () => ({
  __esModule: true,
  default: () => {
    throw new Error("The demo's code could not be fetched.");
  },
}));

// No card plays the drawn house at the moment; a picture that would is given one here.
const clip = {
  live: "house",
  seconds: 8,
  shows: {
    en: "A synthetic house turns as a raw point cloud, then each point takes the colour of its part.",
    fr: "Une maison synthétique tourne en nuage de points brut, puis chaque point prend la couleur de sa partie.",
  },
};

test("a drawn demo that cannot come leaves the picture as it was, and the page with it", async () => {
  // React reports the error it caught; the test only needs the page to stand.
  const report = jest.spyOn(console, "error").mockImplementation(() => {});
  try {
    render(<Zoomable src="house.webp" width={800} height={440} alt="A labelled house" clip={clip} name="Houses" />);
    fireEvent.click(screen.getByRole("button", { name: /^Play the demo/ }));
    // The button goes, since there is nothing to play; the picture stays.
    expect(await screen.findByRole("button", { name: /^Enlarge the picture/ })).toBeInTheDocument();
    await screen.findByRole("img", { name: "A labelled house" });
    expect(screen.queryByRole("button", { name: /demo/ })).toBeNull();
  } finally {
    report.mockRestore();
  }
});
