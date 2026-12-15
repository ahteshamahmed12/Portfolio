import { Brain, Database, MessageSquare, Send, ShieldCheck, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import AgentTrace from "./AgentTrace";

interface Stage {
  icon: LucideIcon;
  name: string;
  detail: string;
  tech: string;
}

/* The agent loop Ahtesham builds, stage by stage. Tech per stage matches
   the Skills section and the projects. */
const STAGES: Stage[] = [
  { icon: MessageSquare, name: "Channels", detail: "WhatsApp, web chat and voice in", tech: "Twilio · WhatsApp Cloud API · WebSockets" },
  { icon: Brain, name: "Reasoning", detail: "LLM plans the next step and picks tools", tech: "Claude · OpenAI · Gemini" },
  { icon: Wrench, name: "Tools", detail: "Typed tool calls into real systems", tech: "MCP · FastAPI · Google APIs" },
  { icon: Database, name: "Memory & RAG", detail: "Retrieval plus session context", tech: "pgvector · Supabase · Redis" },
  { icon: ShieldCheck, name: "Guardrails", detail: "Validation, auth and fallbacks before acting", tech: "Pydantic · JWT & RBAC" },
  { icon: Send, name: "Action", detail: "Writes, replies and hands off", tech: "PostgreSQL · n8n · Celery" },
];

const Architecture = () => (
  <section id="architecture" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="02"
        eyebrow="How I build agents"
        title="From prompt to production"
        description="Every agent I ship runs the same loop: a channel in, an LLM that reasons, typed tools, memory and retrieval, guardrails, then a real action. Here is one of them running."
      />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Pipeline */}
        <Reveal className="lg:col-span-5">
          <ol className="relative">
            {/* Flowing spine */}
            <span className="flow-y absolute bottom-7 left-[1.4rem] top-7 w-px" aria-hidden="true" />
            {STAGES.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <li key={stage.name} className="group relative flex gap-4 pb-3 last:pb-0">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-canvas text-ink transition-all duration-500 ease-(--ease-smooth) group-hover:scale-110 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <div className="cell min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-3 transition-colors duration-300 group-hover:border-line-strong">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-ink">{stage.name}</p>
                      <span className="font-mono text-[10px] text-faint">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{stage.detail}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-faint">{stage.tech}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Live trace */}
        <Reveal delay={100} className="lg:col-span-7 lg:pt-2">
          <AgentTrace />
        </Reveal>
      </div>
    </div>
  </section>
);

export default Architecture;
