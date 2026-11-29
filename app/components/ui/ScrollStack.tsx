"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import ComparisonCards from "./ComparisonCards";
import { COMPARISONS } from "@/lib/data";

/**
 * Sticky stacking cards (React Bits "ScrollStack" idea, rebuilt with CSS sticky + framer-motion).
 * Each card pins below the previous one; earlier cards scale down and dim as later ones slide over.
 * Everything is driven by scroll position, so it stays perfectly in sync with smooth scrolling.
 */
function StackItem({
  index,
  total,
  progress,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, 1], [0, (total - 1 - index) * 0.12]);

  return (
    <div className="sticky h-[min(48vh,340px)] flex items-start justify-center" style={{ top: `calc(7rem + ${index * 22}px)` }}>
      <motion.div style={{ scale }} className="relative w-full origin-top will-change-transform">
        {children}
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-3xl bg-black" />
      </motion.div>
    </div>
  );
}

const ScrollStack = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative max-w-4xl mx-auto">
      {COMPARISONS.map((c, i) => (
        <StackItem key={c.good} index={i} total={COMPARISONS.length} progress={scrollYProgress}>
          <ComparisonCards
            leftTitle={c.good}
            leftDescription={c.goodText}
            rightTitle={c.bad}
            rightDescription={c.badText}
            index={i}
          />
        </StackItem>
      ))}
    </div>
  );
};

export default ScrollStack;
