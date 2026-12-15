import { ApiError, FinishReason, GoogleGenAI, ThinkingLevel, type Content } from "@google/genai";
import { SYSTEM_PROMPT } from "./knowledge";

/* Streaming chat endpoint for the portfolio assistant, powered by
   Google's Gemini API (Google AI Studio key).

   Request:  POST { messages: { role: "user" | "assistant"; content: string }[] }
   Response: text/plain stream of the assistant's reply.

   Errors that happen before the first token (missing key, rate limits,
   bad input) return JSON with a status code so the widget can show a
   specific message. */

export const maxDuration = 60;

// Fast, low-cost stable model; override with GEMINI_MODEL if needed.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_MESSAGES = 12; // only the most recent turns are sent upstream
const MAX_CHARS = 1000; // per message

/* Best-effort per-IP limiter. In-memory, so on serverless it is per
   instance rather than global; it stops casual abuse, not a determined
   attacker. Use a shared store (e.g. Redis) if traffic grows. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > MAX_REQUESTS;
}

/* Validates the widget's history and converts it to Gemini's format,
   where the assistant's turns use the role "model". */
function parseMessages(body: unknown): Content[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return null;
  }
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES);
  const contents: Content[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    contents.push({ role: role === "assistant" ? "model" : "user", parts: [{ text }] });
  }
  // Must start and end on a user turn.
  while (contents.length && contents[0].role !== "user") contents.shift();
  if (!contents.length || contents[contents.length - 1].role !== "user") return null;
  return contents;
}

const json = (status: number, error: string) => Response.json({ error }, { status });

const BLOCKED = new Set<string>([
  FinishReason.SAFETY,
  FinishReason.PROHIBITED_CONTENT,
  FinishReason.BLOCKLIST,
  FinishReason.SPII,
  FinishReason.RECITATION,
]);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return json(429, "rate_limited");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, "invalid_json");
  }
  const contents = parseMessages(body);
  if (!contents) return json(400, "invalid_messages");

  // Set GEMINI_API_KEY in .env.local and in your hosting provider.
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return json(503, "not_configured");
  const ai = new GoogleGenAI({ apiKey });

  let stream: Awaited<ReturnType<typeof ai.models.generateContentStream>>;
  try {
    stream = await ai.models.generateContentStream({
      model: MODEL,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 1024,
        // Short conversational answers: minimal thinking keeps replies fast.
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        abortSignal: request.signal,
      },
    });
  } catch (error) {
    if (error instanceof ApiError) {
      console.error(`chat: Gemini API error ${error.status}`, error.message);
      if (error.status === 429) return json(429, "upstream_busy");
      if (error.status === 400 || error.status === 401 || error.status === 403) {
        // Invalid, restricted or unauthorised key (or an unknown model).
        return json(503, "not_configured");
      }
      return json(502, "upstream_error");
    }
    console.error("chat: request failed", error);
    return json(502, "upstream_error");
  }

  const encoder = new TextEncoder();
  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      let blocked = false;
      try {
        for await (const chunk of stream) {
          const text = chunk.text;
          if (text) {
            controller.enqueue(encoder.encode(text));
            sent = true;
          }
          const reason = chunk.candidates?.[0]?.finishReason;
          if ((reason && BLOCKED.has(reason)) || chunk.promptFeedback?.blockReason) blocked = true;
        }
        if (blocked || !sent) {
          controller.enqueue(
            encoder.encode(
              `${sent ? "\n\n" : ""}I can't help with that one. Feel free to ask about Ahtesham's work, or email ahteshamahmed402@gmail.com.`
            )
          );
        }
      } catch (error) {
        if (!request.signal.aborted) {
          console.error("chat: stream failed", error);
          controller.enqueue(encoder.encode("\n\nSorry, the connection dropped. Please try again."));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
