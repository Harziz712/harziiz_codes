"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Twitter, Instagram, Github, Linkedin, Download } from "lucide-react";
import { ExperienceItem } from "./ui/ExperienceItem";
import { SocialIcon } from "./ui/SocialIcons";
import { Badge, StylishBadge } from "./ui/Badge";
import CircularText from "./ui/CircularText";
import RotatingText from "./ui/RotatingText";
import { Reveal, fadeUpChild, staggerParent } from "./motion/Reveal";
import BlurText from "./motion/BlurText";
import SpotlightCard from "./motion/SpotlightCard";
import { EXPERIENCE, LINKS, SKILLS } from "@/lib/data";

const ProfileCard = () => {
  return (
    <section id="profile" className="bg-black text-white pb-24 border-b border-b-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-6">
          <Reveal blur={false} y={12}>
            <StylishBadge>Software Engineer</StylishBadge>
          </Reveal>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight flex flex-col md:flex-row items-center justify-center gap-2">
            <BlurText text="Akanbi AbdulAzeez," />
            <span className="flex items-center justify-center">
              <span className="text-neutral-500">Your</span>
              <RotatingText
                texts={["Full-Stack Engineer", "Developer", "Automation Gee", "AI Integrator", "Engineer"]}
                mainClassName="px-2 md:px-3 text-neutral-500 overflow-hidden justify-center rounded-lg"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2200}
              />
            </span>
          </h2>
          <Reveal delay={0.2} y={12}>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              A quick introduction to who I am, what I build and where I&apos;ve worked.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 lg:gap-8">
          {/* Left column */}
          <Reveal className="lg:col-span-3">
            <SpotlightCard className="h-full bg-neutral-900 border border-neutral-800 p-4 rounded-3xl flex flex-col gap-6">
              <div className="group rounded-2xl overflow-hidden relative aspect-[4/5] max-h-[440px]">
                <Image
                  src="/profileimg.webp"
                  alt="Akanbi AbdulAzeez"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <StylishBadge>Available for work</StylishBadge>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 px-1 pb-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-medium">Akanbi AbdulAzeez K.</h3>
                    <p className="text-neutral-400 text-sm">Software Engineer based in Lagos, Nigeria.</p>
                  </div>

                  <div className="flex gap-3">
                    <SocialIcon icon={Twitter} href={LINKS.twitter} label="X (Twitter)" />
                    <SocialIcon icon={Instagram} href={LINKS.instagram} label="Instagram" />
                    <SocialIcon icon={Linkedin} href={LINKS.linkedin} label="LinkedIn" />
                    <SocialIcon icon={Github} href={LINKS.github} label="GitHub" />
                  </div>

                  <motion.a
                    href={LINKS.cv}
                    download
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-neutral-800 to-neutral-900 text-white rounded-full font-medium border border-neutral-700 hover:border-neutral-500 transition-colors"
                  >
                    <Download className="w-5 h-5" />
                    Download CV
                  </motion.a>
                </div>

                <a href="#contact" aria-label="Hire me" className="shrink-0">
                  <CircularText text="HIRE*ME*NOW*" onHover="speedUp" spinDuration={20} />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right column */}
          <Reveal className="lg:col-span-4" delay={0.1}>
            <SpotlightCard className="h-full bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-3xl space-y-8">
              <div className="space-y-4">
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                  I&apos;m Akanbi AbdulAzeez, a full-stack software engineer based in Lagos, Nigeria, and a Software
                  Engineering student at FUTA. I&apos;ve built and maintained multi-tenant SaaS platforms in
                  production (Next.js, Node.js, Prisma, PostgreSQL), from RBAC and tenant data isolation to debugging
                  live incidents across AWS and Cloudflare.
                </p>
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                  I also deliver AI and workflow automation for clients worldwide: AI voice receptionists with Retell
                  AI and Twilio, GoHighLevel CRM systems, and Make.com/n8n automations, while keeping a 100% Job
                  Success Score on Upwork.
                </p>
              </div>

              <motion.div
                className="flex flex-wrap gap-2.5"
                variants={staggerParent(0.04)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              >
                {SKILLS.map((s) => (
                  <motion.span key={s} variants={fadeUpChild}>
                    <Badge>{s}</Badge>
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                variants={staggerParent(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Experience</h4>
                {EXPERIENCE.map((e) => (
                  <motion.div key={e.company} variants={fadeUpChild}>
                    <ExperienceItem {...e} />
                  </motion.div>
                ))}
              </motion.div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;
