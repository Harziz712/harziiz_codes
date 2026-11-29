"use client";

import { motion } from "framer-motion";
import SpotlightCard from "../motion/SpotlightCard";
import { fadeUpChild, staggerParent, Reveal } from "../motion/Reveal";
import { CASE_STUDIES } from "@/lib/data";

/** Client and team work from the resume: no public link or screenshot, so it's shown as text cards. */
export default function SelectedWork() {
  return (
    <div className="mt-20">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Client & team work <span className="text-neutral-500">behind the scenes</span>
            </h3>
            <p className="text-neutral-400 text-sm mt-2 max-w-xl">
              Production SaaS, AI agents and automation I&apos;ve shipped for teams and clients.
            </p>
          </div>
        </div>
      </Reveal>

      <motion.div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerParent(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      >
        {CASE_STUDIES.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUpChild}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <SpotlightCard className="h-full rounded-2xl border border-neutral-800 bg-neutral-900 p-6 hover:border-neutral-600 transition-colors flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="rounded-full bg-neutral-800 border border-neutral-700 px-3 py-1 text-[11px] text-neutral-300">
                  {c.tag}
                </span>
                {c.period && <span className="text-xs text-neutral-500 tabular-nums">{c.period}</span>}
              </div>
              <h4 className="text-lg font-semibold">{c.title}</h4>
              <p className="text-xs text-neutral-500 mt-1 mb-3">{c.role}</p>
              <p className="text-sm text-neutral-300 leading-relaxed flex-1">{c.summary}</p>
              <p className="mt-5 text-xs text-neutral-500">{c.stack.join(" · ")}</p>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
