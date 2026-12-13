import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiMessageSquare, FiX } from "react-icons/fi";
import { typo, useT } from "../../i18n";
import { SUGGESTIONS, localAnswer } from "../../data/assistant";

const STORAGE_KEY = "assistant-messages-v2";
const MAX_LENGTH = 500;

const COPY = {
  open: { fr: "Poser une question", en: "Ask a question" },
  title: { fr: "Assistant du site", en: "Site assistant" },
  notice: {
    fr: "Un modèle de langage répond à partir de mon CV et de mes projets. Il peut se tromper : en cas de doute, le CV fait foi.",
    en: "A language model answers from my résumé and projects. It can be wrong: when in doubt, the résumé is the reference.",
  },
  welcome: {
    fr: "Bonjour. Je réponds aux questions sur le parcours de Yani : son poste, sa formation, sa recherche, ses projets.",
    en: "Hello. I answer questions about Yani's background: his role, education, research and projects.",
  },
  placeholder: { fr: "Votre question", en: "Your question" },
  send: { fr: "Envoyer", en: "Send" },
  close: { fr: "Fermer l'assistant", en: "Close the assistant" },
  writing: { fr: "L'assistant écrit", en: "The assistant is writing" },
  suggestions: { fr: "Exemples de questions", en: "Example questions" },
};

/** Assistant answers may hold **strong** passages and web addresses; the rest gets the site's typography. */
function Formatted({ text, language }) {
  return text.split("\n").map((line, i) => (
    // eslint-disable-next-line react/no-array-index-key
    <span key={i} className="block">
      {line.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+[^\s).,;:])/g).map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          // eslint-disable-next-line react/no-array-index-key
          return <strong key={j}>{typo(part.slice(2, -2), language)}</strong>;
        }
        if (/^https?:\/\//.test(part)) {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <a key={j} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">
              {part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            </a>
          );
        }
        return typo(part, language);
      })}
    </span>
  ));
}

function restore() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.every((m) => typeof m?.text === "string" && (m.sender === "bot" || m.sender === "user"))) return saved;
  } catch {
    /* nothing saved, or storage unavailable */
  }
  return [];
}

/**
 * Site assistant: a button in the corner, then a small panel. Questions go to /api/chat (a
 * language model given the facts of data/assistant.js); when it cannot be reached, the answer
 * comes from the same facts, by topic.
 */
export default function Chatbot() {
  const t = useT();
  const language = t.language;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(restore);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);

  // On a wide screen the button names itself at the top of a page, then shrinks to its icon so
  // that it does not cover the text being read. On a phone it is always the icon.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* storage unavailable */
    }
  }, [messages]);

  // The command palette can open the assistant ("portfolio:ask").
  useEffect(() => {
    const onAsk = () => setOpen(true);
    window.addEventListener("portfolio:ask", onAsk);
    return () => window.removeEventListener("portfolio:ask", onAsk);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, loading, open]);

  const send = useCallback(
    async (raw) => {
      const question = raw.trim().slice(0, MAX_LENGTH);
      if (!question || loading) return;
      const history = messages.slice(-10);
      setMessages((prev) => [...prev, { sender: "user", text: question }]);
      setInput("");
      setLoading(true);
      let reply;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history }),
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        reply = (await res.json()).reply;
        if (!reply) throw new Error("empty reply");
      } catch {
        reply = localAnswer(question, language);
      }
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      setLoading(false);
    },
    [language, loading, messages],
  );

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };
  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`no-print fixed bottom-4 right-4 z-30 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-ink text-[0.95rem] font-medium text-paper shadow-lift transition-colors duration-150 hover:bg-soft sm:bottom-6 sm:right-6 ${compact ? "" : "sm:w-auto sm:px-4"}`}
        aria-haspopup="dialog"
        title={t(COPY.open)}
      >
        <FiMessageSquare aria-hidden="true" className="text-[1.1rem]" />
        {/* Always the button's name; visible where there is room for it. */}
        <span className={compact ? "sr-only" : "sr-only sm:not-sr-only"}>{t(COPY.open)}</span>
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={t(COPY.title)}
      className="no-print fixed inset-x-3 bottom-3 z-50 flex max-h-[min(36rem,calc(100vh-5.5rem))] flex-col overflow-hidden rounded-xl border border-edge bg-paper shadow-lift sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[25rem]"
    >
      <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <h2 className="font-display text-[1.3rem] leading-tight">{t(COPY.title)}</h2>
          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-soft">{t(COPY.notice)}</p>
        </div>
        <button type="button" onClick={close} className="-mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md hover:bg-wash" aria-label={t(COPY.close)}>
          <FiX aria-hidden="true" />
        </button>
      </header>

      <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[0.95rem] leading-[1.5]" role="log" aria-live="polite">
        <p className="max-w-[92%] rounded-lg rounded-tl-sm bg-wash px-3 py-2">{t(COPY.welcome)}</p>
        {messages.map((message, index) =>
          message.sender === "user" ? (
            // eslint-disable-next-line react/no-array-index-key
            <p key={index} className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg rounded-tr-sm bg-ink px-3 py-2 text-paper">
              {message.text}
            </p>
          ) : (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className="max-w-[92%] space-y-1 break-words rounded-lg rounded-tl-sm bg-wash px-3 py-2">
              <Formatted text={message.text} language={language} />
            </div>
          ),
        )}
        {loading && <p className="text-soft">{t(COPY.writing)}…</p>}
        {messages.length === 0 && !loading && (
          <ul className="flex flex-wrap gap-2 pt-1" aria-label={t(COPY.suggestions)}>
            {(SUGGESTIONS[language] || SUGGESTIONS.en).map((question) => (
              <li key={question}>
                <button type="button" className="chip h-auto min-h-[2rem] whitespace-normal py-1 text-left text-[0.875rem]" onClick={() => send(question)}>
                  {t(question)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-line p-3">
        <label htmlFor="assistant-input" className="sr-only">
          {t(COPY.placeholder)}
        </label>
        <textarea
          id="assistant-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t(COPY.placeholder)}
          rows={1}
          maxLength={MAX_LENGTH}
          className="field max-h-28 min-h-[2.75rem] flex-1 resize-none py-2.5 text-[0.95rem]"
        />
        <button type="submit" disabled={loading || !input.trim()} className="btn btn-primary disabled:opacity-50">
          {t(COPY.send)}
        </button>
      </form>
    </section>
  );
}
