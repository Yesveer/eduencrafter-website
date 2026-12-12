"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Briefcase, Building2, Check, ClipboardCheck, GraduationCap, Laptop, Pause, Play, Server } from "lucide-react";
import { Radar } from "../corporate/radar";
import { courses, inr } from "@/data/courses";

/* ---------- mini live visuals ---------- */

function PlacementVisual() {
  const stages = ["Diagnostic test", "Aptitude & DSA bootcamp", "Mock interviews", "Placement drive"];
  const [s, setS] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setS((v) => (v + 1) % (stages.length + 1)), 1100);
    return () => clearInterval(t);
  }, [stages.length]);
  return (
    <div className="space-y-3">
      {stages.map((st, i) => (
        <div key={st} className="flex items-center gap-3">
          <span className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold transition-colors duration-500 ${i < s ? "bg-brand-gradient text-white" : "bg-surface-2 text-muted"}`}>
            {i < s ? <Check className="size-4" /> : i + 1}
          </span>
          <div className="flex-1">
            <div className="text-sm font-semibold">{st}</div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: i < s ? "100%" : "0%" }} transition={{ duration: 0.8 }} />
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        <span>Batch placement readiness</span>
        <motion.span key={s} initial={{ scale: 1.3 }} animate={{ scale: 1 }}>{[32, 48, 66, 81, 92][s]}%</motion.span>
      </div>
    </div>
  );
}

function LabVisual() {
  const labs = ["Cloud", "AI / ML", "DevOps", "Cyber", "Data", "IoT"];
  const [on, setOn] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => (v + 1) % (labs.length + 2)), 700);
    return () => clearInterval(t);
  }, [labs.length]);
  return (
    <div>
      <div className="grid grid-cols-3 gap-2.5">
        {labs.map((l, i) => {
          const live = i < on;
          return (
            <div key={l} className={`relative overflow-hidden rounded-xl border p-3 transition-all duration-500 ${live ? "border-brand/40 bg-brand/8" : "border-line"}`}>
              <Server className={`size-5 transition-colors ${live ? "text-brand" : "text-muted"}`} />
              <div className="mt-2 text-xs font-bold">{l} lab</div>
              <div className="mt-1 flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className={`size-1.5 rounded-full ${live ? "animate-pulse bg-emerald-500" : "bg-line"}`} style={{ animationDelay: `${d * 0.2}s` }} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-muted">Labs provisioned</span>
        <span className="font-display text-lg font-extrabold text-brand">{Math.min(on, labs.length)}/{labs.length}</span>
      </div>
    </div>
  );
}

function CorporateVisual() {
  const [after, setAfter] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setAfter((v) => !v), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <div className="mx-auto aspect-square max-w-60">
        <Radar values={after ? [0.85, 0.8, 0.7, 0.75, 0.8, 0.9] : [0.35, 0.3, 0.2, 0.4, 0.35, 0.5]} ghost={after ? [0.35, 0.3, 0.2, 0.4, 0.35, 0.5] : undefined} accent={after} />
      </div>
      <div className="mt-1 text-center text-xs font-semibold">
        <span className={after ? "text-accent" : "text-brand"}>{after ? "After upskilling" : "Before upskilling"}</span>
      </div>
    </div>
  );
}

const code = ["def two_sum(nums, target):", "    seen = {}", "    for i, n in enumerate(nums):", "        if target - n in seen:", "            return [seen[target - n], i]", "        seen[n] = i"];
function AssessVisual() {
  const full = code.join("\n");
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v > full.length + 25 ? 0 : v + 2)), 45);
    return () => clearInterval(t);
  }, [full.length]);
  const done = n >= full.length;
  return (
    <div>
      <pre className="min-h-36 overflow-hidden rounded-xl bg-[#0b1020] p-3 font-mono text-[11px] leading-relaxed text-slate-200">
        {full.slice(0, n)}
        <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-sky-300 align-middle" />
      </pre>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400"><span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> AI proctor active</span>
        <motion.span key={String(done)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`rounded-full px-2.5 py-1 font-semibold ${done ? "bg-emerald-500 text-white" : "bg-surface-2 text-muted"}`}>
          {done ? "✓ 8/8 tests passed" : "Running tests…"}
        </motion.span>
      </div>
    </div>
  );
}

function CoursesVisual() {
  const list = courses.filter((c) => c.fee).slice(0, 6);
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % list.length), 1600);
    return () => clearInterval(t);
  }, [list.length]);
  return (
    <div className="relative h-48">
      {list.map((c, k) => {
        const off = (k - i + list.length) % list.length;
        if (off > 2) return null;
        return (
          <motion.div
            key={c.slug}
            className="absolute inset-x-0 rounded-2xl border border-line bg-surface p-4 shadow-lg"
            animate={{ y: off * 22, scale: 1 - off * 0.06, opacity: 1 - off * 0.3, zIndex: 3 - off }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          >
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="rounded-full bg-brand/10 px-2 py-0.5 text-brand">{c.category}</span>
              <span className="text-muted">{c.weeks} weeks</span>
            </div>
            <div className="mt-2 font-display font-bold">{c.title}</div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted">{c.modules?.length ?? 4} modules · live labs</span>
              <span className="font-bold text-accent">{c.fee ? inr(c.fee) : ""}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------- data ---------- */

const verticals = [
  { icon: GraduationCap, tag: "For Higher Education", title: "College Training & Placement (T&P)", bullets: ["Targeted Aptitude & Technical Bootcamps", "Industry Mock Interview Simulations", "Continuous Student Performance Tracking", "Faculty Development Programs (FDP)"], href: "/placement-industry-connect", cta: "Explore College Programs", V: PlacementVisual },
  { icon: Building2, tag: "Institutional Infrastructure", title: "Center of Excellence (CoE)", bullets: ["Advanced Tech Labs in Academic Campuses", "Cloud, AI & DevOps Lab Infrastructure Setup", "Joint Institutional Certification Programs", "Research & Innovation Incubation Modules"], href: "/coe", cta: "Establish a CoE", V: LabVisual },
  { icon: Briefcase, tag: "For Enterprises", title: "Corporate Talent & Upskilling", bullets: ["Custom Enterprise Curriculum Co-Design", "Lateral Hiring & Role Transition Tracks", "Fresh-Hire Onboarding Bootcamps", "Benchmarking & Skill Gap Analytics"], href: "/corporate-partnerships", cta: "Partner with Us", V: CorporateVisual },
  { icon: ClipboardCheck, tag: "Evaluation Engine", title: "Assessment & Mock Test Platform", bullets: ["Domain-Specific Question Banks", "Coding & Algorithmic Problem Solving", "Automated Percentile & Weakness Reports", "Anti-Cheat Proctored Test Engine"], href: "/assessment-platform", cta: "Explore Platform", V: AssessVisual },
  { icon: Laptop, tag: "Individual Learners", title: "Professional Tech Courses", bullets: ["8 Industry-Recognized Curriculum Tracks", "Live Interactive Labs & Capstone Projects", "Direct Mentor Guidance & Code Reviews", "Standardized Course Completion Credentials"], href: "/courses", cta: "Browse All Courses", V: CoursesVisual },
];

const DURATION = 6000;

/** Auto-playing, clickable explorer of the five business verticals, each with its own live visual. */
export function Ecosystem() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const running = playing && inView;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((v) => (v + 1) % verticals.length), DURATION);
    return () => clearTimeout(t);
  }, [i, running]);

  const V = verticals[i];

  // keep the active vertical visible in the horizontal list on small screens
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-k="${i}"]`);
    if (el && bar.current && bar.current.scrollWidth > bar.current.clientWidth)
      bar.current.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [i]);

  return (
    <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="min-w-0">
        <div ref={bar} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0 lg:pb-0">
          {verticals.map((v, k) => {
            const on = k === i;
            return (
              <button
                key={v.title}
                data-k={k}
                onClick={() => {
                  setI(k);
                  setPlaying(false);
                }}
                className={`relative flex w-72 shrink-0 items-center gap-4 overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 lg:w-full ${
                  on ? "border-brand/30 bg-surface shadow-[0_16px_40px_-20px_rgb(var(--glow)/0.6)]" : "border-transparent hover:bg-surface/70"
                }`}
              >
                <span className={`relative grid size-12 shrink-0 place-items-center rounded-2xl transition-all duration-500 ${on ? "scale-105 bg-accent-gradient text-white" : "bg-brand/10 text-brand"}`}>
                  <v.icon className="size-6" />
                  {on && <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-2xl bg-accent/40" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[11px] font-semibold uppercase tracking-wider ${on ? "text-accent" : "text-brand"}`}>{v.tag}</span>
                  <span className="block font-display font-bold leading-snug">{v.title}</span>
                </span>
                {on && (
                  <motion.span
                    key={`${i}-${running}`}
                    className="absolute bottom-0 left-0 h-0.5 bg-accent-gradient"
                    initial={{ width: "0%" }}
                    animate={{ width: running ? "100%" : "0%" }}
                    transition={{ duration: running ? DURATION / 1000 : 0, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <button onClick={() => setPlaying((p) => !p)} className="mt-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted hover:text-fg lg:ml-3 lg:inline-flex">
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Pause tour" : "Play tour"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.55)] sm:p-8">
        <div aria-hidden className="absolute -right-24 -top-24 size-64 animate-blob rounded-full bg-brand/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -30, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid gap-6 md:grid-cols-[1fr_1fr]"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent">{V.tag}</div>
              <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight">{V.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {V.bullets.map((b, k) => (
                  <motion.li key={b} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.08 }} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand/12 text-brand"><Check className="size-3" strokeWidth={3} /></span>
                    {b}
                  </motion.li>
                ))}
              </ul>
              <Link href={V.href} className="group mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5">
                {V.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="rounded-2xl border border-line bg-bg/60 p-4">
              <V.V />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
