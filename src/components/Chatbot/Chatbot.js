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
  // Under an answer that is not a whole answer of the model.
  prepared: {
    fr: "Le modèle ne répond pas pour le moment : ce texte vient directement des pages du site.",
    en: "The model is not answering at the moment: this text comes straight from the site's pages.",
  },
  cut: {
    fr: "Réponse raccourcie : posez une question plus précise pour la suite.",
    en: "Shortened answer: ask a more precise question for the rest.",
  },
};

const EMAIL = /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/;

/** A keyboard and a mouse: the question field can take the focus without a screen keyboard covering the panel. */
const finePointer = () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)").matches);

const INLINE = new RegExp(
  [
    /\[[^\]\n]+\]\([^()\s]+\)/, // [text](address)
    /\*\*[^*]+\*\*/,
    /`[^`]+`/,
    /\*[^*\s](?:[^*]*[^*\s])?\*/,
    /https?:\/\/[^\s)]+[^\s).,;:]/,
    /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/,
  ]
    .map((pattern) => pattern.source)
    .join("|"),
  "g",
);

/** A link of an answer: a page of this site opens in place, any other web address in a new tab. */
function AnswerLink({ href, label, onNavigate }) {
  if (href === SITE_URL || href.startsWith(`${SITE_URL}/`) || /^\/(?!\/)/.test(href)) {
    return (
      <PageLink to={(href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) : href) || "/"} className="link break-words" onClick={onNavigate}>
        {label}
      </PageLink>
    );
  }
  const web = /^https?:\/\//.test(href);
  if (!web && !/^mailto:/.test(href)) return label;
  return (
    <a href={href} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link break-words">
      {label}
    </a>
  );
}

function inline(text, language, onNavigate) {
  const nodes = [];
  let from = 0;
  for (const match of text.matchAll(INLINE)) {
    const part = match[0];
    const key = match.index;
    if (key > from) nodes.push(typo(text.slice(from, key), language));
    from = key + part.length;
    if (part.startsWith("[")) {
      const [, label, href] = part.match(/^\[(.+)\]\((.+)\)$/);
      nodes.push(<AnswerLink key={key} href={href} label={typo(label.replace(/\*\*|`/g, ""), language)} onNavigate={onNavigate} />);
    } else if (part.startsWith("**")) nodes.push(<strong key={key}>{inline(part.slice(2, -2), language, onNavigate)}</strong>);
    else if (part.startsWith("`")) {
      nodes.push(
        <code key={key} className="rounded bg-paper/70 px-1 py-0.5 font-mono text-[0.875em]">
          {part.slice(1, -1)}
        </code>,
      );
    } else if (part.startsWith("*")) nodes.push(<em key={key}>{inline(part.slice(1, -1), language, onNavigate)}</em>);
    else if (EMAIL.test(part)) nodes.push(<AnswerLink key={key} href={`mailto:${part}`} label={part} />);
    else nodes.push(<AnswerLink key={key} href={part} label={part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} onNavigate={onNavigate} />);
  }
  if (from < text.length) nodes.push(typo(text.slice(from), language));
  return nodes;
}

/**
 * Assistant answers are light Markdown: **strong** and *emphasised* passages, `code`, titles, lists,
 * [links](address), bare web and e-mail addresses. The rest gets the site's typography. An address of
 * this site opens in place, without a new tab (`onNavigate` is called then).
 */
export function Formatted({ text, language, onNavigate }) {
  const blocks = [];
  text.split("\n").forEach((raw) => {
    const line = raw.trim();
    if (!line) return;
    const bullet = line.match(/^[*\-•]\s+(.+)$/);
    const numbered = line.match(/^\d{1,2}[.)]\s+(.+)$/);
    const kind = (bullet && "ul") || (numbered && "ol") || "text";
    const content = (bullet || numbered || [])[1] || line;
    const last = blocks[blocks.length - 1];
    if (kind !== "text" && last?.kind === kind) last.items.push(content);
    else blocks.push({ kind, items: [content] });
  });
  return blocks.map(({ kind, items }, i) => {
    if (kind === "text") {
      const title = items[0].match(/^#{1,6}\s+(.+)$/);
      const content = inline(title ? title[1] : items[0], language, onNavigate);
      return (
        // eslint-disable-next-line react/no-array-index-key
        <span key={i} className="block">
          {title ? <strong>{content}</strong> : content}
        </span>
      );
    }
    const List = kind;
    return (
      // eslint-disable-next-line react/no-array-index-key
      <List key={i} className={`space-y-1 pl-5 ${kind === "ul" ? "list-disc" : "list-decimal"}`}>
        {items.map((item, j) => (
          // eslint-disable-next-line react/no-array-index-key
          <li key={j}>{inline(item, language, onNavigate)}</li>
        ))}
      </List>
    );
  });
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
      const history = messages.slice(-10).map(({ sender, text }) => ({ sender, text }));
      setMessages((prev) => [...prev, { sender: "user", text: question }]);
      setInput("");
      setLoading(true);
      let reply;
      let note;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history }),
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const answer = await res.json();
        reply = answer.reply;
        if (!reply) throw new Error("empty reply");
        if (answer.cut) note = "cut";
      } catch {
        reply = localAnswer(question, language);
        note = "prepared";
      }
      setMessages((prev) => [...prev, { sender: "bot", text: reply, note }]);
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
    // A discreet pill in the corner on desktop so visitors actually notice the AI assistant, its icon
    // alone where the margin is too narrow for the words;
    // on phones there is no margin to put it in, so it stays in the menu and the footer.
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={openPanel}
        className="no-print fixed bottom-6 right-4 z-30 hidden h-11 w-11 items-center justify-center gap-2.5 rounded-full border border-edge bg-lit text-[0.9rem] font-medium text-ink shadow-[0_6px_22px_rgb(var(--shadow)/0.22)] transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-ink hover:bg-wash min-[1240px]:inline-flex min-[1500px]:w-auto min-[1500px]:px-4"
        aria-haspopup="dialog"
        aria-label={t({ fr: "Assistant IA, poser une question", en: "AI assistant, ask a question" })}
      >
        <span className="hidden h-2 w-2 rounded-full bg-signal min-[1500px]:inline" aria-hidden="true" />
        <FiMessageSquare aria-hidden="true" className="text-[1rem]" />
        <span className="hidden min-[1500px]:inline">{t({ fr: "Assistant IA", en: "AI assistant" })}</span>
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
              {COPY[message.note] && <p className="pt-1 text-[0.8125rem] text-soft">{t(COPY[message.note])}</p>}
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
