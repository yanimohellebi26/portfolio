import { render, screen } from "@testing-library/react";
import { Formatted } from "./Chatbot";

test("an answer shows the model's bold and italic passages as such, never as asterisks", () => {
  render(
    <p data-testid="answer">
      <Formatted text={"His research covers *WhyPath* and **Hémicycle 12**.\nA product: 2 * 3 = 6."} language="en" />
    </p>,
  );
  expect(screen.getByText("WhyPath").tagName).toBe("EM");
  expect(screen.getByText("Hémicycle 12").tagName).toBe("STRONG");
  const answer = screen.getByTestId("answer");
  expect(answer).not.toHaveTextContent(/\*WhyPath|\*\*/);
  // A lone asterisk between spaces is not emphasis.
  expect(answer).toHaveTextContent("2 * 3 = 6.");
});
