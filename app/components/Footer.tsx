"use client";

import { FaXTwitter, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa6";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { StylishBadge } from "./ui/Badge";
import { LINKS, NAV_ITEMS } from "@/lib/data";

const SOCIALS = [
  { href: LINKS.twitter, label: "X (Twitter)", Icon: FaXTwitter },
  { href: LINKS.instagram, label: "Instagram", Icon: FaInstagram },
  { href: LINKS.linkedin, label: "LinkedIn", Icon: FaLinkedin },
  { href: LINKS.github, label: "GitHub", Icon: FaGithub },
];

const Footer = () => {
  const lenis = useLenis();
  const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="bg-black text-white pt-16 pb-10 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="flex flex-col gap-6">
          <StylishBadge className="self-start">Harziiz</StylishBadge>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-neutral-400">
            <Link href="/#profile" className="hover:text-white transition-colors">Profile</Link>
            <Link href="/projects" className="hover:text-white transition-colors">All Projects</Link>
            {NAV_ITEMS.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-white transition-colors">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start md:items-end gap-4 text-sm text-neutral-400">
          <div className="flex gap-4 text-xl">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hover:text-white hover:-translate-y-0.5 transition-all"
              >
                <Icon />
              </a>
            ))}
          </div>
          <button
            onClick={toTop}
            className="group inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Big wordmark */}
      <div className="max-w-7xl mx-auto mt-14 select-none" aria-hidden>
        <p className="text-[22vw] md:text-[16vw] leading-[0.8] font-bold tracking-tighter bg-gradient-to-b from-neutral-700 to-black bg-clip-text text-transparent text-center">
          Harziiz
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} HarziizCodes</p>
        <p>Made with 💻 by Harziiz</p>
      </div>
    </footer>
  );
};

export default Footer;
