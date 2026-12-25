import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SITE_URL } from "../../data/profile";
import { Formatted } from "./Chatbot";

test("an answer shows the model's bold, italic and inline code passages cleanly", () => {
  render(
    <p data-testid="answer">
      <Formatted text={"His research covers *WhyPath*, **Hémicycle 12** and `/v1/chat/completions`.\nA product: 2 * 3 = 6."} language="en" />
    </p>,
  );
  expect(screen.getByText("WhyPath").tagName).toBe("EM");
  expect(screen.getByText("Hémicycle 12").tagName).toBe("STRONG");
  expect(screen.getByText("/v1/chat/completions").tagName).toBe("CODE");
  const answer = screen.getByTestId("answer");
  expect(answer).not.toHaveTextContent(/\*WhyPath|\*\*|`/);
  // A lone asterisk between spaces is not emphasis.
  expect(answer).toHaveTextContent("2 * 3 = 6.");
});

test("lists, titles and links written in Markdown are shown as such", () => {
  const onNavigate = jest.fn();
  render(
    <MemoryRouter>
      <div data-testid="answer">
        <Formatted
          text={`### Projets\n*   **Hémicycle 12** : [la démo](https://hemicycle-12.vercel.app)\n    - *WhyPath*\n\n1. [Recherche](${SITE_URL}/research)\n2. deux\n[non](file:///x)`}
          language="fr"
          onNavigate={onNavigate}
        />
      </div>
    </MemoryRouter>,
  );
  const answer = screen.getByTestId("answer");
  expect(screen.getAllByRole("list")).toHaveLength(2);
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  expect(screen.getByRole("link", { name: "la démo" })).toHaveAttribute("href", "https://hemicycle-12.vercel.app");
  expect(screen.getByRole("link", { name: "Recherche" })).toHaveAttribute("href", "/research");
  expect(screen.getAllByRole("link")).toHaveLength(2);
  expect(answer).not.toHaveTextContent(/[*#[\]]/);
});
