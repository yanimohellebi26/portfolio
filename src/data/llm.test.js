/* shared/llm.js: which model the site assistant uses, from the server's environment variables.
   The OpenAI client is replaced by a stub that keeps its options: the real one refuses to start
   in the test's browser-like environment, and the options are what this file checks. */
// A plain constructor, not jest.fn(): the CRA Jest config resets mock implementations before each test.
jest.mock("openai", () =>
  function OpenAI(options) {
    this.options = options;
  }
);

const { createAssistantModel, vertexBaseURL } = require("../../shared/llm");

test("Gemini through Vertex AI comes first, with the key in the x-goog-api-key header", () => {
  const m = createAssistantModel({ VERTEX_API_KEY: "k", VERTEX_PROJECT: "p", OPENAI_API_KEY: "o" });
  expect(m.provider).toBe("vertex");
  expect(m.model).toBe("google/gemini-3.5-flash");
  expect(m.client.options.baseURL).toBe(
    "https://aiplatform.googleapis.com/v1/projects/p/locations/global/endpoints/openapi"
  );
  expect(m.client.options.defaultHeaders).toEqual({ "x-goog-api-key": "k" });
  expect(m.client.options.maxRetries).toBe(1);
  expect(m.extra).toEqual({ reasoning_effort: "minimal" });
});

test("the reasoning setting that turns thinking off depends on the model", () => {
  expect(createAssistantModel({ VERTEX_API_KEY: "k", VERTEX_PROJECT: "p", GEMINI_MODEL: "gemini-3.5-flash-lite" }).extra)
    .toEqual({ reasoning_effort: "none" });
  expect(createAssistantModel({ VERTEX_API_KEY: "k", VERTEX_PROJECT: "p", GEMINI_REASONING: "low" }).extra)
    .toEqual({ reasoning_effort: "low" });
});

test("a regional location gets its regional host", () => {
  expect(vertexBaseURL("p", "europe-west1")).toBe(
    "https://europe-west1-aiplatform.googleapis.com/v1/projects/p/locations/europe-west1/endpoints/openapi"
  );
});

test("OpenAI is the fallback, and no key means no model", () => {
  const m = createAssistantModel({ OPENAI_API_KEY: "o" });
  expect(m.provider).toBe("openai");
  expect(m.model).toBe("gpt-4o-mini");
  expect(m.client.options.apiKey).toBe("o");
  expect(createAssistantModel({ VERTEX_API_KEY: "k" })).toBeNull(); // a key without its project is not enough
  expect(createAssistantModel({})).toBeNull();
});
