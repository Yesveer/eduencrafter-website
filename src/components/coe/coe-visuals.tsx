"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Bot, Brain, CheckCircle2, Cloud, Cpu, Database, GraduationCap, Infinity as InfinityIcon, School, ShieldCheck } from "lucide-react";

/* ---------- hero: campus lab blueprint ---------- */

const heroLabs = [
  { l: "Cloud Lab", icon: Cloud },
  { l: "AI / ML Lab", icon: Brain },
  { l: "DevOps Lab", icon: InfinityIcon },
  { l: "Cyber Lab", icon: ShieldCheck },
];

export function CoeHeroVisual() {
  const [week, setWeek] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWeek((w) => (w + 1) % 11), 900);
    return () => clearInterval(t);
  }, []);
  const w = Math.min(week, 8);
  const phase = w <= 2 ? "Needs audit" : w <= 4 ? "MoU & blueprint" : w <= 6 ? "Lab setup" : "Faculty enablement";
  const labsOn = w < 5 ? 0 : w === 5 ? 2 : 4;

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto w-full max-w-lg">
      <div aria-hidden className="absolute -inset-8 -z-10 animate-pulse rounded-[3rem] bg-brand/15 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-surface-2/70 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-bold"><School className="size-4 text-brand" /> Campus CoE blueprint</div>
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">Week {w} / 8</span>
        </div>
        <div className="relative p-5 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:20px_20px]">
          <div className="grid grid-cols-2 gap-3">
            {heroLabs.map((lab, i) => {
              const on = i < labsOn;
              return (
                <motion.div
                  key={lab.l}
                  animate={{ scale: on ? 1 : 0.97 }}
                  className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-4 transition-colors duration-500 ${on ? "border-brand bg-brand/8" : "border-line bg-surface/60"}`}
                >
                  <lab.icon className={`size-6 transition-colors ${on ? "text-brand" : "text-muted"}`} />
                  <div className="mt-2 text-sm font-bold">{lab.l}</div>
                  <div className="mt-2 grid grid-cols-6 gap-1">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <motion.span key={k} className={`aspect-square rounded-sm transition-colors duration-500 ${on ? "bg-brand-2" : "bg-line"}`} animate={{ opacity: on ? [0.5, 1, 0.5] : 1 }} transition={{ duration: 1.6, repeat: on ? Infinity : 0, delay: k * 0.05 }} />
                    ))}
                  </div>
                  {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3 top-3"><CheckCircle2 className="size-4 text-emerald-500" /></motion.span>}
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="space-y-3 border-t border-line px-5 py-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Current phase</span>
            <AnimatePresence mode="wait">
              <motion.span key={phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-bold text-accent">{phase}</motion.span>
            </AnimatePresence>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-2">
            <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: `${(w / 8) * 100}%` }} transition={{ duration: 0.6 }} />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <GraduationCap className="size-4 text-brand" />
            {w === 8 ? <span className="font-semibold text-emerald-600 dark:text-emerald-400">Student cohort launched</span> : "Student cohort launches after faculty enablement"}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- configurator ---------- */

const labs = [
  { k: "cloud", l: "Cloud Computing", icon: Cloud, tracks: ["Cloud Computing Architect", "AWS Solutions Architect"] },
  { k: "ai", l: "AI & Machine Learning", icon: Brain, tracks: ["AI & ML Engineering"] },
  { k: "devops", l: "DevOps & Kubernetes", icon: InfinityIcon, tracks: ["DevOps & Kubernetes Masterclass"] },
  { k: "cyber", l: "Cybersecurity", icon: ShieldCheck, tracks: ["Cybersecurity Analyst & SOC"] },
  { k: "data", l: "Data Science", icon: Database, tracks: ["Data Science & Big Data Analytics"] },
  { k: "iot", l: "IoT & Robotics", icon: Bot, tracks: ["Custom IoT & Robotics track"] },
];
const intakes = ["50 – 150", "151 – 300", "301 – 600", "601 – 1,200", "1,200+"];

export function CoeConfigurator() {
  const [picked, setPicked] = useState<string[]>(["cloud", "ai", "devops"]);
  const [intake, setIntake] = useState(1);
  const chosen = useMemo(() => labs.filter((l) => picked.includes(l.k)), [picked]);
  const tracks = chosen.flatMap((l) => l.tracks);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <LayoutGroup>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">1 · Choose lab focus areas</div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {labs.map((l) => {
              const on = picked.includes(l.k);
              return (
                <motion.button
                  key={l.k}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggle(l.k)}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm font-semibold transition-colors ${on ? "border-brand bg-brand/8" : "border-line hover:border-brand/40"}`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors ${on ? "bg-brand-gradient text-white" : "bg-surface-2 text-brand"}`}><l.icon className="size-4" /></span>
                  {l.l}
                </motion.button>
              );
            })}
          </div>
          <div className="mt-7 text-xs font-semibold uppercase tracking-wider text-muted">2 · Annual student intake</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {intakes.map((it, k) => (
              <button key={it} onClick={() => setIntake(k)} className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold ${intake === k ? "text-white" : "border border-line text-muted hover:text-fg"}`}>
                {intake === k && <motion.span layoutId="intake" className="absolute inset-0 rounded-full bg-accent-gradient" />}
                <span className="relative">{it}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
          <div aria-hidden className="absolute -right-20 -top-20 size-56 animate-blob rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent">Your CoE floor plan</div>
              <div className="font-display text-xl font-extrabold">{chosen.length} lab{chosen.length === 1 ? "" : "s"} · {intakes[intake]} students / year</div>
            </div>
            <Cpu className="size-6 text-brand" />
          </div>
          <div className="relative mt-5 grid min-h-40 grid-cols-2 gap-3 rounded-2xl border border-dashed border-line p-3 sm:grid-cols-3 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:16px_16px]">
            <AnimatePresence>
              {chosen.map((l) => (
                <motion.div
                  key={l.k}
                  layout
                  initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-xl bg-brand-gradient p-3 text-white shadow-lg"
                >
                  <l.icon className="size-5" />
                  <div className="mt-1.5 text-xs font-bold leading-tight">{l.l} Lab</div>
                  <div className="mt-2 grid grid-cols-5 gap-0.5">
                    {Array.from({ length: 5 + intake * 3 }).slice(0, 15).map((_, k) => (
                      <span key={k} className="aspect-square rounded-[2px] bg-white/70" style={{ animation: `pulse 2s ${k * 0.08}s infinite` }} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {chosen.length === 0 && <div className="col-span-full grid place-items-center text-sm text-muted">Select at least one lab</div>}
          </div>
          <div className="relative mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">Joint certification tracks</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <AnimatePresence>
                {tracks.map((t) => (
                  <motion.span key={t} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} className="rounded-full border border-brand/30 bg-brand/8 px-3 py-1 text-xs font-semibold text-brand">
                    {t}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
          <p className="relative mt-5 text-xs text-muted">Indicative plan. Your final blueprint is built after the institutional needs audit.</p>
        </div>
      </div>
    </LayoutGroup>
  );
}

/* ---------- ROI toggle ---------- */

export function RoiToggle({ institution, students }: { institution: string[]; students: string[] }) {
  const [tab, setTab] = useState<"i" | "s">("i");
  const items = tab === "i" ? institution : students;
  useEffect(() => {
    const t = setTimeout(() => setTab((v) => (v === "i" ? "s" : "i")), 7000);
    return () => clearTimeout(t);
  }, [tab]);
  return (
    <div className="mx-auto mt-12 max-w-4xl">
      <div className="mx-auto flex w-fit rounded-full border border-line bg-surface p-1.5">
        {[
          { k: "i" as const, l: "For the Institution", icon: School },
          { k: "s" as const, l: "For Students", icon: GraduationCap },
        ].map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ${tab === t.k ? "text-white" : "text-muted"}`}>
            {tab === t.k && <motion.span layoutId="roi-tab" className="absolute inset-0 rounded-full bg-brand-gradient" />}
            <t.icon className="relative size-4" />
            <span className="relative">{t.l}</span>
          </button>
        ))}
      </div>
      <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
        <motion.div key={tab} className="absolute inset-x-0 top-0 h-1 origin-left bg-accent-gradient" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 7, ease: "linear" }} />
        <AnimatePresence mode="wait">
          <motion.ul key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2">
            {items.map((t, k) => (
              <motion.li key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.09 }} className="group flex items-start gap-3 rounded-2xl border border-line p-4 transition-colors hover:border-brand/40 hover:bg-brand/5">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + k * 0.09, type: "spring" }} className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-4" />
                </motion.span>
                <span className="text-sm font-medium">{t}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
