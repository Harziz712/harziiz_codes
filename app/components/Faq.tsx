"use client";

import SectionHeader from "./ui/SectionHeader";
import FAQAccordion from "./ui/FaqAccordion";
import CtaButtons from "./ui/CtaButtons";
import { Reveal } from "./motion/Reveal";

const Faq = () => (
  <section className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="lg:sticky lg:top-28 h-fit">
        <SectionHeader
          align="left"
          badge="FAQ"
          title="Questions,"
          muted="Answers"
          subtitle="Quick answers to the most common questions. Can't find yours? Just message me."
        />
        <Reveal delay={0.2}>
          <CtaButtons />
        </Reveal>
      </div>
      <FAQAccordion />
    </div>
  </section>
);

export default Faq;
