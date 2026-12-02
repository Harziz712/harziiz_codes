"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";
import { MobileMenu } from "./ui/MobileMenu";
import { NAV_ITEMS } from "@/lib/data";

/** Which section is currently on screen, for the nav highlight. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

const SECTION_IDS = ["home", "profile", ...NAV_ITEMS.map((n) => n.href.split("#")[1])];

export const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection(SECTION_IDS);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const pathname = usePathname();
  // On /projects, highlight "Projects"; on the homepage, highlight the section in view.
  const current = pathname?.startsWith("/projects") ? "/#projects" : active ? `/#${active}` : null;
  const highlight = hovered ?? current;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl px-4 md:px-6 rounded-full border flex justify-between items-center transition-all duration-500 ${
          scrolled
            ? "top-3 py-2 bg-black/80 border-neutral-800 backdrop-blur-xl shadow-lg shadow-black/40"
            : "top-6 py-3 bg-black/50 border-neutral-800/70 backdrop-blur-md"
        }`}
      >
        <Link href="/#home" className="text-white font-semibold text-2xl tracking-tight">
          Harziiz
        </Link>

        <nav className="hidden md:flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHovered(item.href)}
              className="relative px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              {highlight === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="hidden md:inline-flex group rounded-full border border-white text-white px-5 py-2 text-sm items-center gap-2 hover:bg-white hover:text-black transition-colors"
        >
          <Sparkles className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
          Hire me
        </Link>

        <button
          className="md:hidden p-1"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMobileOpen}
        >
          <Menu className="text-white w-6 h-6" />
        </button>
      </motion.header>

      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
};
