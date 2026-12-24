"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import type { Project } from "@/lib/data";

const LinkButtons = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="px-4 py-2 bg-white text-black rounded-full text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-200 transition-colors"
    >
      <Github size={16} /> Code
    </a>
    {project.link && (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-neutral-800 border border-neutral-600 text-white rounded-full text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-700 transition-colors"
      >
        <Globe size={16} /> Live site
      </a>
    )}
  </div>
);

/**
 * Project tile.
 * Desktop: subtle 3D tilt toward the cursor (React Bits "TiltedCard" idea) + details overlay on hover.
 * Touch: tap opens a dialog with details and links.
 */
export function ProjectCard({ project, className = "", priority = false }: { project: Project; className?: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const image = (
    <Image
      src={project.image}
      alt={project.alt}
      fill
      priority={priority}
      sizes="(min-width: 768px) 45vw, 100vw"
      className={`object-cover ${project.imagePosition ?? "object-top"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
    />
  );

  return (
    <div className={`[perspective:1200px] ${className}`}>
      {/* Touch devices: tap for details */}
      <Dialog>
        <DialogTrigger asChild>
          <button
            className="md:hidden group relative block w-full h-full min-h-[240px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 text-left"
            aria-label={`Open details for ${project.title}`}
          >
            {image}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-12">
              <p className="text-white font-semibold flex items-center gap-1">
                {project.title} <ArrowUpRight size={16} />
              </p>
              <p className="text-neutral-400 text-xs">{project.stack.join(" · ")}</p>
            </div>
          </button>
        </DialogTrigger>
        <DialogContent
          data-lenis-prevent
          className="max-w-sm rounded-2xl bg-gradient-to-br from-neutral-900 to-black border border-neutral-800 text-white"
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">{project.title}</DialogTitle>
            <DialogDescription className="text-neutral-500 text-xs">{project.stack.join(" · ")}</DialogDescription>
          </DialogHeader>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">{image}</div>
          <p className="text-sm text-neutral-300">{project.description}</p>
          <LinkButtons project={project} />
        </DialogContent>
      </Dialog>

      {/* Desktop: tilt + hover overlay */}
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="hidden md:block group relative h-full overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 p-3 will-change-transform"
      >
        <div className="relative h-full w-full overflow-hidden rounded-2xl">
          {image}
          <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/75" />

          {/* Title chip (always visible) */}
          <div className="absolute left-4 top-4 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs font-medium text-white transition-opacity duration-300 group-hover:opacity-0">
            {project.title}
          </div>

          {/* Details (on hover) */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 translate-y-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0">
            <p className="text-xs text-neutral-400 mb-2">{project.stack.join(" · ")}</p>
            <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
            <p className="text-neutral-300 text-sm mb-5 max-w-lg line-clamp-3">{project.description}</p>
            <LinkButtons project={project} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
