"use client";

import { motion } from "framer-motion";
import CountUp from "../motion/CountUp";
import { fadeUpChild, staggerParent } from "../motion/Reveal";
import { STATS } from "@/lib/data";

const StatsCards = () => (
  <motion.div
    className="grid grid-cols-3 gap-3 py-2"
    variants={staggerParent(0.1)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
  >
    {STATS.map((stat) => (
      <motion.div
        key={stat.label}
        variants={fadeUpChild}
        whileHover={{ y: -4 }}
        className="bg-neutral-900 border border-neutral-800 rounded-2xl px-3 py-6 md:px-6 md:py-8 text-white text-center"
      >
        <div className="text-2xl md:text-4xl font-semibold tabular-nums">
          <CountUp to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
        </div>
        <div className="text-[11px] md:text-sm text-neutral-400 mt-2">{stat.label}</div>
      </motion.div>
    ))}
  </motion.div>
);

export default StatsCards;
