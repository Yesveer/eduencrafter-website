"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarRange, Pause, Play } from "lucide-react";
import type { Module } from "@/data/courses";

/**
 * Drag through the program week by week. Weeks are split across modules in proportion to each module's hours.
 */
export function WeekExplorer({ modules, weeks }: { modules: Module[]; weeks: number }) {
  const total = modules.reduce((a, m) => a + m.hours, 0);
  // week -> module index, proportional to hours
  const map: number[] = [];
  let acc = 0;
  modules.forEach((m, i) => {
    acc += m.hours;
    while (map.length < Math.round((acc / total) * weeks)) map.push(i);
  });
  while (map.length < weeks) map.push(modules.length - 1);

  const [w, setW] = useState(1);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setW((v) => (v >= weeks ? 1 : v + 1)), 700);
    return () => clearInterval(t);
  }, [play, weeks]);

  const mi = map[w - 1];
  const m = modules[mi];
  const hoursDone = Math.round((w / weeks) * total);

  return (
    <div className="mt-8 rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-display font-bold"><CalendarRange className="size-5 text-brand" /> Week-by-week explorer</div>
        <button onClick={() => setPlay((p) => !p)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-fg">
          {play ? <Pause className="size-3.5" /> : <Play className="size-3.5" />} {play ? "Pause" : "Play"}
        </button>
      </div>

      <div className="mt-6 flex gap-1">
        {map.map((mod, k) => (
          <button
            key={k}
            onClick={() => {
              setW(k + 1);
              setPlay(false);
            }}
            aria-label={`Week ${k + 1}`}
            className={`h-8 flex-1 rounded-md transition-all duration-300 ${k < w ? (mod % 2 ? "bg-accent-gradient" : "bg-brand-gradient") : "bg-surface-2 hover:bg-line"} ${k === w - 1 ? "scale-y-125 shadow-lg" : ""}`}
          />
        ))}
      </div>
      <input
        type="range"
        min={1}
        max={weeks}
        value={w}
        onChange={(e) => {
          setW(+e.target.value);
          setPlay(false);
        }}
        aria-label="Select week"
        className="mt-3 w-full accent-[var(--accent)]"
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-[140px_1fr]">
        <div className="rounded-2xl bg-surface-2/70 p-4 text-center">
          <div className="text-xs text-muted">Week</div>
          <motion.div key={w} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-4xl font-extrabold text-brand">{w}</motion.div>
          <div className="text-xs text-muted">of {weeks}</div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={mi} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="rounded-2xl border border-line p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">Module {mi + 1} · {m.hours} hrs</div>
            <div className="mt-1 font-display text-lg font-bold">{m.title}</div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span>Program progress</span>
              <span className="font-bold text-fg">~{hoursDone} of {total} hrs</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
              <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: `${(w / weeks) * 100}%` }} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
