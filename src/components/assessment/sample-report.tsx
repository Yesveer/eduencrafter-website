"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ShieldCheck, ThumbsUp, TrendingDown, User, Users } from "lucide-react";

const sections = [
  { l: "Quantitative aptitude", v: 82 },
  { l: "Logical reasoning", v: 74 },
  { l: "Verbal ability", v: 68 },
  { l: "Coding (DSA)", v: 88 },
  { l: "SQL", v: 59 },
];
const histo = [2, 5, 9, 16, 24, 31, 27, 19, 11, 6];
const gaps = [
  { l: "SQL joins & aggregation", v: 58 },
  { l: "Data interpretation", v: 46 },
  { l: "Dynamic programming", v: 41 },
];

function Candidate() {
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white"><User className="size-6" /></span>
          <div>
            <div className="font-display font-bold">Candidate #A1042</div>
            <div className="text-xs text-muted">Campus Placement Track</div>
          </div>
        </div>
        <div className="relative mx-auto size-40">
          <svg viewBox="0 0 36 36" className="size-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="2.6" />
            <motion.circle cx="18" cy="18" r="15.9" fill="none" stroke="url(#rg)" strokeWidth="2.6" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.84 }} viewport={{ once: true }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} />
            <defs><linearGradient id="rg"><stop stopColor="var(--brand)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient></defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="font-display text-4xl font-extrabold">84<span className="text-lg">th</span></div>
              <div className="text-xs text-muted">percentile</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400"><ShieldCheck className="size-4" /> Integrity 98 · clean session</div>
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted">Section scores</div>
        <div className="mt-3 space-y-3">
          {sections.map((s, i) => (
            <div key={s.l}>
              <div className="flex justify-between text-sm"><span className="font-medium">{s.l}</span><span className="font-bold">{s.v}%</span></div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface-2">
                <motion.div className={`h-full rounded-full ${s.v < 65 ? "bg-accent-gradient" : "bg-brand-gradient"}`} initial={{ width: 0 }} whileInView={{ width: `${s.v}%` }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.1, duration: 0.9 }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line p-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"><ThumbsUp className="size-3.5" /> Strengths</div>
            <div className="mt-2 flex flex-wrap gap-1.5">{["Arrays & hashing", "Time & work", "Series"].map((t) => <span key={t} className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium">{t}</span>)}</div>
          </div>
          <div className="rounded-2xl border border-line p-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-accent"><TrendingDown className="size-3.5" /> Improve next</div>
            <div className="mt-2 flex flex-wrap gap-1.5">{["SQL joins", "Reading comprehension", "Graphs"].map((t) => <span key={t} className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-medium">{t}</span>)}</div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-brand/8 p-3 text-sm font-semibold"><Award className="size-5 text-brand" /> Recommendation: shortlist for technical interview</div>
      </div>
    </div>
  );
}

function Cohort() {
  const max = Math.max(...histo);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <div className="flex items-end justify-between">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Score distribution · 150 students</div>
          <div className="text-xs text-muted">cut-off 60%</div>
        </div>
        <div className="relative mt-4 flex h-48 items-end gap-1.5">
          <div className="absolute bottom-0 top-0 border-l-2 border-dashed border-accent" style={{ left: "60%" }} />
          {histo.map((h, i) => (
            <motion.div key={i} className={`flex-1 rounded-t-lg ${i >= 6 ? "bg-brand-gradient" : "bg-line"}`} initial={{ height: 0 }} whileInView={{ height: `${(h / max) * 100}%` }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-muted"><span>0%</span><span>50%</span><span>100%</span></div>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[["Avg score", "61%"], ["Cleared cut-off", "42%"], ["Avg integrity", "96"], ["Flagged", "3 sessions"]].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-surface-2/70 p-3">
              <div className="text-[11px] text-muted">{k}</div>
              <div className="font-display text-lg font-extrabold">{v}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Top batch skill gaps</div>
          <div className="mt-2 space-y-2.5">
            {gaps.map((g, i) => (
              <div key={g.l}>
                <div className="flex justify-between text-xs"><span>{g.l}</span><span className="font-bold text-accent">{g.v}% below target</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
                  <motion.div className="h-full rounded-full bg-accent-gradient" initial={{ width: 0 }} whileInView={{ width: `${g.v}%` }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SampleReport() {
  const [tab, setTab] = useState<"c" | "b">("c");
  return (
    <div className="mt-12 overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.5)]">
      <div className="flex flex-col gap-3 border-b border-line bg-surface-2/60 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-full border border-line bg-surface p-1">
          {[
            { k: "c" as const, l: "Candidate report", i: User },
            { k: "b" as const, l: "Batch analytics", i: Users },
          ].map((t) => (
            <button key={t.k} onClick={() => setTab(t.k)} className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${tab === t.k ? "text-white" : "text-muted"}`}>
              {tab === t.k && <motion.span layoutId="rep-tab" className="absolute inset-0 rounded-full bg-brand-gradient" />}
              <t.i className="relative size-4" />
              <span className="relative">{t.l}</span>
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-muted">Sample report · illustrative data</span>
      </div>
      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
            {tab === "c" ? <Candidate /> : <Cohort />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
