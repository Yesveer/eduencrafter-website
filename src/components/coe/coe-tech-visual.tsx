"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { coeAreas } from "@/data/coe";

/* Generic CoE illustration: the key technology areas (from the client's content document) circling a
   Centre of Excellence hub. No lab plans, timelines, certifications or vendor branding. */


export function CoeTechVisual() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % coeAreas.length), 2200);
    return () => clearInterval(t);
  }, [paused]);
  const A = coeAreas[i];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-full" onMouseLeave={() => setPaused(false)}>
      <div aria-hidden className="absolute inset-[14%] rounded-full bg-brand/15 blur-3xl" />
      <div aria-hidden className="absolute inset-[9%] rounded-full border border-line" />
      <div aria-hidden className="absolute inset-[27%] rounded-full border border-dashed border-brand/30" style={{ animation: "orbit 30s linear infinite" }} />

      {coeAreas.map((a, k) => {
        const r = ((k * 45 - 90) * Math.PI) / 180;
        const x = +(50 + 41 * Math.cos(r)).toFixed(3);
        const y = +(50 + 41 * Math.sin(r)).toFixed(3);
        const on = k === i;
        return (
          <button
            key={a.label}
            type="button"
            aria-label={a.label}
            aria-pressed={on}
            onMouseEnter={() => {
              setPaused(true);
              setI(k);
            }}
            onClick={() => {
              setPaused(true);
              setI(k);
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <motion.span
              animate={{ scale: on ? 1.18 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className={`grid size-11 place-items-center rounded-2xl border shadow-lg transition-colors sm:size-12 ${on ? "border-transparent bg-accent-gradient text-white" : "border-line bg-surface text-brand"}`}
            >
              <a.icon className="size-5 sm:size-6" />
            </motion.span>
          </button>
        );
      })}

      <div className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/25" />
        <div className="relative grid aspect-square place-items-center rounded-full bg-brand-gradient p-4 text-center text-white shadow-[0_24px_60px_-18px_rgb(var(--glow)/0.85)]">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">Centre of Excellence</div>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="mt-2">
                <A.icon className="mx-auto size-7 sm:size-8" />
                <div className="mt-1.5 font-display text-xs font-bold leading-snug sm:text-sm">{A.label}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
