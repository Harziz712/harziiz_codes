"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "./Reveal";

type BlurTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
};

/**
 * Word-by-word blur-in, in the spirit of React Bits' <BlurText />.
 * Each word is its own inline-block so the browser only composites transforms.
 */
export default function BlurText({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: BlurTextProps) {
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.span
      className={`inline ${className}`}
      initial="hidden"
      {...trigger}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block will-change-transform"
          variants={{
            hidden: { opacity: 0, y: "0.35em", filter: "blur(10px)" },
            show: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.7, ease: EASE_OUT },
            },
          }}
        >
          {word}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </motion.span>
  );
}
