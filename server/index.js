"use strict";

/* The site assistant on a local machine. The rules are in shared/chat.js, shared with api/chat.js. */
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { createAssistantModel } = require("../shared/llm");
const { createChat, LIMITS, ERRORS } = require("../shared/chat");

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;
const allowedOrigin = process.env.CLIENT_ORIGIN || null;

const assistant = createAssistantModel();
if (!assistant) {
  console.warn(
    "[chatbot] No model key. Set VERTEX_API_KEY and VERTEX_PROJECT (Gemini) or OPENAI_API_KEY in .env to enable AI responses."
  );
}
const chat = createChat({ createModel: () => assistant });

app.use(cors(allowedOrigin ? { origin: allowedOrigin, credentials: false } : undefined));
app.use(express.json({ limit: LIMITS.body }));

app.all("/api/chat", async (req, res) => {
  const answer = await chat({ method: req.method, ip: req.ip, body: req.body });
  res.set(answer.headers).status(answer.status).json(answer.body);
});

// A body that Express refused to read: too large, or not JSON.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const tooLarge = error.status === 413;
  return res.status(tooLarge ? 413 : 400).json({ error: tooLarge ? ERRORS.tooLarge : ERRORS.body });
});

app.listen(port, () => {
  console.log(`[chatbot] Serveur IA prêt sur http://localhost:${port}`);
});
