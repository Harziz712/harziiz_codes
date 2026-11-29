import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/great-vibes/400.css";
import "./globals.css";
import CursorTrail from "./components/ui/CursorTrack";
import Preloader from "./components/ui/Preloader";
import SmoothScroll from "./components/motion/SmoothScroll";

const SITE_URL = "https://harziiz-codes.vercel.app";
const TITLE = "Akanbi AbdulAzeez (Harziiz) · Full-Stack & AI Automation Engineer";
const DESCRIPTION =
  "Portfolio of Akanbi AbdulAzeez (Harziiz), a Lagos-based full-stack software engineer building SaaS platforms with Next.js, Node.js and PostgreSQL, plus AI voice agents and workflow automations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Akanbi AbdulAzeez",
    "Harziiz",
    "Software Engineer Nigeria",
    "Frontend Developer Lagos",
    "Full-Stack Developer",
    "AI Automation Engineer",
    "Next.js Developer",
    "DevOps",
    "Portfolio",
  ],
  authors: [{ name: "Akanbi AbdulAzeez", url: SITE_URL }],
  creator: "Akanbi AbdulAzeez",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Harziiz",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/zeez.webp", width: 1400, height: 1050, alt: "Harziiz portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@harziizdevps",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/zeez.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro for visitors who already saw it this session (runs before first paint). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('hz-preloaded')==='1')document.documentElement.classList.add('preloaded')}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-black text-white font-sans antialiased">
        <Preloader />
        <CursorTrail />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
