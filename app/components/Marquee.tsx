/* Slow, endless strip of the core stack between the hero and Skills.
   Purely decorative (the Skills section lists everything properly), so
   it is hidden from assistive tech. Pauses on hover; static under
   reduced motion. */
const ITEMS = [
  "Next.js",
  "TypeScript",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "pgvector",
  "Redis",
  "Docker",
  "Claude Agent SDK",
  "OpenAI Agents SDK",
  "LangGraph",
  "MCP",
  "RAG",
  "WebSockets",
];

const Strip = () => (
  <ul className="flex shrink-0 items-center">
    {ITEMS.map((item) => (
      <li key={item} className="flex items-center whitespace-nowrap">
        <span className="px-6 font-mono text-sm text-muted transition-colors duration-200 hover:text-ink">
          {item}
        </span>
        <span className="h-1 w-1 rounded-full bg-accent" />
      </li>
    ))}
  </ul>
);

const Marquee = () => (
  <div aria-hidden="true" className="marquee overflow-hidden border-y border-line bg-surface py-4">
    <div className="marquee-track flex w-max">
      <Strip />
      <Strip />
    </div>
  </div>
);

export default Marquee;
