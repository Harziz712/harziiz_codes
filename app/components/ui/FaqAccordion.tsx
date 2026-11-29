"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/data";
import { fadeUpChild, staggerParent } from "../motion/Reveal";

const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <motion.div
      className="w-full space-y-3"
      variants={staggerParent(0.06)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {FAQS.map((item, index) => {
        const open = activeIndex === index;
        const id = `faq-${index}`;
        return (
          <motion.div
            key={item.question}
            variants={fadeUpChild}
            className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
              open ? "bg-neutral-900 border-neutral-700" : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
            }`}
          >
            <button
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setActiveIndex(open ? null : index)}
              aria-expanded={open}
              aria-controls={id}
            >
              <span className="text-base font-medium">{item.question}</span>
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800"
              >
                <Plus className="w-4 h-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={id}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.25 } }}
                >
                  <p className="px-6 pb-5 text-sm text-neutral-400 leading-relaxed">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default FAQAccordion;
