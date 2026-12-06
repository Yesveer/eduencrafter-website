"use client";

import { motion } from "framer-motion";
import { Building, Laptop, Shuffle, Terminal } from "lucide-react";
import { Stagger, StaggerItem } from "../motion";

function Wave() {
  return (
    <div className="flex h-10 items-end gap-1">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="w-1.5 rounded-full bg-brand-gradient"
          animate={{ height: ["20%", `${40 + ((i * 37) % 60)}%`, "30%"] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatType: "mirror", delay: i * 0.07 }}
        />
      ))}
    </div>
  );
}

function Seats() {
  return (
    <div className="grid w-fit grid-cols-7 gap-1.5">
      {Array.from({ length: 21 }).map((_, i) => (
        <motion.span
          key={i}
          className="size-3 rounded-full bg-brand"
          animate={{ opacity: [0.18, 1, 0.18] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: (i % 7) * 0.12 + Math.floor(i / 7) * 0.3 }}
        />
      ))}
    </div>
  );
}

function Split() {
  return (
    <div className="relative flex h-10 w-full items-center overflow-hidden rounded-xl border border-line">
      <motion.div className="h-full bg-brand-gradient" animate={{ width: ["35%", "65%", "35%"] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />
      <div className="h-full flex-1 bg-accent-gradient" />
      <span className="absolute left-3 text-[11px] font-bold text-white">Online</span>
      <span className="absolute right-3 text-[11px] font-bold text-white">On-site</span>
    </div>
  );
}

function Loop() {
  return (
    <div className="flex items-center gap-2 font-mono text-[11px]">
      <span className="text-muted">lab-07</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: ["0%", "100%"] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }} />
      </div>
      <motion.span className="font-bold text-emerald-500" animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.7, 0.8, 0.95, 1] }}>
        ✓ pass
      </motion.span>
    </div>
  );
}

const formats = [
  { icon: Laptop, title: "Live Online Cohorts", text: "Interactive virtual classrooms for distributed and global teams.", V: Wave },
  { icon: Building, title: "On-site at Your Office", text: "Instructor-led sessions in your campus, ODC or training centre.", V: Seats },
  { icon: Shuffle, title: "Hybrid / Blended", text: "Mix on-site workshops with live online sessions to fit delivery schedules.", V: Split },
  { icon: Terminal, title: "Self-paced + Sandbox Labs", text: "Guided labs in cloud sandboxes that mirror your stack, available any time.", V: Loop },
];

export function Formats() {
  return (
    <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {formats.map((f) => (
        <StaggerItem key={f.title}>
          <div className="spin-border group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-transform duration-500 hover:-translate-y-1.5">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <f.icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            <div className="mt-auto pt-6">
              <f.V />
            </div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
