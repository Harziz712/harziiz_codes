"use client";

import Image from "next/image";
import SectionHeader from "./ui/SectionHeader";
import ServicePricing from "./ui/ServicePricing";
import CtaButtons from "./ui/CtaButtons";
import SpotlightCard from "./motion/SpotlightCard";
import { Reveal } from "./motion/Reveal";
import { StylishBadge } from "./ui/Badge";

const LetsConnect = () => (
  <section id="contact" className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <SectionHeader
          align="left"
          badge="Let's Connect"
          title="Let's Grow"
          muted="Together"
          subtitle="Have a project in mind? Message me on WhatsApp and let's talk about it, I usually reply the same day."
        />
        <Reveal delay={0.1}>
          <ServicePricing />
        </Reveal>
        <Reveal delay={0.2} className="mt-8">
          <CtaButtons />
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <SpotlightCard className="group rounded-3xl border border-neutral-800 bg-neutral-900 p-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/zeez.webp"
              alt="Preview of a portfolio site built by Harziiz"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover opacity-70 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5">
              <StylishBadge>Available for new projects</StylishBadge>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  </section>
);

export default LetsConnect;
