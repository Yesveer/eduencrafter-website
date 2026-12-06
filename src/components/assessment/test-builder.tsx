"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Brain, Calculator, Cloud, Code2, Cpu, Database, MessageSquareText, NotebookPen, Plus, X } from "lucide-react";

const blocks = [
  { id: "quant", icon: Calculator, name: "Quantitative aptitude", type: "MCQ", q: 20, min: 25 },
  { id: "logic", icon: Brain, name: "Logical reasoning", type: "MCQ", q: 15, min: 20 },
  { id: "verbal", icon: MessageSquareText, name: "Verbal ability", type: "MCQ", q: 15, min: 15 },
  { id: "cs", icon: Cpu, name: "Core CS (OS, DBMS, CN)", type: "MCQ", q: 20, min: 20 },
  { id: "dsa", icon: Code2, name: "Coding: DSA problems", type: "Coding", q: 2, min: 45 },
  { id: "sql", icon: Database, name: "SQL queries", type: "Coding", q: 5, min: 15 },
  { id: "cloud", icon: Cloud, name: "Cloud & DevOps scenarios", type: "Scenario", q: 2, min: 20 },
  { id: "nb", icon: NotebookPen, name: "Python / ML notebook", type: "Notebook", q: 1, min: 30 },
];

const presets: Record<string, string[]> = {
  "Campus placement": ["quant", "logic", "verbal", "dsa"],
  "SDE hiring": ["cs", "dsa", "sql"],
  "Data & ML role": ["quant", "sql", "nb"],
  "Cloud engineer": ["cs", "cloud", "sql"],
};

/** Click-to-build test blueprint with live totals. */
export function TestBuilder() {
  const [picked, setPicked] = useState<string[]>(presets["Campus placement"]);
  const [level, setLevel] = useState(1);
  const chosen = picked.map((id) => blocks.find((b) => b.id === id)!);
  const totalQ = chosen.reduce((a, b) => a + b.q, 0);
  const totalMin = chosen.reduce((a, b) => a + b.min, 0);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <LayoutGroup>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-[2rem] border border-line bg-surface p-5 sm:p-7">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Start from a preset</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {Object.keys(presets).map((p) => {
              const on = presets[p].length === picked.length && presets[p].every((x) => picked.includes(x));
              return (
                <button key={p} onClick={() => setPicked(presets[p])} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${on ? "border-transparent bg-accent-gradient text-white" : "border-line hover:border-brand/40"}`}>
                  {p}
                </button>
              );
            })}
          </div>
          <div className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">Question bank sections</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
            {blocks.map((b) => {
              const on = picked.includes(b.id);
              return (
                <motion.button
                  key={b.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggle(b.id)}
                  className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${on ? "border-brand/40 bg-brand/8" : "border-line hover:-translate-y-0.5 hover:border-brand/30"}`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${on ? "bg-brand-gradient text-white" : "bg-surface-2 text-brand"}`}><b.icon className="size-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{b.name}</span>
                    <span className="block text-[11px] text-muted">{b.type} · {b.q} Q · {b.min} min</span>
                  </span>
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full transition-transform ${on ? "rotate-45 bg-brand text-white" : "bg-surface-2"}`}><Plus className="size-3.5" /></span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-5 sm:p-7">
          <div aria-hidden className="absolute -right-20 -top-20 size-56 animate-blob rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent">Test blueprint</div>
              <div className="font-display text-xl font-extrabold">Your assessment</div>
            </div>
            <div className="flex rounded-full border border-line p-0.5 text-[11px] font-semibold">
              {["Easy", "Medium", "Hard"].map((l, k) => (
                <button key={l} onClick={() => setLevel(k)} className={`relative rounded-full px-3 py-1 ${level === k ? "text-white" : "text-muted"}`}>
                  {level === k && <motion.span layoutId="lvl" className="absolute inset-0 rounded-full bg-brand-gradient" />}
                  <span className="relative">{l}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-3">
            {[
              { k: "Sections", v: chosen.length },
              { k: "Questions", v: totalQ },
              { k: "Minutes", v: totalMin },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl bg-surface-2/70 p-3 text-center">
                <motion.div key={s.v} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-extrabold text-brand">{s.v}</motion.div>
                <div className="text-[11px] text-muted">{s.k}</div>
              </div>
            ))}
          </div>

          <div className="relative mt-5 min-h-56 space-y-2">
            <AnimatePresence initial={false}>
              {chosen.map((b, k) => (
                <motion.div
                  key={b.id}
                  layout
                  initial={{ opacity: 0, x: -30, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-bg/60 p-3"
                >
                  <span className="grid size-7 place-items-center rounded-lg bg-accent-gradient text-xs font-extrabold text-white">{k + 1}</span>
                  <span className="flex-1 text-sm font-semibold">{b.name}</span>
                  <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-surface-2 sm:block">
                    <motion.div className="h-full rounded-full bg-brand-gradient" initial={{ width: 0 }} animate={{ width: `${(b.min / Math.max(totalMin, 1)) * 100}%` }} />
                  </div>
                  <span className="w-14 text-right text-xs text-muted">{b.min} min</span>
                  <button onClick={() => toggle(b.id)} aria-label={`Remove ${b.name}`} className="text-muted hover:text-red-500"><X className="size-4" /></button>
                </motion.div>
              ))}
            </AnimatePresence>
            {chosen.length === 0 && <div className="grid h-40 place-items-center rounded-2xl border border-dashed border-line text-sm text-muted">Add sections from the left to build a test</div>}
          </div>
          <p className="relative mt-4 text-xs text-muted">Every section can be randomised per candidate and mixed with your own questions via Excel / CSV upload.</p>
        </div>
      </div>
    </LayoutGroup>
  );
}
