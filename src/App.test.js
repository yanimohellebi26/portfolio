import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { person } from "./data/profile";

test("the home page shows who the site is about and when he is available", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: person.name })).toBeInTheDocument();
  expect(screen.getByText(person.availabilityRow.when.en)).toBeInTheDocument();
});

test("the main pages are one click away, and the content can be reached without the menu", () => {
  render(<App />);
  const nav = screen.getByRole("navigation", { name: "Main navigation" });
  const links = within(nav).getAllByRole("link");
  expect(links.map((a) => a.getAttribute("href"))).toEqual(["/project", "/research", "/about", "/resume", "/contact"]);
  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");
});
