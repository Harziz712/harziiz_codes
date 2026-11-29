"use client";

import { motion } from "framer-motion";

/** Small floating quote card used in the hero. */
export const TestimonialCard = ({
  text,
  author,
  className = "",
  floatOffset = -10,
}: {
  text: string;
  author: string;
  className?: string;
  floatOffset?: number;
}) => (
  <div className={className}>
    <motion.figure
      animate={{ y: [0, floatOffset, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.05, rotate: 0 }}
      className="bg-gradient-to-br from-neutral-800/90 to-neutral-900/90 backdrop-blur-md text-white p-5 rounded-2xl shadow-2xl shadow-black/50 w-[220px] text-sm flex flex-col border border-neutral-600 justify-center text-center will-change-transform"
    >
      <blockquote>{text}</blockquote>
      <figcaption className="text-right mt-3 text-neutral-400 text-xs">{author}</figcaption>
    </motion.figure>
  </div>
);
