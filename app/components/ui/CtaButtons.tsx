"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/data";
import Magnetic from "../motion/Magnetic";

/** The "See All Projects" + "Contact Now" pair used across sections. */
export default function CtaButtons({
  className = "",
  size = "md",
  showProjects = true,
}: {
  className?: string;
  size?: "sm" | "md";
  /** Hide "See All Projects" (e.g. on the projects page itself). */
  showProjects?: boolean;
}) {
  const pad = size === "sm" ? "px-4 py-2 text-xs" : "px-6 py-3 text-sm md:text-base";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {showProjects && (
        <Magnetic>
          <Link
            href={LINKS.allProjects}
            className={`group inline-flex items-center gap-2 rounded-full bg-white text-black font-medium transition-colors hover:bg-neutral-200 ${pad}`}
          >
            See All Projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Magnetic>
      )}
      <Magnetic>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full bg-neutral-800 border border-neutral-700 text-white font-medium transition-colors hover:bg-neutral-700 ${pad}`}
        >
          <MessageCircle className="h-4 w-4" />
          Contact Now
        </a>
      </Magnetic>
    </div>
  );
}
