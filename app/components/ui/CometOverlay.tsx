"use client";

import { motion } from "framer-motion";

/** A few shooting stars across the hero only (was fixed over the whole page). */
const COMETS = [
  { top: "8%", left: "10%", delay: 0.5, duration: 2.2 },
  { top: "2%", left: "55%", delay: 3.2, duration: 2.6 },
  { top: "20%", left: "30%", delay: 6.4, duration: 2.0 },
];

const CometOverlay = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
    {COMETS.map((c, i) => (
      <motion.span
        key={i}
        className="absolute h-px w-40 rotate-[35deg] bg-gradient-to-r from-transparent via-white/70 to-white will-change-transform"
        style={{ top: c.top, left: c.left }}
        initial={{ x: 0, y: 0, opacity: 0 }}
        animate={{ x: [0, 520], y: [0, 364], opacity: [0, 1, 0] }}
        transition={{
          duration: c.duration,
          delay: c.delay,
          repeat: Infinity,
          repeatDelay: 7,
          ease: "easeOut",
        }}
      />
    ))}
  </div>
);

export default CometOverlay;
