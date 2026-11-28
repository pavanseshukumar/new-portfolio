"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { answer, suggestions } from "@/lib/ask";

const ease = [0.16, 1, 0.3, 1];

const greeting = {
  from: "bot",
  text: "Hi. I answer from Pavan's résumé, nothing else. Ask about his AI work, his apps or how to hire him.",
};

const seeded = [
  greeting,
  { from: "me", text: "What does he build?" },
  { from: "bot", ...answer("What does he build?") },
];

export default function AskChat() {
  const [messages, setMessages] = useState(seeded);
  const [streaming, setStreaming] = useState(null); // {text, shown, link}
  const [value, setValue] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, streaming?.shown]);

  useEffect(() => {
    if (!streaming) return;
    if (streaming.shown >= streaming.text.length) {
      setMessages((m) => [...m, { from: "bot", text: streaming.text, link: streaming.link }]);
      setStreaming(null);
      return;
    }
    const t = setTimeout(
      () => setStreaming((s) => s && { ...s, shown: Math.min(s.text.length, s.shown + 3) }),
      16
    );
    return () => clearTimeout(t);
  }, [streaming]);

  const ask = (q) => {
    const question = q.trim();
    if (!question || streaming) return;
    const a = answer(question);
    setMessages((m) => [...m, { from: "me", text: question }]);
    setValue("");
    setTimeout(() => setStreaming({ text: a.text, link: a.link, shown: 0 }), 380);
  };

  return (
    <div className="chat" data-ui id="ask">
      <div className="chat-head">
        <span className="chat-dot" aria-hidden />
        <span className="chat-title">Ask about Pavan</span>
        <span className="chat-meta">answers from the résumé</span>
      </div>

      <div className="chat-log" ref={listRef} aria-live="polite">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              className={`msg msg-${m.from}`}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease }}
            >
              <p>{m.text}</p>
              {m.link && (
                <a className="msg-link" href={m.link.href}>
                  {m.link.label} <span aria-hidden>→</span>
                </a>
              )}
            </motion.div>
          ))}
          {streaming && (
            <motion.div key="stream" className="msg msg-bot" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p>
                {streaming.text.slice(0, streaming.shown)}
                <span className="caret" aria-hidden />
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="chat-chips">
        {suggestions.map((s) => (
          <button key={s} type="button" className="chip" onClick={() => ask(s)} disabled={!!streaming}>
            {s}
          </button>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask(value);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a question"
          autoComplete="off"
        />
        <button type="submit" className="chat-send" disabled={!value.trim() || !!streaming}>
          Ask
        </button>
      </form>
    </div>
  );
}
