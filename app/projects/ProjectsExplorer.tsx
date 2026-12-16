"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Bot, Code2, Github, Globe, Layers, Lock, Workflow, type LucideIcon } from "lucide-react";
import BlurText from "../components/motion/BlurText";
import SpotlightCard from "../components/motion/SpotlightCard";
import { Reveal, EASE_OUT } from "../components/motion/Reveal";
import { StylishBadge } from "../components/ui/Badge";
import CtaButtons from "../components/ui/CtaButtons";
import { ALL_PROJECTS, PROJECT_FILTERS, type ProjectEntry } from "@/lib/data";

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Website: Globe,
  "Web App": Code2,
  SaaS: Layers,
  AI: Bot,
  Automation: Workflow,
};

function ProjectTile({ project }: { project: ProjectEntry }) {
  const Icon = CATEGORY_ICON[project.category] ?? Code2;
  const hasLinks = project.link || project.github;

  return (
    <SpotlightCard className="group h-full flex flex-col rounded-3xl border border-neutral-800 bg-neutral-900 hover:border-neutral-600 transition-colors">
      {/* Visual */}
      <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-2xl">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.alt ?? project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover ${project.imagePosition ?? "object-top"} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#2a2a2a,#0a0a0a_70%)] flex items-center justify-center">
            <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:28px_28px]" />
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-neutral-700 bg-neutral-900/80 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
              <Icon className="h-7 w-7 text-neutral-200" />
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] text-white">
          {project.category}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          {project.period && <span className="shrink-0 text-xs text-neutral-500 tabular-nums">{project.period}</span>}
        </div>
        {project.role && <p className="text-xs text-neutral-500 mt-1">{project.role}</p>}
        <p className="mt-3 text-sm text-neutral-300 leading-relaxed flex-1">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span key={s} className="rounded-full border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-[11px] text-neutral-400">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-5 border-t border-neutral-800 flex flex-wrap gap-2">
          {hasLinks ? (
            <>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-black hover:bg-neutral-200 transition-colors"
                >
                  <Globe size={14} /> Live site
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-800 px-4 py-2 text-xs font-medium text-white hover:bg-neutral-700 transition-colors"
                >
                  <Github size={14} /> Code
                </a>
              )}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
              <Lock size={13} /> Client project · details on request
            </span>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<string>("All");
  const visible = useMemo(
    () => (filter === "All" ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );
  const count = (f: string) => (f === "All" ? ALL_PROJECTS.length : ALL_PROJECTS.filter((p) => p.category === f).length);

  return (
    <main className="relative bg-black text-white px-4 md:px-8 lg:px-20 pt-36 pb-24 min-h-screen">
      {/* soft glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto">
        <Reveal blur={false} y={8}>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back home
          </Link>
        </Reveal>

        <div className="flex flex-col gap-5 mb-12">
          <Reveal blur={false} y={12}>
            <StylishBadge>Portfolio</StylishBadge>
          </Reveal>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
            <BlurText text="All" immediate className="mr-4" />
            <BlurText text="Projects" immediate className="text-neutral-500" delay={0.1} />
          </h1>
          <Reveal delay={0.2} y={12}>
            <p className="text-neutral-400 max-w-2xl md:text-lg">
              Everything I&apos;ve built and shipped: live websites, SaaS platforms, AI agents and automations for
              teams and clients around the world.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.25} y={12}>
          <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active ? "text-black" : "text-neutral-300 hover:text-white border border-neutral-800 hover:border-neutral-600"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {f} <span className={active ? "text-black/50" : "text-neutral-600"}>{count(f)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(6px)", transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: EASE_OUT }}
              >
                <ProjectTile project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Closing CTA */}
        <Reveal className="mt-20">
          <div className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-black p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
                Have a project in mind? <span className="text-neutral-500">Let&apos;s build it.</span>
              </h2>
              <p className="text-neutral-400 text-sm mt-2">Message me on WhatsApp. I usually reply the same day.</p>
            </div>
            <CtaButtons showProjects={false} />
          </div>
        </Reveal>
      </div>
    </main>
  );
}
