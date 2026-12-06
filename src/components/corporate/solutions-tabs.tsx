"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, GraduationCap, Repeat, Rocket, Sparkles, UserCheck } from "lucide-react";
import { Radar } from "./radar";

/* ---------- visuals ---------- */

function OnboardingVisual() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setW((v) => (v + 1) % 8), 700);
    return () => clearInterval(t);
  }, []);
  const week = Math.min(w, 6);
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="flex items-center gap-1.5 text-muted"><GraduationCap className="size-4" /> Campus graduate</span>
        <span className={`flex items-center gap-1.5 transition-colors ${week === 6 ? "text-emerald-500" : "text-muted"}`}>
          <UserCheck className="size-4" /> Productive engineer
        </span>
      </div>
      <div className="relative mt-6 h-2 rounded-full bg-surface-2">
        <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: `${(week / 6) * 100}%` }} transition={{ duration: 0.6 }} />
        <motion.span
          className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-surface shadow-lg ring-2 ring-accent"
          animate={{ left: `${(week / 6) * 100}%` }}
          transition={{ duration: 0.6 }}
        >
          <Rocket className="size-3.5 text-accent" />
        </motion.span>
      </div>
      <div className="mt-5 grid grid-cols-6 gap-1.5 text-center text-[10px]">
        {["Stack basics", "Codebase tour", "Team tooling", "Feature work", "Code review", "Ship to prod"].map((m, i) => (
          <div key={m} className={`rounded-lg border p-1.5 transition-all duration-500 ${i < week ? "border-transparent bg-brand/12 font-semibold text-brand" : "border-line text-muted"}`}>
            <div className="font-bold">W{i + 1}</div>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}

const lateral = [
  { l: "Java / Spring", from: 90, to: 90 },
  { l: "AWS / Azure", from: 20, to: 82 },
  { l: "Terraform", from: 10, to: 76 },
  { l: "Kubernetes", from: 15, to: 80 },
];
function LateralVisual() {
  const [after, setAfter] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setAfter((v) => !v), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-500 ${after ? "border-line text-muted" : "border-brand bg-brand/10 text-brand"}`}>Java Developer</span>
        <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}><ArrowRight className="size-4 text-accent" /></motion.span>
        <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-500 ${after ? "border-accent bg-accent/10 text-accent" : "border-line text-muted"}`}>Cloud Engineer</span>
      </div>
      <div className="mt-5 space-y-3">
        {lateral.map((s) => (
          <div key={s.l}>
            <div className="flex justify-between text-xs"><span className="font-medium">{s.l}</span><span className="font-bold">{after ? s.to : s.from}%</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
              <motion.div className={`h-full rounded-full ${s.from === s.to ? "bg-brand-gradient" : "bg-accent-gradient"}`} animate={{ width: `${after ? s.to : s.from}%` }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const auditA = [0.4, 0.55, 0.25, 0.45, 0.6, 0.7];
const auditB = [0.65, 0.35, 0.5, 0.3, 0.45, 0.55];
const target = [0.8, 0.8, 0.7, 0.75, 0.7, 0.8];
function AuditVisual() {
  const [b, setB] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setB((v) => !v), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1fr_150px]">
      <div className="mx-auto aspect-square w-full max-w-60"><Radar values={b ? auditB : auditA} ghost={target} accent={b} /></div>
      <div className="space-y-2 text-xs">
        <div className="font-semibold text-muted">Benchmarking</div>
        <div className={`rounded-xl border p-2.5 font-semibold transition-colors ${!b ? "border-brand/40 bg-brand/10 text-brand" : "border-line"}`}>Team A · Platform</div>
        <div className={`rounded-xl border p-2.5 font-semibold transition-colors ${b ? "border-accent/40 bg-accent/10 text-accent" : "border-line"}`}>Team B · Product</div>
        <div className="flex items-center gap-1.5 pt-1 text-muted"><span className="h-0.5 w-4 border-t border-dashed border-muted" /> Target role profile</div>
      </div>
    </div>
  );
}

const nodes = [
  { l: "Use cases", x: 15, y: 22 },
  { l: "Data", x: 50, y: 10 },
  { l: "Models", x: 85, y: 22 },
  { l: "Governance", x: 20, y: 78 },
  { l: "Architecture", x: 80, y: 78 },
];
function AiVisual() {
  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-md">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {nodes.map((n, i) => (
          <line key={i} x1="50" y1="50" x2={n.x} y2={n.y} stroke="rgb(var(--glow))" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 5" style={{ animation: `dash-flow ${1.6 + i * 0.3}s linear infinite` }} />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-accent/40" />
        <div className="relative flex items-center gap-1.5 rounded-2xl bg-accent-gradient px-3 py-2 text-xs font-bold text-white shadow-lg"><Sparkles className="size-4" /> AI Roadmap</div>
      </div>
      {nodes.map((n, i) => (
        <motion.div
          key={n.l}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-line bg-surface px-2.5 py-1.5 text-[11px] font-semibold shadow"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
        >
          {n.l}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- tabs ---------- */

const tracks = [
  {
    icon: Rocket,
    title: "Fresh-Hire Onboarding Bootcamps",
    short: "Onboarding",
    text: "From campus graduates to productive software engineers in 4–6 weeks.",
    bullets: ["Stack-specific onboarding curriculum", "Hands-on sandbox projects", "Weekly progress benchmarks", "Manager-ready readiness reports"],
    Visual: OnboardingVisual,
  },
  {
    icon: Repeat,
    title: "Lateral Role-Transition Programs",
    short: "Role transition",
    text: "Move experienced engineers into Cloud, DevOps, Data or AI roles without losing them to the market.",
    bullets: ["Role-mapped learning paths", "Practitioner-led live sessions", "Real-world capstones", "Competency sign-off"],
    Visual: LateralVisual,
  },
  {
    icon: BarChart3,
    title: "Workforce Skill Gap Audits & Analytics",
    short: "Skill audits",
    text: "Benchmark every team against target role profiles and invest training budget where it matters.",
    bullets: ["Proctored skill benchmarking", "Team and individual gap reports", "Prioritised training roadmap", "Re-assessment to measure progress"],
    Visual: AuditVisual,
  },
  {
    icon: Sparkles,
    title: "Executive & Architect AI Strategy Masterclasses",
    short: "AI strategy",
    text: "Help leaders and architects make sound, governed AI adoption decisions.",
    bullets: ["Generative AI landscape briefings", "Architecture and governance patterns", "Use-case prioritisation workshops", "Adoption roadmap"],
    Visual: AiVisual,
  },
];

export function SolutionsTabs() {
  const [i, setI] = useState(0);
  const T = tracks[i];
  return (
    <div className="mt-14">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0">
        {tracks.map((t, k) => {
          const on = k === i;
          return (
            <button
              key={t.title}
              onClick={() => setI(k)}
              className={`relative flex shrink-0 items-center gap-3 rounded-2xl border p-3 text-left transition-colors sm:p-4 ${on ? "border-transparent text-white" : "border-line bg-surface hover:border-brand/30"}`}
            >
              {on && <motion.span layoutId="sol-tab" className="absolute inset-0 rounded-2xl bg-brand-gradient shadow-lg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className={`relative grid size-10 shrink-0 place-items-center rounded-xl ${on ? "bg-white/20" : "bg-brand/10 text-brand"}`}><t.icon className="size-5" /></span>
              <span className="relative text-sm font-bold">{t.short}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-[2rem] border border-line bg-surface">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">Enterprise Track</span>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{T.title}</h3>
              <p className="mt-3 text-muted">{T.text}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {T.bullets.map((b, k) => (
                  <motion.li key={b} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.08 }} className="flex gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" /> {b}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-bg/60 p-5 sm:p-6">
              <T.Visual />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
