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

/*
 * Gemini thinks before answering and its thinking counts against max_tokens: left on, it spent
 * the whole budget (320 tokens at the time) and the answer was cut off. The value that turns it off differs by
 * model (measured on 2026-12-14): "none" for gemini-3.5-flash-lite, "minimal" for gemini-3.5-flash.
 */
function reasoningOff(model) {
  return /lite/.test(model) ? "none" : "minimal";
}

/* Returns { provider, model, client, extra } or null when no key is configured. */
function createAssistantModel(env = process.env) {
  if (env.VERTEX_API_KEY && env.VERTEX_PROJECT) {
    const location = env.VERTEX_LOCATION || "global";
    // Flash rather than Flash-Lite: in a test on 2026-12-14 Flash-Lite answered an English
    // question in French; the visitors are recruiters, the volume is small.
    const model = env.GEMINI_MODEL || "gemini-3.5-flash";
    return {
      provider: "vertex",
      model: `google/${model}`,
      client: new OpenAI({
        apiKey: "vertex-express",
        baseURL: vertexBaseURL(env.VERTEX_PROJECT, location),
        defaultHeaders: { "x-goog-api-key": env.VERTEX_API_KEY },
        ...LIMITS,
      }),
      extra: { reasoning_effort: env.GEMINI_REASONING || reasoningOff(model) },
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

module.exports = { createAssistantModel, vertexBaseURL, reasoningOff };
