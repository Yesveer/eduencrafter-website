"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { BarChart3, CheckCircle2, ClipboardCheck, Pause, Play, PenTool, Presentation, Search } from "lucide-react";

// NOTE: week ranges are a proposed engagement plan. Confirm with the client before going live.
const phases = [
  {
    icon: Search,
    when: "Week 0 – 1",
    title: "Discover & Audit",
    text: "We map your tech stack, target roles and every engineer's current skill level with a proctored baseline assessment.",
    deliverables: ["Tech-stack & role mapping", "Proctored baseline assessment", "Team skill-gap heatmap"],
  },
  {
    icon: PenTool,
    when: "Week 1 – 2",
    title: "Co-Design the Program",
    text: "Your leads and our architects co-design a curriculum around your tools, codebase patterns and delivery calendar.",
    deliverables: ["Custom curriculum & schedule", "Sandboxes mirroring your stack", "Success metrics agreed with managers"],
  },
  {
    icon: Presentation,
    when: "Week 2 – 6+",
    title: "Practitioner-Led Delivery",
    text: "Live sessions by working engineers, hands-on cloud labs and mentor code reviews, online, on-site or hybrid.",
    deliverables: ["Live online / on-site sessions", "Cloud sandbox labs", "Mentor code reviews"],
  },
  {
    icon: ClipboardCheck,
    when: "Each milestone",
    title: "Assess & Capstone",
    text: "Milestone capstones on real-world problems and proctored re-assessments prove the skill, not just attendance.",
    deliverables: ["Milestone capstone projects", "Proctored re-assessment", "Verifiable credentials"],
  },
  {
    icon: BarChart3,
    when: "Ongoing",
    title: "Measure & Scale",
    text: "Managers track progress in a live dashboard and receive a before/after report to plan the next cohort.",
    deliverables: ["Manager analytics dashboard", "Before / after skill report", "Next-cohort roadmap"],
  },
];

const DURATION = 6500;

/* ---------- per-phase live visuals ---------- */

const skills = ["Cloud", "DevOps", "AI", "Sec", "Data", "Web"];
function Heatmap() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="grid grid-cols-[48px_repeat(6,1fr)] gap-1.5 text-[10px] font-semibold text-muted">
        <span />
        {skills.map((s) => (
          <span key={s} className="text-center">{s}</span>
        ))}
        {Array.from({ length: 6 }).map((_, r) => (
          <div key={r} className="contents">
            <span className="self-center">Eng {r + 1}</span>
            {skills.map((_, c) => {
              const v = ((r * 7 + c * 13 + 3) % 10) / 10;
              return (
                <motion.span
                  key={c}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (r * 6 + c) * 0.035, type: "spring", stiffness: 300, damping: 20 }}
                  className="h-6 rounded-md sm:h-7"
                  style={{
                    background:
                      v < 0.35 ? `rgb(var(--glow-accent) / ${0.35 + v})` : `rgb(var(--glow) / ${0.15 + v * 0.8})`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-brand-2/30 to-transparent"
        animate={{ top: ["-10%", "100%"] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
      />
      <div className="mt-3 flex items-center gap-3 text-[11px] text-muted">
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-accent/70" /> Skill gap</span>
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-brand/80" /> Proficient</span>
      </div>
    </div>
  );
}

const modules = ["Kubernetes core", "Your CI/CD flow", "Cloud security", "Internal APIs", "Observability", "Capstone"];
function CoDesign() {
  return (
    <div>
      <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">6-week program plan</div>
      <div className="grid grid-cols-6 gap-1.5">
        {modules.map((m, i) => (
          <div key={m} className="flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-semibold text-muted">W{i + 1}</span>
            <div className="relative h-24 w-full rounded-xl border border-dashed border-line">
              <motion.div
                initial={{ y: -60, opacity: 0, rotate: -8 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.25 + i * 0.28, type: "spring", stiffness: 180, damping: 14 }}
                className={`absolute inset-1 flex items-end rounded-lg p-1.5 text-[9.5px] font-semibold leading-tight text-white ${
                  i === 5 ? "bg-accent-gradient" : "bg-brand-gradient"
                }`}
              >
                {m}
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
        className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
      >
        <CheckCircle2 className="size-4" /> Curriculum approved by your engineering leads
      </motion.div>
    </div>
  );
}

const terminal = ["$ kubectl apply -f team-app.yaml", "deployment.apps/team-app created", "$ kubectl get pods", "team-app-7d9f   1/1   Running", "✓ Lab 3 checkpoint passed"];
function Delivery() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-xl border border-line bg-bg/60 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-red-500" /><span className="relative size-2 rounded-full bg-red-500" /></span>
          Live session · Kubernetes in production
        </div>
        <div className="flex -space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className={`size-6 rounded-full border-2 border-surface ${i % 2 ? "bg-brand-gradient" : "bg-accent-gradient"}`}
            />
          ))}
          <span className="grid size-6 place-items-center rounded-full border-2 border-surface bg-surface-2 text-[9px] font-bold">+19</span>
        </div>
      </div>
      <div className="rounded-xl bg-[#0b1020] p-3 font-mono text-[11px] leading-relaxed">
        {terminal.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.45 }}
            className={l.startsWith("✓") ? "text-emerald-400" : l.startsWith("$") ? "text-sky-300" : "text-slate-300"}
          >
            {l}
          </motion.div>
        ))}
        <span className="inline-block h-3 w-1.5 animate-pulse bg-sky-300 align-middle" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8 }}
        className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-gradient px-3 py-2 text-xs text-white"
      >
        Mentor: Nice, now add a liveness probe and push for review 👍
      </motion.div>
    </div>
  );
}

