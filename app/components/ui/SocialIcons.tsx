"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export const SocialIcon = ({ icon: Icon, href, label }: { icon: LucideIcon; href: string; label: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.92 }}
    transition={{ type: "spring", stiffness: 400, damping: 18 }}
    className="w-10 h-10 bg-neutral-800 border border-neutral-700 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors"
  >
    <Icon size={18} />
  </motion.a>
);
