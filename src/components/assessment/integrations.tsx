"use client";

import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";

// From the original site's FAQ: LMS and ATS integrations plus Excel / CSV upload.
const nodes = [
  { l: "Moodle", g: "LMS", a: 200 },
  { l: "Blackboard", g: "LMS", a: 160 },
  { l: "Canvas", g: "LMS", a: 240 },
  { l: "Greenhouse", g: "ATS", a: 340 },
  { l: "Lever", g: "ATS", a: 20 },
  { l: "Darwinbox", g: "ATS", a: 300 },
  { l: "Workday", g: "ATS", a: 60 },
  { l: "Excel / CSV", g: "Data", a: 110 },
];

const pos = (a: number) => {
  const r = (a * Math.PI) / 180;
  return { x: +(50 + 40 * Math.cos(r)).toFixed(2), y: +(50 + 38 * Math.sin(r)).toFixed(2) };
};

export function Integrations() {
  return (
    <div className="relative mx-auto mt-12 aspect-[4/3] w-full max-w-3xl sm:aspect-[16/9]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        {nodes.map((n, i) => {
          const p = pos(n.a);
          return (
            <line key={n.l} x1="50" y1="50" x2={p.x} y2={p.y} stroke={n.g === "ATS" ? "rgb(var(--glow-accent))" : "rgb(var(--glow))"} strokeOpacity="0.55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" style={{ animation: `dash-flow ${1.4 + (i % 3) * 0.5}s linear infinite` }} />
          );
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-3xl bg-brand/30" />
        <span className="absolute inset-0 animate-pulse-ring rounded-3xl bg-accent/25 [animation-delay:1.2s]" />
        <div className="relative flex items-center gap-2 rounded-3xl bg-brand-gradient px-4 py-3 text-sm font-bold text-white shadow-xl sm:px-6 sm:py-4 sm:text-base">
          <ClipboardCheck className="size-5" /> EduEncrafters Assess
        </div>
      </div>
      {nodes.map((n, i) => {
        const p = pos(n.a);
        return (
          <motion.div
            key={n.l}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, type: "spring" }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.3 }}
              className="rounded-2xl border border-line bg-surface px-3 py-2 text-center shadow-lg"
            >
              <div className="text-xs font-bold sm:text-sm">{n.l}</div>
              <div className={`text-[10px] font-semibold ${n.g === "ATS" ? "text-accent" : "text-brand"}`}>{n.g}</div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
