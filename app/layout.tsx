import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ahtesham Ahmed — Agentic AI & Forward Deployed Engineer",
    template: "%s — Ahtesham Ahmed",
  },
  description:
    "Full-stack AI engineer and co-founder of Meblost AI Automation. I build LLM-powered products end to end: Next.js and TypeScript frontends, Python and FastAPI backends, and production agent workflows.",
  keywords: [
    "Ahtesham Ahmed",
    "Agentic AI Engineer",
    "Forward Deployed Engineer",
    "Full Stack AI Engineer",
    "LLM automation",
    "Next.js",
    "FastAPI",
    "AI agents",
  ],
  authors: [{ name: "Ahtesham Ahmed" }],
  creator: "Ahtesham Ahmed",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Ahtesham Ahmed",
    title: "Ahtesham Ahmed — Agentic AI & Forward Deployed Engineer",
    description:
      "I design and ship production AI systems end to end — agent workflows, LLM automations, and the full-stack products around them.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahtesham Ahmed — Agentic AI & Forward Deployed Engineer",
    description:
      "I design and ship production AI systems end to end — agent workflows, LLM automations, and the full-stack products around them.",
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
  themeColor: "#06140f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
