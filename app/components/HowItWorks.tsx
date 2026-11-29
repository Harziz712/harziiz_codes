"use client";

import { motion } from "framer-motion";
import { MousePointerClick, ListOrdered, Code2, Rocket, Handshake } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./motion/SpotlightCard";
import CtaButtons from "./ui/CtaButtons";
import { Reveal, fadeUpChild, staggerParent, EASE_OUT } from "./motion/Reveal";
import { STEPS } from "@/lib/data";

const ICONS = [MousePointerClick, ListOrdered, Code2, Rocket];

const HowItWorks = () => {
  return (
    <section className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800">
      <SectionHeader
        badge="How it works"
        title="Process"
        muted="Is Everything"
        subtitle="A simple, streamlined process is what gets you results."
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Line that draws across the steps on desktop */}
        <motion.div
          aria-hidden
          className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-600 to-transparent origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        />

        <motion.div
          className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerParent(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          {STEPS.map((step, index) => {
            const Icon = ICONS[index];
            return (
              <motion.div key={step.title} variants={fadeUpChild} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <SpotlightCard className="h-full min-h-[240px] bg-neutral-900 rounded-2xl p-6 pb-16 border border-neutral-800 hover:border-neutral-600 transition-colors">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{step.description}</p>
                  <div className="absolute bottom-5 left-6 bg-neutral-800 text-xs px-3 py-1 rounded-full">
                    Step {index + 1}
                  </div>
                  <div className="absolute top-5 right-5 text-5xl font-bold text-neutral-800 select-none">
                    0{index + 1}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 rounded-2xl bg-neutral-900 border w-full max-w-3xl mx-auto border-neutral-800 p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Handshake className="shrink-0" />
            <div>
              <p className="text-white font-medium">I am with you every step of the way</p>
              <p className="text-neutral-400 text-xs mt-1">Alongside you at each stage for a seamless experience</p>
            </div>
          </div>
          <CtaButtons size="sm" />
        </div>
      </Reveal>
    </section>
  );
};

export default HowItWorks;
