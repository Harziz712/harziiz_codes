"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { fadeUpChild, staggerParent } from "../motion/Reveal";
import { PROJECTS } from "@/lib/data";

/**
 * Staggered bento grid: tall / short on the left, short / tall on the right.
 * Heights come from the grid itself, no negative offsets needed.
 */
const LAYOUT = [
  "md:col-start-1 md:row-start-1 md:row-span-3", // tall
  "md:col-start-2 md:row-start-1 md:row-span-2", // short
  "md:col-start-1 md:row-start-4 md:row-span-2", // short
  "md:col-start-2 md:row-start-3 md:row-span-3", // tall
];

// The bento layout holds four cards; the newest four are featured here and
// everything is listed on /projects. Put new projects at the top of PROJECTS.
const FEATURED = PROJECTS.slice(0, LAYOUT.length);

export const PortfolioGrid = () => (
  <motion.div
    className="mx-auto max-w-7xl grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[repeat(5,150px)] lg:grid-rows-[repeat(5,170px)]"
    variants={staggerParent(0.12)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
  >
    {FEATURED.map((project, i) => (
      <motion.div key={project.title} variants={fadeUpChild} className={`h-[260px] md:h-auto ${LAYOUT[i % LAYOUT.length]}`}>
        <ProjectCard project={project} className="h-full" />
      </motion.div>
    ))}
  </motion.div>
);
