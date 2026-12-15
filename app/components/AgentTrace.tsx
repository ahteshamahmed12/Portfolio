"use client";

import { useEffect, useRef, useState } from "react";

/* Terminal that replays an agent run line by line once it scrolls into
   view, then loops. The full transcript is in the DOM from the start
   (screen readers and no-JS get all of it); only visibility animates. */

type Kind = "user" | "agent" | "tool" | "memory" | "done";

interface Line {
  kind: Kind;
  text: string;
  result?: string;
}

const LINES: Line[] = [
  { kind: "user", text: "Can I see a cardiologist on Friday morning?" },
  { kind: "agent", text: "plan → retrieve policy, check slots, confirm" },
  { kind: "memory", text: "session.load(phone)", result: "redis · 3 prior turns" },
  { kind: "tool", text: 'retrieve(query="cardiology hours")', result: "pgvector · 4 chunks" },
  { kind: "tool", text: 'check_availability(dept="cardiology", day="fri")', result: "3 slots" },
  { kind: "agent", text: "Cardiology has 9:30, 10:15 and 11:00 free. Which works?" },
  { kind: "user", text: "10:15 please" },
  { kind: "tool", text: 'create_booking(slot="fri 10:15")', result: "row written · postgres" },
  { kind: "done", text: "Booked. Confirmation sent on WhatsApp." },
];

const PREFIX: Record<Kind, string> = {
  user: "user",
  agent: "agent",
  tool: "tool",
  memory: "mem",
  done: "agent",
};

const STEP_MS = 850;
const HOLD_MS = 3200;

const AgentTrace = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(LINES.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let count = 0;
    const tick = () => {
      count = count >= LINES.length ? 0 : count + 1;
      setShown(count);
      timer = setTimeout(tick, count >= LINES.length ? HOLD_MS : STEP_MS);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          count = 0;
          setShown(0);
          timer = setTimeout(tick, 400);
        } else {
          setShown(LINES.length);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const running = shown < LINES.length;

  return (
    <div ref={ref} className="tilt overflow-hidden rounded-2xl border border-line-strong bg-surface">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-ink" />
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong" />
        </div>
        <p className="font-mono text-[11px] text-faint">whatsapp-booking-agent · trace</p>
        <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <span className={`h-1.5 w-1.5 rounded-full bg-ink ${running ? "animate-pulse" : ""}`} aria-hidden="true" />
          {running ? "running" : "done"}
        </p>
      </div>

      <ol className="space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed sm:p-6" aria-label="Example agent run">
        {LINES.map((line, index) => {
          const visible = index < shown;
          const isTool = line.kind === "tool" || line.kind === "memory";
          return (
            <li
              key={index}
              className={`grid grid-cols-[3.25rem_1fr] gap-3 transition-all duration-500 ease-(--ease-smooth) ${
                visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <span className={`select-none ${line.kind === "user" ? "text-faint" : "text-ink"}`}>
                {PREFIX[line.kind]}
              </span>
              <span className="min-w-0">
                {isTool ? (
                  <>
                    <span className="break-all text-muted">{line.text}</span>
                    <span className="ml-2 whitespace-nowrap text-ink">✓ {line.result}</span>
                  </>
                ) : (
                  <span className={line.kind === "user" ? "text-muted" : "text-ink"}>
                    {line.kind === "user" ? `“${line.text}”` : line.text}
                  </span>
                )}
              </span>
            </li>
          );
        })}
        <li className="grid grid-cols-[3.25rem_1fr] gap-3" aria-hidden="true">
          <span className="text-faint">$</span>
          <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-ink" />
        </li>
      </ol>

      <p className="border-t border-line px-5 py-3 font-mono text-[11px] text-faint sm:px-6">
        Illustrative run of the WhatsApp AI Booking Agent: Claude · FastAPI · Supabase · pgvector · Redis
      </p>
    </div>
  );
};

export default AgentTrace;
