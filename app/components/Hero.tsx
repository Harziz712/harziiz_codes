"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { TestimonialCard } from "./ui/TestimonialCard";
import { Arrow } from "./ui/Badge";
import CometOverlay from "./ui/CometOverlay";
import CtaButtons from "./ui/CtaButtons";
import BlurText from "./motion/BlurText";
import { EASE_OUT } from "./motion/Reveal";
import { useIntroDone } from "./ui/Preloader";
import { HERO_QUOTES } from "@/lib/data";

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();

  // Parallax: content drifts up and fades, video slowly zooms as you scroll away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20, filter: "blur(8px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  });

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex flex-col items-center justify-center px-4 md:px-6 pt-36 pb-28 min-h-[100svh] overflow-hidden border-b border-b-neutral-800"
    >
      {/* Background video (compressed to ~1.2 MB, poster shows instantly) */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-poster.webp"
        aria-hidden
        style={{ scale: videoScale }}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </motion.video>
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent z-[2]" />
      <CometOverlay />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 text-white w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-12 items-center"
      >
        {/* Left content */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 text-sm font-medium bg-neutral-900/80 border border-neutral-700 rounded-full px-4 py-2 w-fit"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Full-Stack & AI Automation Engineer
          </motion.span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] flex flex-wrap items-center">
            {ready ? (
              <>
                <BlurText text="Akanbi" immediate className="mr-4" delay={0.1} />
                <BlurText text="AbdulAzeez" immediate className="text-neutral-400" delay={0.25} />
              </>
            ) : (
              <span className="opacity-0">Akanbi AbdulAzeez</span>
            )}
            <motion.span {...fade(0.5)}>
              <Arrow />
            </motion.span>
          </h1>

          <motion.p {...fade(0.35)} className="text-neutral-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            I&apos;m a full-stack software engineer building multi-tenant SaaS platforms with Next.js, Node.js and
            PostgreSQL, and shipping AI voice agents and workflow automations for international clients, with a
            100% Job Success Score on Upwork.
          </motion.p>

          <motion.div {...fade(0.5)}>
            <CtaButtons />
          </motion.div>
        </div>

        {/* Floating quotes */}
        <motion.div
          {...fade(0.7)}
          className="relative hidden sm:flex flex-col md:pr-20 gap-6 items-center lg:items-end justify-center"
        >
          {HERO_QUOTES.slice(0, 2).map((q, i) => (
            <TestimonialCard
              key={q.author}
              text={`“${q.text}”`}
              author={`— ${q.author}`}
              floatOffset={i === 0 ? -10 : 10}
              className={
                i === 0
                  ? "rotate-[-6deg] lg:-translate-x-28"
                  : "rotate-[6deg] lg:translate-x-20 lg:ml-12"
              }
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#profile"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 bg-black/30 backdrop-blur-sm hover:bg-white hover:text-black transition-colors"
      >
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;
