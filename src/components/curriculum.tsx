"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Module } from "@/data/courses";

export function Curriculum({ modules }: { modules: Module[] }) {
  const [open, setOpen] = useState(0);
  const max = Math.max(...modules.map((m) => m.hours));
  const total = modules.reduce((a, m) => a + m.hours, 0);

  return (
    <div className="mt-8 space-y-3">
      {modules.map((m, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`overflow-hidden rounded-2xl border bg-surface transition-colors ${isOpen ? "border-brand/40" : "border-line"}`}
          >
            <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-5 text-left">
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl font-display font-extrabold transition-colors ${isOpen ? "bg-brand-gradient text-white" : "bg-surface-2"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wider text-brand">Module {i + 1}</span>
                <span className="block font-display font-bold leading-snug sm:text-lg">{m.title}</span>
              </span>
              <span className="hidden shrink-0 rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold sm:block">{m.hours} hrs</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                <ChevronDown className="size-5 text-muted" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }}>
                  <div className="px-5 pb-6">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Live sessions, guided labs and a project deliverable</span>
                      <span className="font-semibold text-fg">{Math.round((m.hours / total) * 100)}% of program</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
                      <motion.div
                        className="h-full rounded-full bg-brand-gradient"
                        initial={{ width: 0 }}
                        animate={{ width: `${(m.hours / max) * 100}%` }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
