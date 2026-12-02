"use client";

import { useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/lib/data";
import Link from "next/link";

const MotionLink = motion.create(Link);

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const MobileMenu = ({ isOpen, onClose }: Props) => {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[98] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed top-4 left-4 right-4 z-[99] origin-top rounded-3xl bg-neutral-950/95 border border-neutral-800 backdrop-blur-xl p-6"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-white font-bold text-xl">Harziiz</span>
              <button onClick={onClose} aria-label="Close menu" className="p-1">
                <X className="text-white w-6 h-6" />
              </button>
            </div>

            <motion.nav
              className="flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
            >
              {NAV_ITEMS.map((item) => (
                <MotionLink
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  className="py-3 text-2xl font-medium text-white border-b border-neutral-900"
                >
                  {item.label}
                </MotionLink>
              ))}

              <MotionLink
                href="/#contact"
                onClick={onClose}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                className="mt-8 w-full rounded-full bg-white text-black py-3 flex items-center justify-center gap-2 font-medium"
              >
                <Sparkles className="h-4 w-4" /> Hire me now
              </MotionLink>
            </motion.nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
