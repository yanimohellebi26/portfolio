"use strict";

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { createAssistantModel } = require("../shared/llm");
const rateLimit = require("express-rate-limit");
const SYSTEM_PROMPT = require("../shared/systemPrompt");

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;
const allowedOrigin = process.env.CLIENT_ORIGIN || null;

const MAX_MESSAGE_LENGTH = 500;

const assistant = createAssistantModel();
if (!assistant) {
  console.warn(
    "[chatbot] No model key. Set VERTEX_API_KEY and VERTEX_PROJECT (Gemini) or OPENAI_API_KEY in .env to enable AI responses."
  );
}

app.use(
  cors(
    allowedOrigin
      ? {
          origin: allowedOrigin,
          credentials: false
        }
      : undefined
  )
);
app.use(express.json({ limit: "1mb" }));

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Trop de requêtes. Réessayez dans une minute." }
});

const normalizeHistory = (history = []) => {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .slice(-10)
    .map((entry) => {
      const role = entry.sender === "bot" ? "assistant" : "user";
      return {
        role,
        content: String(entry.text || "")
      };
    })
    .filter((item) => item.content.trim().length > 0);
};

app.post("/api/chat", chatLimiter, async (req, res) => {
  const { message, history } = req.body || {};

  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: "Le message utilisateur est requis." });
  }

  const trimmedMessage = String(message).trim();

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `Le message ne doit pas dépasser ${MAX_MESSAGE_LENGTH} caractères.`
    });
  }

  if (!assistant) {
    return res.status(503).json({
      error:
        "L'assistant est indisponible : ajoutez VERTEX_API_KEY et VERTEX_PROJECT (ou OPENAI_API_KEY) dans le fichier .env."
    });
  }

  const sanitizedHistory = normalizeHistory(history);

  try {
    const response = await assistant.client.chat.completions.create({
      model: assistant.model,
      ...assistant.extra,
      // Low temperature: the assistant reports facts, it does not improvise.
      temperature: 0.2,
      max_tokens: 320,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...sanitizedHistory,
        { role: "user", content: trimmedMessage }
      ]
    });

    const reply =
      response?.choices?.[0]?.message?.content?.trim() ||
      "Je suis désolé, je n'ai pas de réponse pour le moment.";

    return res.json({ reply });
  } catch (error) {
    console.error(`[chatbot] ${assistant.provider} error:`, error?.response?.data || error?.message || error);
    return res
      .status(502)
      .json({ error: "Impossible d'obtenir une réponse de l'assistant pour le moment." });
  }
});

app.listen(port, () => {
  console.log(`[chatbot] Serveur IA prêt sur http://localhost:${port}`);
});

