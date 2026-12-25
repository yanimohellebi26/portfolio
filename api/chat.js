/* The site assistant on Vercel. The rules are in shared/chat.js, shared with the local server. */
const { createAssistantModel } = require("../shared/llm");
const { createChat } = require("../shared/chat");

const chat = createChat({ createModel: createAssistantModel });

/* Vercel parses the body when it is first read, and throws when the JSON is malformed. */
function bodyOf(req) {
  try {
    return req.body;
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  const answer = await chat({
    method: req.method,
    ip: req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket?.remoteAddress,
    size: Number(req.headers["content-length"]) || 0,
    body: bodyOf(req),
  });
  Object.entries(answer.headers).forEach(([name, value]) => res.setHeader(name, value));
  return res.status(answer.status).json(answer.body);
};
