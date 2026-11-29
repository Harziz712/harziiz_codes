import React from "react";
import { ArrowUpRight, Check as CheckIcon, X as XIcon } from "lucide-react";

export const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-full text-xs text-neutral-300 hover:bg-neutral-700 hover:border-neutral-500 transition-colors duration-300">
    {children}
  </span>
);

export const BadgeSlide = ({ children }: { children: React.ReactNode }) => (
  <span className="shrink-0 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-neutral-300 whitespace-nowrap">
    {children}
  </span>
);

/** Pill with a live green dot. */
export const StylishBadge = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-2 border border-neutral-700 ${className}`}
  >
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
    </span>
    <span className="text-xs text-white">{children}</span>
  </div>
);

/** Decorative arrow next to headings. Not a button, so it doesn't confuse screen readers. */
export const Arrow = () => (
  <span
    aria-hidden
    className="ml-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-t border-t-neutral-600 bg-gradient-to-br from-neutral-800 to-neutral-900 transition-transform duration-300 hover:rotate-45"
  >
    <ArrowUpRight className="h-4 w-4 text-white/90" />
  </span>
);

const IconCircle = ({ children }: { children: React.ReactNode }) => (
  <span
    aria-hidden
    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-t border-t-neutral-600 bg-gradient-to-br from-neutral-800 to-neutral-900"
  >
    {children}
  </span>
);

export const Check = () => (
  <IconCircle>
    <CheckIcon className="h-4 w-4 text-green-400" />
  </IconCircle>
);

export const X = () => (
  <IconCircle>
    <XIcon className="h-4 w-4 text-red-400/80" />
  </IconCircle>
);