const scores = [
  { l: "Kubernetes", v: 88 },
  { l: "CI/CD", v: 82 },
  { l: "Cloud security", v: 76 },
  { l: "Capstone", v: 91 },
];
function Assess() {
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[120px_1fr]">
      <div className="relative mx-auto size-28">
        <svg viewBox="0 0 36 36" className="size-full -rotate-90">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="3" />
          <motion.circle
            cx="18" cy="18" r="15.9" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 0.86 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <div className="font-display text-2xl font-extrabold">86%</div>
            <div className="text-[10px] text-muted">cohort pass</div>
          </div>
        </div>
      </div>
      <div className="space-y-2.5">
        {scores.map((s, i) => (
          <div key={s.l}>
            <div className="flex justify-between text-xs"><span className="font-medium">{s.l}</span><span className="font-bold">{s.v}</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
              <motion.div className="h-full rounded-full bg-brand-gradient" initial={{ width: 0 }} animate={{ width: `${s.v}%` }} transition={{ delay: 0.2 + i * 0.15, duration: 1 }} />
            </div>
          </div>
        ))}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, type: "spring" }} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-3.5" /> Credentials issued
        </motion.div>
      </div>
    </div>
  );
}

function Measure() {
  const line = "M0,10 C20,12 30,22 45,30 S75,52 100,60 S140,72 180,78";
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>Weeks to productive contribution</span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1"><span className="h-0.5 w-3 bg-accent" /> With program</span>
          <span className="flex items-center gap-1"><span className="h-0.5 w-3 border-t border-dashed border-muted" /> Baseline</span>
        </span>
      </div>
      <svg viewBox="0 0 180 90" className="h-40 w-full overflow-visible">
        {[20, 40, 60, 80].map((y) => <line key={y} x1="0" x2="180" y1={y} y2={y} stroke="var(--line)" strokeWidth="0.5" />)}
        <path d="M0,10 L180,22" stroke="var(--muted)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
        <motion.path d={line + " L180,90 L0,90 Z"} fill="rgb(var(--glow-accent) / 0.12)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
        <motion.path d={line} stroke="var(--accent)" strokeWidth="2.2" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: "easeInOut" }} />
        <motion.circle r="3" fill="var(--accent)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} cx="180" cy="78" />
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        {[["Readiness", "+46 pts"], ["Ramp-up", "−6 wks"], ["Next cohort", "Planned"]].map(([k, v], i) => (
          <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + i * 0.15 }} className="rounded-xl border border-line bg-bg/60 p-2">
            <div className="text-[10px] text-muted">{k}</div>
            <div className="font-display text-sm font-extrabold">{v}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const visuals = [Heatmap, CoDesign, Delivery, Assess, Measure];

/** Auto-playing, clickable walkthrough of the engagement model. */
export function Journey() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const running = playing && inView;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((v) => (v + 1) % phases.length), DURATION);
    return () => clearTimeout(t);
  }, [i, running]);

  const P = phases[i];
  const Visual = visuals[i];

  return (
    <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
      {/* phase list */}
      <div>
      <div className="relative">
        <div className="absolute bottom-9 left-[35px] top-9 w-0.5 bg-line" />
        <motion.div
          className="absolute bottom-9 left-[35px] top-9 w-0.5 origin-top bg-gradient-to-b from-brand via-brand-2 to-accent"
          initial={false}
          animate={{ scaleY: i / (phases.length - 1) }}
          transition={{ duration: 0.6 }}
        />
        <div className="space-y-2">
          {phases.map((p, k) => {
            const on = k === i;
            const done = k < i;
            return (
              <button
                key={p.title}
                onClick={() => {
                  setI(k);
                  setPlaying(false);
                }}
                className={`relative flex w-full items-start gap-4 rounded-2xl border p-3 text-left transition-all duration-300 ${
                  on ? "border-brand/30 bg-surface shadow-[0_16px_40px_-20px_rgb(var(--glow)/0.6)]" : "border-transparent hover:bg-surface/60"
                }`}
              >
                <span
                  className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl transition-all duration-500 ${
                    on ? "bg-accent-gradient text-white scale-105" : done ? "bg-brand-gradient text-white" : "border border-line bg-surface text-muted"
                  }`}
                >
                  {done ? <CheckCircle2 className="size-5" /> : <p.icon className="size-5" />}
                  {on && <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-2xl bg-accent/40" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[11px] font-semibold uppercase tracking-wider ${on ? "text-accent" : "text-brand"}`}>
                    Phase {k + 1} · {p.when}
                  </span>
                  <span className="block font-display font-bold leading-snug sm:text-lg">{p.title}</span>
                  {on && (
                    <span className="mt-2 block h-1 overflow-hidden rounded-full bg-surface-2">
                      <motion.span
                        key={`${i}-${running}`}
                        className="block h-full rounded-full bg-accent-gradient"
                        initial={{ width: "0%" }}
                        animate={{ width: running ? "100%" : "0%" }}
                        transition={{ duration: running ? DURATION / 1000 : 0, ease: "linear" }}
                      />
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
        <button
          onClick={() => setPlaying((v) => !v)}
          className="mt-4 ml-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted transition-colors hover:text-fg"
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Pause walkthrough" : "Play walkthrough"}
        </button>
      </div>

      {/* detail panel */}
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.55)] sm:p-8">
        <div aria-hidden className="absolute -right-24 -top-24 size-64 animate-blob rounded-full bg-brand/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -30, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-accent-gradient text-white"><P.icon className="size-5" /></span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">Phase {i + 1} of {phases.length}</div>
                <h3 className="font-display text-xl font-extrabold sm:text-2xl">{P.title}</h3>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-muted">{P.text}</p>

            <div className="mt-6 rounded-2xl border border-line bg-bg/50 p-4">
              <Visual />
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">What you receive</div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {P.deliverables.map((d, k) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + k * 0.1 }}
                    className="flex items-start gap-2 rounded-xl bg-brand/8 p-2.5 text-xs font-medium"
                  >
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" /> {d}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
