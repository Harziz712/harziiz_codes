"use client";

import { useRef } from "react";

/**
 * Card with a soft light that follows the cursor (React Bits "SpotlightCard" idea).
 * Uses CSS variables instead of React state, so moving the mouse never re-renders.
 */
export default function SpotlightCard({
  children,
  className = "",
  color = "rgba(255,255,255,0.10)",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group/spot relative overflow-hidden ${className}`}
      style={{ ["--spot" as string]: color }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), var(--spot), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}
