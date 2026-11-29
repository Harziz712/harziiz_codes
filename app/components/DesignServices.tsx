"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cloud, Code2, Puzzle, Palette } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./motion/SpotlightCard";
import InfiniteCarousel, { CarouselBadgeGroup } from "./ui/Carousels";
import CtaButtons from "./ui/CtaButtons";
import { fadeUpChild, staggerParent, Reveal } from "./motion/Reveal";

const ServiceText = ({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Cloud;
  title: string;
  description: string;
}) => (
  <div className="p-3">
    <h3 className="text-lg md:text-xl font-semibold mb-2 flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-800 border border-neutral-700">
        <Icon size={18} />
      </span>
      {title}
    </h3>
    <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">{description}</p>
  </div>
);

const cardClass =
  "h-full p-3 rounded-2xl bg-gradient-to-br from-neutral-800/80 to-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-colors";

const DesignServices = () => {
  return (
    <section id="services" className="bg-black text-white px-4 py-20 md:px-8 lg:px-20 border-b border-b-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="md:flex md:items-end md:justify-between gap-8">
          <SectionHeader
            align="left"
            badge="Services"
            title="What I"
            muted="Build"
            subtitle="From stunning websites to production-ready mobile apps, cloud infrastructure and automations that save you hours."
          />
          <Reveal className="mb-12" delay={0.2}>
            <CtaButtons size="sm" />
          </Reveal>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={staggerParent(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          <motion.div variants={fadeUpChild} className="md:row-span-2">
            <SpotlightCard className={`${cardClass} flex flex-col gap-3`}>
              <ServiceText
                icon={Code2}
                title="Web Development"
                description="Robust, scalable, high-performance web applications that deliver exceptional user experiences and meet business goals."
              />
              <div className="group relative flex-1 min-h-[220px] rounded-xl overflow-hidden">
                <Image
                  src="/back2.webp"
                  alt="Web app dashboard preview"
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover opacity-70 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div variants={fadeUpChild}>
            <SpotlightCard className={cardClass}>
              <ServiceText
                icon={Puzzle}
                title="Automation Services"
                description="Streamline workflows and boost productivity by automating repetitive tasks and connecting your tools with n8n, Zapier and Make.com."
              />
            </SpotlightCard>
          </motion.div>

          <motion.div variants={fadeUpChild}>
            <SpotlightCard className={cardClass}>
              <ServiceText
                icon={Cloud}
                title="DevOps"
                description="Reliable, automated infrastructure with modern DevOps practices for seamless deployment, performance and continuous delivery."
              />
            </SpotlightCard>
          </motion.div>

          <motion.div variants={fadeUpChild} className="md:col-span-2">
            <SpotlightCard className={`${cardClass} grid grid-cols-1 md:grid-cols-3 gap-3 items-center [&>*]:min-w-0`}>
              <ServiceText
                icon={Palette}
                title="Website Design"
                description="Breathtaking, user-centric websites that boost engagement, conversions and growth, aligned with your brand."
              />
              <div className="md:col-span-2 h-[200px] min-w-0">
                <InfiniteCarousel />
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>

        <div className="mt-12">
          <CarouselBadgeGroup />
        </div>
      </div>
    </section>
  );
};

export default DesignServices;
