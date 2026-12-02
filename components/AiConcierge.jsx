"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageProvider";
import { Close, Send, Sparkle } from "./Icons";
import { usePublicMenu } from "./SarvottamAdmin";

function Bubble({ message, labels }) {
  const isUser = message.role === "user";
  return (
    <div className={`ai-msg${isUser ? " ai-msg--user" : ""}`}>
      <div className="ai-msg__bubble">{message.content}</div>
      {!isUser && message.picks?.length > 0 && (
        <div className="ai-picks">
          {message.picks.map((pick, index) => (
            <span className="ai-pick" key={`${pick.name}-${index}`}>
              <b>
                {pick.name}
                {pick.sample ? " *" : ""}
              </b>
              <span>{pick.category}</span>
            </span>
          ))}
        </div>
      )}
      {!isUser && message.source && (
        <span className="ai-src">
          {message.source === "openai" ? labels.powered : labels.engine}
        </span>
      )}
    </div>
  );
}

export default function AiConcierge() {
  const { lang, t } = useLang();
  const { dishes, offer } = usePublicMenu();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const launcherRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, busy, open]);

  const ask = async (raw) => {
    const text = String(raw ?? input).trim();
    if (!text || busy) return;

    const history = messages.slice(-6).map((message) => ({
      role: message.role,
      content: message.content
    }));

    setInput("");
    setMessages((current) => [...current, { role: "user", content: text }]);
    setBusy(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, lang, history, dishes, offer })
      });
      if (!response.ok) throw new Error("AI route unavailable");
      const payload = await response.json();
      if (!payload?.reply) throw new Error("Empty answer");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: payload.reply,
          picks: Array.isArray(payload.picks) ? payload.picks : [],
          source: payload.source === "openai" ? "openai" : "local"
        }
      ]);
    } catch {
      // Works even on a static host with no server route.
      try {
        const { localAnswer } = await import("@/lib/ai-engine");
        const local = localAnswer({ query: text, lang, history, dishes, offer });
        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: local.reply || t.ai.error,
            picks: local.picks ?? [],
            source: "local"
          }
        ]);
      } catch {
        setMessages((current) => [
          ...current,
          { role: "assistant", content: t.ai.error, picks: [] }
        ]);
      }
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    ask();
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="ai-launch"
        aria-expanded={open}
        aria-controls="ai-panel"
        aria-label={t.ai.openChat}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="ai-launch__orb" aria-hidden="true">
          <Sparkle size={20} />
        </span>
        <span className="ai-launch__label">{t.ai.launcher}</span>
        <span className="ai-launch__pulse" aria-hidden="true" />
      </button>

      <div
        id="ai-panel"
        className="ai-panel"
        role="dialog"
        aria-label={t.ai.title}
        hidden={!open}
      >
        <div className="ai-panel__head">
          <img
            src="/images/sarvottam-logo.svg"
            alt="The Sarvottam Restaurant"
            width={36}
            height={36}
            style={{ borderRadius: "8px", objectFit: "cover", flex: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
          />
          <span className="ai-panel__titles">
            <span className="ai-panel__title">{t.ai.title}</span>
            <span className="ai-panel__sub">{t.ai.subtitle}</span>
          </span>
          <button
            type="button"
            className="ai-panel__close"
            aria-label={t.ai.close}
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
          >
            <Close size={18} />
          </button>
        </div>

        <div
          className="ai-log"
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.length === 0 && (
            <Bubble message={{ role: "assistant", content: t.ai.greeting }} labels={t.ai} />
          )}
          {messages.map((message, index) => (
            <Bubble message={message} labels={t.ai} key={`${message.role}-${index}`} />
          ))}
          {busy && (
            <div className="ai-msg">
              <div className="ai-msg__bubble">
                <span className="ai-typing" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="sr-only">{t.ai.thinking}</span>
              </div>
            </div>
          )}
        </div>

        <div className="ai-composer">
          {messages.length === 0 && (
            <div className="ai-quick">
              {t.ai.prompts.map((prompt) => (
                <button type="button" className="chip" key={prompt} onClick={() => ask(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form className="ai-form" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="ai-input">
              {t.ai.placeholder}
            </label>
            <input
              id="ai-input"
              ref={inputRef}
              className="ai-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t.ai.placeholder}
              autoComplete="off"
              maxLength={300}
            />
            <button
              type="submit"
              className="ai-send"
              aria-label={t.ai.send}
              disabled={busy || !input.trim()}
            >
              <Send size={17} />
            </button>
          </form>

          <p className="ai-disclaimer">{t.ai.disclaimer}</p>
        </div>
      </div>
    </>
  );
}
