"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Activity, CheckCircle2, Clock, Gauge, Users } from "lucide-react";
import { Radar } from "./radar";

const before = [0.35, 0.3, 0.2, 0.4, 0.35, 0.5];
const after = [0.85, 0.8, 0.7, 0.75, 0.8, 0.9];

const feed = [
  "Cohort completed Kubernetes lab · 24/24",
  "Skill benchmark re-assessment published",
  "Capstone demo approved by engineering manager",
  "GenAI module unlocked for Cohort B",
  "Readiness report sent to L&D head",
  "Security sandbox exercise cleared",
];

function Num({ to, suffix = "" }: { to: number; suffix?: string }) {
  const mv = useMotionValue(to);
  const txt = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [to, mv]);
  return <motion.span>{txt}</motion.span>;
}

/** Illustrative manager dashboard: radar morphs from "before" to "after" training, KPIs count, events stream in. */
export function DashboardVisual() {
  const [trained, setTrained] = useState(false);
  const [auto, setAuto] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setTick((v) => v + 1);
      if (auto) setTrained((v) => !v);
    }, 3800);
    return () => clearInterval(t);
  }, [auto]);

  const kpis = [
    { icon: Gauge, label: "Team readiness", v: trained ? 84 : 38, s: "%" },
    { icon: Clock, label: "Weeks to productive", v: trained ? 5 : 11, s: "" },
    { icon: CheckCircle2, label: "Benchmarks cleared", v: trained ? 92 : 41, s: "%" },
  ];
  const items = [0, 1, 2].map((k) => feed[(tick + k) % feed.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative mx-auto w-full max-w-xl [perspective:1200px]"
    >
      <div aria-hidden className="absolute -inset-8 -z-10 animate-pulse rounded-[3rem] bg-brand/15 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/70 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Users className="size-4 text-brand" /> Team Skills Dashboard
          </div>
          <div className="flex rounded-full border border-line bg-surface p-0.5 text-[11px] font-semibold">
            {(["Before", "After"] as const).map((k) => {
              const on = (k === "After") === trained;
              return (
                <button
                  key={k}
                  onClick={() => {
                    setAuto(false);
                    setTrained(k === "After");
                  }}
                  className={`relative rounded-full px-3 py-1 transition-colors ${on ? "text-white" : "text-muted"}`}
                >
                  {on && <motion.span layoutId="dash-toggle" className={`absolute inset-0 rounded-full ${trained ? "bg-accent-gradient" : "bg-brand-gradient"}`} />}
                  <span className="relative">{k} training</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[1.1fr_1fr] sm:p-5">
          <div className="aspect-square">
            <Radar values={trained ? after : before} ghost={trained ? before : undefined} accent={trained} />
          </div>
          <div className="space-y-3">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-2xl border border-line bg-bg/60 p-3">
                <div className="flex items-center gap-2 text-[11px] font-medium text-muted">
                  <k.icon className="size-3.5 text-brand" /> {k.label}
                </div>
                <div className={`mt-0.5 font-display text-2xl font-extrabold ${trained ? "text-accent" : ""}`}>
                  <Num to={k.v} suffix={k.s} />
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <motion.div
                    className={`h-full rounded-full ${trained ? "bg-accent-gradient" : "bg-brand-gradient"}`}
                    animate={{ width: `${k.label.startsWith("Weeks") ? 100 - k.v * 6 : k.v}%` }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-line px-4 py-3 sm:px-5">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
            <Activity className="size-3.5 text-emerald-500" /> Live activity
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          </div>
          <div className="relative h-[66px] overflow-hidden">
            <AnimatePresence initial={false}>
              {items.map((t, k) => (
                <motion.div
                  key={t + tick}
                  layout
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1 - k * 0.3, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-2 py-0.5 text-xs"
                >
                  <span className={`size-1.5 shrink-0 rounded-full ${k === 0 ? "bg-accent" : "bg-line"}`} />
                  <span className="truncate">{t}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">Illustrative dashboard. Your cohort&apos;s real data appears in the manager view.</p>
    </motion.div>
  );
}
