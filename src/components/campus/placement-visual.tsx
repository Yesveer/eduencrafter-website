"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, GraduationCap, LineChart, MessagesSquare, Sparkles, Users } from "lucide-react";

/* Generic illustration for Placement & Industry Connect: campus and industry joined by a living link,
   with the five broad support areas around it. It deliberately shows no process, data or dashboard. */

const areas = [
  { icon: Sparkles, label: "Student Employability", pos: "left-[2%] top-[8%]" },
  { icon: MessagesSquare, label: "Career Preparation", pos: "right-[2%] top-[4%]" },
  { icon: Users, label: "Industry Engagement", pos: "right-[0%] bottom-[22%]" },
  { icon: Briefcase, label: "Placement Support", pos: "left-[0%] bottom-[18%]" },
  { icon: LineChart, label: "Progress & Insights", pos: "left-1/2 -translate-x-1/2 bottom-[0%]" },
];

function Node({ icon: Icon, label, sub, delay }: { icon: React.ElementType; label: string; sub: string; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.6 }} className="relative flex flex-col items-center">
      <span className="absolute inset-0 -z-10 m-auto size-24 animate-pulse-ring rounded-full bg-brand/25" style={{ animationDelay: `${delay}s` }} />
      <span className="grid size-20 place-items-center rounded-3xl bg-brand-gradient text-white shadow-[0_20px_50px_-15px_rgb(var(--glow)/0.8)] sm:size-24">
        <Icon className="size-9 sm:size-11" />
      </span>
      <span className="mt-3 font-display text-base font-bold">{label}</span>
      <span className="text-xs text-muted">{sub}</span>
    </motion.div>
  );
}

export function PlacementHeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="absolute inset-[22%] animate-pulse rounded-full bg-accent/10 blur-3xl" />

      {/* campus ↔ industry link */}
      <div className="absolute inset-x-[6%] top-1/2 flex -translate-y-1/2 items-center justify-between">
        <Node icon={GraduationCap} label="Campus" sub="Students & T&P team" delay={0.3} />
        <div className="relative mx-2 h-1 flex-1 rounded-full bg-line sm:mx-4">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ delay: 0.8, duration: 1.2, ease: "easeInOut" }} />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_rgb(var(--glow-accent)/0.55)]"
              animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 1.4 + i * 0.8, ease: "easeInOut" }}
            />
          ))}
        </div>
        <Node icon={Building2} label="Industry" sub="Employers & experts" delay={0.5} />
      </div>

      {/* support areas */}
      {areas.map((a, i) => (
        <motion.div key={a.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.15, duration: 0.5 }} className={`absolute ${a.pos}`}>
          <div className="glass animate-float flex items-center gap-2 rounded-2xl px-3 py-2 shadow-lg" style={{ animationDelay: `${-i * 1.2}s` }}>
            <span className="grid size-7 place-items-center rounded-lg bg-brand/10 text-brand">
              <a.icon className="size-4" />
            </span>
            <span className="whitespace-nowrap text-xs font-semibold">{a.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
