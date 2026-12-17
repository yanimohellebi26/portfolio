import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiMessageSquare, FiX } from "react-icons/fi";
import { typo, useT } from "../../i18n";
import { SUGGESTIONS, localAnswer } from "../../data/assistant";
import { SITE_URL } from "../../data/profile";
import { PageLink } from "../ui";

const STORAGE_KEY = "assistant-messages-v2";
const MAX_LENGTH = 500;

const COPY = {
  open: { fr: "Poser une question", en: "Ask a question" },
  title: { fr: "Assistant du site", en: "Site assistant" },
  // The whole panel is the assistant speaking about Yani: no sentence in his own voice here.
  notice: {
    fr: "Un modèle de langage répond à partir du CV et des projets de Yani. Il peut se tromper : en cas de doute, le CV fait foi.",
    en: "A language model answers from Yani's résumé and projects. It can be wrong: when in doubt, the résumé is the reference.",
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

const EMAIL = /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/;

/** A keyboard and a mouse: the question field can take the focus without a screen keyboard covering the panel. */
const finePointer = () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)").matches);

/**
 * Assistant answers may hold **strong** and *emphasised* passages (a title, a project's name), web and
 * e-mail addresses; the rest gets the site's typography. An address of this site opens in place,
 * without a new tab (`onNavigate` is called then).
 */
export function Formatted({ text, language, onNavigate }) {
  return text.split("\n").map((line, i) => (
    // eslint-disable-next-line react/no-array-index-key
    <span key={i} className="block">
      {line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s](?:[^*]*[^*\s])?\*|https?:\/\/[^\s)]+[^\s).,;:]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g).map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          // eslint-disable-next-line react/no-array-index-key
          return <strong key={j}>{typo(part.slice(2, -2), language)}</strong>;
        }
        if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <code key={j} className="rounded bg-paper/70 px-1 py-0.5 font-mono text-[0.875em]">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
          // eslint-disable-next-line react/no-array-index-key
          return <em key={j}>{typo(part.slice(1, -1), language)}</em>;
        }
        if (EMAIL.test(part)) {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <a key={j} href={`mailto:${part}`} className="link break-all">
              {part}
            </a>
          );
        }
        if (/^https?:\/\//.test(part)) {
          const label = part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
          if (part === SITE_URL || part.startsWith(`${SITE_URL}/`)) {
            return (
              // eslint-disable-next-line react/no-array-index-key
              <PageLink key={j} to={part.slice(SITE_URL.length) || "/"} className="link break-all" onClick={onNavigate}>
                {label}
              </PageLink>
            );
          }
          return (
            // eslint-disable-next-line react/no-array-index-key
            <a key={j} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">
              {label}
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
  const titleRef = useRef(null);
  const launcherRef = useRef(null);
  // What had the focus when the panel opened (the corner button, or a link elsewhere on the page).
  const openerRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* storage unavailable */
    }
  }, [messages]);

  const openPanel = useCallback(() => {
    openerRef.current = document.activeElement;
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  // The command palette and the pages can open the assistant ("portfolio:ask").
  useEffect(() => {
    window.addEventListener("portfolio:ask", openPanel);
    return () => window.removeEventListener("portfolio:ask", openPanel);
  }, [openPanel]);

  // A link of an answer opens a page of the site: on a phone, where the panel covers the page, it closes.
  const leaveForPage = useCallback(() => {
    if (!finePointer()) setOpen(false);
  }, []);

  // Typing can start at once with a keyboard; on a touch screen the focus goes to the panel's
  // title, so the screen keyboard does not hide the example questions.
  const focusPanel = useCallback(() => (finePointer() ? inputRef.current : titleRef.current)?.focus(), []);

  useEffect(() => {
    if (!open) {
      // Closed: the focus goes back where it was; failing that, to the corner button, or on a
      // phone (where that button is not shown) to the button of the menu the assistant was opened from.
      if (wasOpen.current) {
        const shown = (element) => Boolean(element && element !== document.body && document.contains(element) && element.getClientRects().length);
        const target = [openerRef.current, launcherRef.current, document.querySelector('[aria-controls="mobile-menu"]')].find(shown);
        target?.focus?.();
      }
      wasOpen.current = false;
      return undefined;
    }
    wasOpen.current = true;
    focusPanel();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, focusPanel]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    // A new answer taller than the panel is read from its first line; anything else, from the end.
    const answers = log.querySelectorAll("[data-answer]");
    const last = answers[answers.length - 1];
    const answered = !loading && messages[messages.length - 1]?.sender === "bot";
    if (answered && last && last.offsetHeight > log.clientHeight - 32) log.scrollTop = last.offsetTop - 16;
    else log.scrollTop = log.scrollHeight;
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

  // The example questions not asked yet stay on offer under the answers.
  const suggestions = (SUGGESTIONS[language] || SUGGESTIONS.en).filter((question) => !messages.some((message) => message.text === question));

  if (!open) {
    // A discreet pill in the corner on desktop so visitors actually notice the AI assistant;
    // on phones there is no margin to put it in, so it stays in the menu and the footer.
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={openPanel}
        className="no-print fixed bottom-6 right-6 z-30 hidden h-11 items-center gap-2.5 rounded-full border border-edge bg-lit px-4 text-[0.9rem] font-medium text-ink shadow-[0_6px_22px_rgb(var(--shadow)/0.22)] transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-ink hover:bg-wash md:inline-flex"
        aria-haspopup="dialog"
        aria-label={t({ fr: "Assistant IA, poser une question", en: "AI assistant, ask a question" })}
      >
        <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
        <FiMessageSquare aria-hidden="true" className="text-[1rem]" />
        <span>{t({ fr: "Assistant IA", en: "AI assistant" })}</span>
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={t(COPY.title)}
      className="pop-in no-print fixed inset-x-3 bottom-3 z-50 flex max-h-[min(36rem,calc(100vh-5.5rem))] flex-col overflow-hidden rounded-xl border border-edge bg-paper shadow-lift sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[25rem]"
    >
      <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <h2 ref={titleRef} tabIndex={-1} className="font-display text-[1.3rem] leading-tight focus:outline-none">
            {t(COPY.title)}
          </h2>
          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-soft">{t(COPY.notice)}</p>
        </div>
        <button type="button" onClick={close} className="-mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md hover:bg-wash" aria-label={t(COPY.close)}>
          <FiX aria-hidden="true" />
        </button>
      </header>

      <div ref={logRef} className="relative flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[0.95rem] leading-[1.5]" role="log" aria-live="polite">
        <p className="max-w-[92%] rounded-lg rounded-tl-sm bg-wash px-3 py-2">{t(COPY.welcome)}</p>
        {messages.map((message, index) =>
          message.sender === "user" ? (
            // eslint-disable-next-line react/no-array-index-key
            <p key={index} className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg rounded-tr-sm bg-ink px-3 py-2 text-paper">
              {message.text}
            </p>
          ) : (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} data-answer className="max-w-[92%] space-y-1 break-words rounded-lg rounded-tl-sm bg-wash px-3 py-2">
              <Formatted text={message.text} language={language} onNavigate={leaveForPage} />
            </div>
          ),
        )}
        {loading && <p className="text-soft">{t(COPY.writing)}…</p>}
        {suggestions.length > 0 && !loading && (
          <ul className="flex flex-wrap gap-2 pt-1" aria-label={t(COPY.suggestions)}>
            {suggestions.map((question) => (
              <li key={question}>
                <button
                  type="button"
                  className="chip h-auto min-h-[2.25rem] whitespace-normal py-1.5 text-left text-[0.875rem]"
                  onClick={() => {
                    send(question);
                    // The button disappears with its question: the focus must not be lost with it.
                    focusPanel();
                  }}
                >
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
