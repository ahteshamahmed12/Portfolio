import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PointerFx from "./components/PointerFx";
import InlineScript from "./components/InlineScript";
import ChatWidget from "./components/ChatWidget";

/* Runs before first paint so the saved theme never flashes. Dark is the
   default; a saved choice from the toggle wins. */
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"){t="dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-mumocha-67.vercel.app"),
  title: {
    default: "Ahtesham Ahmed — Agentic AI Engineer & Full-Stack Developer",
    template: "%s — Ahtesham Ahmed",
  },
  description:
    "Full-stack developer and agentic AI engineer, founder of Meblost and expert-tier engineer at AfterQuery. I ship production systems end to end: Next.js and TypeScript frontends, FastAPI and Python backends, and Claude/OpenAI agents with RAG, tool use and MCP.",
  keywords: [
    "Ahtesham Ahmed",
    "Agentic AI Engineer",
    "Full-Stack Developer",
    "Forward Deployed Engineer",
    "Full Stack AI Engineer",
    "LLM automation",
    "Next.js",
    "FastAPI",
    "AI agents",
    "MCP",
    "RAG",
  ],
  authors: [{ name: "Ahtesham Ahmed" }],
  creator: "Ahtesham Ahmed",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Ahtesham Ahmed",
    title: "Ahtesham Ahmed — Agentic AI Engineer & Full-Stack Developer",
    description:
      "I ship production systems end to end: Next.js frontends, FastAPI backends, and Claude/OpenAI agents with RAG, tool use and MCP.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahtesham Ahmed — Agentic AI Engineer & Full-Stack Developer",
    description:
      "I ship production systems end to end: Next.js frontends, FastAPI backends, and Claude/OpenAI agents with RAG, tool use and MCP.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Paints the mobile browser chrome in the page's own base colour.
  themeColor: "#050505",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={THEME_SCRIPT} />
      </head>
      <body className="min-h-full flex flex-col">
        <PointerFx />
        <Header/>
        {children}
        <Footer/>
        <ChatWidget />
      </body>
    </html>
  );
}
