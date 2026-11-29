"use client";

import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import StatsCards from "./ui/StatsCards";
import TestimonialCard from "./ui/TestimonialCards";
import CtaButtons from "./ui/CtaButtons";
import { Reveal, EASE_OUT } from "./motion/Reveal";
import { TESTIMONIALS } from "@/lib/data";

const HappyClients = () => (
  <section
    id="testimonials"
    className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Sticky intro on desktop */}
      <div className="lg:sticky lg:top-28 h-fit space-y-6">
        <SectionHeader
          align="left"
          badge="Happy Clients"
          title="Clients"
          muted="Love Me"
          subtitle="From startups to established businesses, I take pride in building lasting relationships and going beyond expectations."
        />
        <Reveal delay={0.1}>
          <StatsCards />
        </Reveal>
        <Reveal delay={0.2}>
          <CtaButtons />
        </Reveal>
      </div>

      <div className="flex flex-col gap-6 lg:pt-24">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className={i % 2 ? "lg:ml-12" : "lg:mr-12"}
          >
            <TestimonialCard {...t} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HappyClients;
