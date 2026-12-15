"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Bot, RotateCcw, Square, X } from "lucide-react";

/* Floating assistant in the bottom-right corner. Talks to /api/chat,
   which answers from Ahtesham's profile (app/api/chat/knowledge.ts) and
   streams plain text back. Conversation lives in memory only. */

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What does Ahtesham build?",
  "Tell me about the WhatsApp booking agent",
  "Which AI stack does he use?",
  "Is he available for onsite work?",
];

const GREETING =
  "Hi! I'm Ahtesham's AI assistant. Ask me about his experience, projects, skills or availability.";

/* Error codes returned by the route before streaming starts. */
const ERRORS: Record<string, string> = {
  not_configured: "The assistant isn't configured yet. Please email ahteshamahmed402@gmail.com instead.",
  rate_limited: "You've sent a lot of messages. Please wait a few minutes and try again.",
  upstream_busy: "The assistant is busy right now. Please try again in a moment.",
  upstream_error: "Something went wrong on my side. Please try again.",
  invalid_messages: "That message couldn't be sent. Please try rephrasing it.",
};
const MAX_CHARS = 1000;

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // Keep the newest message in view while text streams in.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming, error]);

  // Focus the input on open; Escape closes and returns focus to the launcher.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Abort any in-flight request on unmount.
  useEffect(() => () => abortRef.current?.abort(), []);

  const send = async (text: string) => {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || streaming) return;

    const history: Message[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setError(null);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(ERRORS[data?.error ?? ""] ?? ERRORS.upstream_error);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((current) => {
          const next = [...current];
          const last = next[next.length - 1];
          next[next.length - 1] = { ...last, content: last.content + chunk };
          return next;
        });
      }
    } catch (err) {
      if (controller.signal.aborted) {
        // Stopped by the visitor: keep whatever arrived.
      } else {
        setError(err instanceof Error && err.message ? err.message : ERRORS.upstream_error);
      }
      // Drop an empty assistant bubble left by a failed or stopped request.
      setMessages((current) =>
        current.length && current[current.length - 1].role === "assistant" && !current[current.length - 1].content
          ? current.slice(0, -1)
          : current
      );
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  // Enter sends, Shift+Enter adds a new line.
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Panel */}
      <div
        id="chat-panel"
        role="dialog"
        aria-modal="false"
        aria-label="Chat with Ahtesham's AI assistant"
        className={`fixed inset-x-3 bottom-24 z-[60] flex max-h-[min(36rem,calc(100dvh-8rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl transition-all duration-300 ease-(--ease-smooth) sm:inset-x-auto sm:right-6 sm:w-[24rem] ${
          open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
        inert={!open}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-canvas">
            <Bot size={18} strokeWidth={1.75} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-ink" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Ask my AI</p>
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
              Powered by Gemini
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            aria-label="Start a new conversation"
            title="New conversation"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <RotateCcw size={15} />
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
            aria-label="Close chat"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={streaming}>
          <Bubble role="assistant" content={GREETING} />

          {messages.length === 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void send(suggestion)}
                  className="rounded-full border border-line-strong px-3 py-1.5 text-left text-xs text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:text-ink"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {messages.map((message, index) => (
            <Bubble
              key={index}
              role={message.role}
              content={message.content}
              thinking={streaming && index === messages.length - 1 && !message.content}
            />
          ))}

          {error && (
            <p role="alert" className="rounded-xl border border-dashed border-line-strong px-3 py-2 text-xs text-muted">
              {error}
            </p>
          )}
        </div>

        {/* Composer */}
        <form onSubmit={onSubmit} className="border-t border-line p-3">
          <div className="flex items-end gap-2 rounded-xl border border-line-strong bg-canvas px-3 py-2 transition-colors focus-within:border-ink">
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={MAX_CHARS}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask about projects, skills, availability…"
              className="max-h-28 min-h-6 flex-1 resize-none bg-transparent py-1 text-sm text-ink placeholder:text-faint focus:outline-none focus-visible:outline-none"
            />
            {streaming ? (
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
                aria-label="Stop generating"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink"
              >
                <Square size={12} fill="currentColor" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
              >
                <ArrowUp size={16} />
              </button>
            )}
          </div>
          <p className="mt-2 text-center font-mono text-[10px] text-faint">
            AI can make mistakes. For anything important, email Ahtesham.
          </p>
        </form>
      </div>

      {/* Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Chat with Ahtesham's AI assistant"}
        className="group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-2.5 rounded-full border border-line-strong bg-ink pl-4 pr-5 text-canvas shadow-[0_15px_40px_-10px_rgb(0_0_0/0.6)] transition-all duration-300 ease-(--ease-smooth) hover:-translate-y-1 hover:shadow-[0_0_0_6px_rgb(var(--glow)/0.08),0_20px_50px_-10px_rgb(var(--glow)/0.35)] sm:bottom-6 sm:right-6"
      >
        {!open && (
          <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-ink opacity-20 motion-reduce:animate-none" aria-hidden="true" />
        )}
        <span className="relative flex h-6 w-6 items-center justify-center">
          <Bot
            size={20}
            strokeWidth={1.75}
            className={`absolute transition-all duration-300 ${open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
          />
          <X
            size={20}
            className={`absolute transition-all duration-300 ${open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
          />
        </span>
        <span className="text-sm font-medium">{open ? "Close" : "Ask my AI"}</span>
      </button>
    </>
  );
};

const Bubble = ({ role, content, thinking = false }: Message & { thinking?: boolean }) => {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser ? "rounded-br-md bg-ink text-canvas" : "rounded-bl-md border border-line bg-canvas text-ink"
        }`}
      >
        {thinking ? (
          <span className="flex items-center gap-1 py-1" aria-label="Assistant is typing">
            {[0, 150, 300].map((d) => (
              <span
                key={d}
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted motion-reduce:animate-none"
                style={{ animationDelay: `${d}ms` }}
              />
            ))}
          </span>
        ) : (
          content
        )}
      </div>
    </div>
  );
};

export default ChatWidget;
