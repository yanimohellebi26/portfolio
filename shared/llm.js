/*
 * Language model behind the site assistant (api/chat.js in production, server/index.js locally).
 *
 * Gemini through Vertex AI when VERTEX_API_KEY and VERTEX_PROJECT are set: Vertex exposes an
 * OpenAI-compatible endpoint, so the same client and the same request work for both providers.
 * In Vertex express mode the API key goes in the x-goog-api-key header; the Bearer token the
 * OpenAI client always sends is ignored. Without those variables, OpenAI with OPENAI_API_KEY.
 * The key stays on the server: none of these variables has the REACT_APP_ prefix that would
 * put it in the browser bundle.
 */
const OpenAI = require("openai");

/* A visitor waits at most about 30 s: one retry, 15 s per attempt (the SDK default is 10 min). */
const LIMITS = { timeout: 15000, maxRetries: 1 };

function vertexBaseURL(project, location) {
  const host = location === "global" ? "aiplatform.googleapis.com" : `${location}-aiplatform.googleapis.com`;
  return `https://${host}/v1/projects/${project}/locations/${location}/endpoints/openapi`;
}

/* Returns { provider, model, client, extra } or null when no key is configured. */
function createAssistantModel(env = process.env) {
  if (env.VERTEX_API_KEY && env.VERTEX_PROJECT) {
    const location = env.VERTEX_LOCATION || "global";
    return {
      provider: "vertex",
      model: `google/${env.GEMINI_MODEL || "gemini-3.5-flash"}`,
      client: new OpenAI({
        apiKey: "vertex-express",
        baseURL: vertexBaseURL(env.VERTEX_PROJECT, location),
        defaultHeaders: { "x-goog-api-key": env.VERTEX_API_KEY },
        ...LIMITS,
      }),
      // Gemini thinks before answering and its thinking counts against max_tokens: with "low" it
      // spent the whole 320-token budget thinking and the answer was cut off. "minimal" skips it
      // (2.5 to 7 s per answer in a test on 2026-12-14).
      extra: { reasoning_effort: "minimal" },
    };
  }
  const apiKey = env.OPENAI_API_KEY || env.openIAapi;
  if (apiKey) {
    return {
      provider: "openai",
      model: env.OPENAI_MODEL || "gpt-4o-mini",
      client: new OpenAI({ apiKey, ...LIMITS }),
      extra: {},
    };
  }
  return null;
}

module.exports = { createAssistantModel, vertexBaseURL };
