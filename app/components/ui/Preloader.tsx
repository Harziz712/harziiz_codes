"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { LINKS } from "@/lib/data";

const SESSION_KEY = "hz-preloaded";
const INTRO_EVENT = "hz:intro-done";

/** True once the intro has finished (or was skipped), so the hero can animate in right after it. */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.introDone === "1") {
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener(INTRO_EVENT, on);
    return () => window.removeEventListener(INTRO_EVENT, on);
  }, []);
  return done;
}

function announceIntroDone() {
  document.documentElement.dataset.introDone = "1";
  window.dispatchEvent(new Event(INTRO_EVENT));
}
const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Intro screen: shows once per browser session (not on every refresh),
 * lasts about 1.8s total, and locks scrolling while visible.
 * The inline script in layout.tsx hides it before paint for returning visitors.
 */
const Preloader = () => {
  const [phase, setPhase] = useState<"loading" | "opening" | "done">("loading");
  const progress = useMotionValue(0);
  const width = useTransform(progress, (v) => `${v}%`);
  const label = useTransform(progress, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (seen) {
      setPhase("done");
      announceIntroDone();
      return;
    }

    const root = document.documentElement;
    root.style.overflow = "hidden";

    const controls = animate(progress, 100, {
      duration: 1.1,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setPhase("opening"),
    });
    return () => {
      controls.stop();
      root.style.overflow = "";
    };
  }, [progress]);

  useEffect(() => {
    if (phase !== "opening") return;
    // Let the hero start animating while the doors slide away.
    const early = setTimeout(announceIntroDone, 250);
    const t = setTimeout(() => {
      setPhase("done");
      document.documentElement.style.overflow = "";
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
    }, 700);
    return () => {
      clearTimeout(early);
      clearTimeout(t);
    };
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          id="preloader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-white"
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* Doors */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-neutral-950"
            animate={{ x: phase === "opening" ? "-100%" : "0%" }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-neutral-950"
            animate={{ x: phase === "opening" ? "100%" : "0%" }}
            transition={{ duration: 0.8, ease: EASE }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center"
            animate={phase === "opening" ? { opacity: 0, scale: 0.96, filter: "blur(6px)" } : {}}
            transition={{ duration: 0.35 }}
          >
            <motion.h1
              className="text-2xl md:text-4xl font-bold text-center px-4 mb-6"
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Welcome to{" "}
              <span className="text-neutral-400 font-vibes font-normal text-4xl md:text-6xl">
                Harziiz&apos;s Space
              </span>
            </motion.h1>

            <motion.div
              className="flex gap-3 mb-8"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
            >
              {[
                { Icon: Twitter, href: LINKS.twitter, label: "X (Twitter)" },
                { Icon: Linkedin, href: LINKS.linkedin, label: "LinkedIn" },
                { Icon: Github, href: LINKS.github, label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  variants={{
                    hidden: { opacity: 0, y: 12, scale: 0.9 },
                    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 400, damping: 22 } },
                  }}
                  className="w-10 h-10 bg-neutral-900 border border-neutral-700 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>

            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-white/80 rounded-full" style={{ width }} />
            </div>
            <motion.span className="mt-3 text-xs text-neutral-500 tabular-nums">{label}</motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
