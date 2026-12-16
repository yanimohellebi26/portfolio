import { render, screen } from "@testing-library/react";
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
