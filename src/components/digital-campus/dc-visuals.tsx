"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  BookOpenCheck,
  Building2,
  Cloud,
  Cpu,
  GraduationCap,
  Laptop,
  Layers,
  MonitorSmartphone,
  Network,
  Pause,
  Play,
  Presentation,
  Rocket,
  School,
  Server,
  Sprout,
  UserCog,
  Users,
} from "lucide-react";

/*
 * Visuals and interactive pieces for /digital-campus-365. Wording comes from the client's
 * "Digital Campus 365 – Public Website Content" document. Illustrations are generic: no Microsoft
 * logos, product screenshots, licence counts, storage figures or configuration details.
 */

/* ---------------- hero: one campus, three connected pillars ---------------- */

const pillarNodes = [
  { icon: Cloud, label: "Digital Campus Environment", pos: "left-1/2 top-[2%] -translate-x-1/2", href: "#environment" },
  { icon: BookOpenCheck, label: "Digital Learning Programme", pos: "left-[0%] bottom-[10%]", href: "#learning" },
  { icon: Presentation, label: "Faculty Enablement", pos: "right-[0%] bottom-[10%]", href: "#faculty" },
];

export function DcHeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div aria-hidden className="absolute inset-[14%] rounded-full bg-brand/15 blur-3xl" />
      {/* connecting triangle */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <polygon points="50,16 16,80 84,80" fill="none" stroke="rgb(var(--glow))" strokeOpacity=".35" strokeWidth=".6" strokeDasharray="2 2.5" style={{ animation: "dash-flow 1.6s linear infinite" }} />
        {[0, 1, 2].map((i) => (
          <circle key={i} r="1.4" fill="rgb(var(--glow-accent))">
            <animateMotion dur="6s" begin={`-${i * 2}s`} repeatCount="indefinite" path="M50 16 L84 80 L16 80 Z" />
          </circle>
        ))}
      </svg>
      {/* rotating ring */}
      <div aria-hidden className="absolute inset-[26%] rounded-full border border-dashed border-brand/30" style={{ animation: "orbit 30s linear infinite" }} />
      {/* campus core */}
      <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-[2rem] bg-brand/30" />
        <div className="relative grid size-32 place-items-center rounded-[2rem] bg-brand-gradient text-white shadow-[0_24px_60px_-18px_rgb(var(--glow)/0.85)] sm:size-36">
          <div className="text-center">
            <School className="mx-auto size-10 sm:size-12" />
            <div className="mt-1 font-display text-sm font-extrabold leading-tight">Digital<br />Campus 365</div>
          </div>
        </div>
      </motion.div>
      {/* pillar nodes */}
      {pillarNodes.map((n, i) => (
        <motion.a
          key={n.label}
          href={n.href}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.15 }}
          className={`group absolute ${n.pos}`}
        >
          <div className="glass animate-float flex max-w-[11rem] items-center gap-2 rounded-2xl p-2.5 pr-3 shadow-xl transition-transform group-hover:scale-105" style={{ animationDelay: `${-i * 1.6}s` }}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-gradient text-white">
              <n.icon className="size-5" />
            </span>
            <span className="text-xs font-bold leading-tight">{n.label}</span>
          </div>
        </motion.a>
      ))}
    </div>
  );
}

/* ---------------- pillar 1: connected campus illustration ---------------- */

const envNodes = [
  { icon: Laptop, a: 0 },
  { icon: Users, a: 60 },
  { icon: MonitorSmartphone, a: 120 },
  { icon: Server, a: 180 },
  { icon: Network, a: 240 },
  { icon: GraduationCap, a: 300 },
];

export function EnvironmentVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-full">
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute inset-[11%] rounded-full border border-line" />
      <div className="absolute inset-0" style={{ animation: "orbit 40s linear infinite" }}>
        {envNodes.map((n) => {
          const r = (n.a * Math.PI) / 180;
          const x = +(50 + 39 * Math.cos(r)).toFixed(3);
          const y = +(50 + 39 * Math.sin(r)).toFixed(3);
          return (
            <div key={n.a} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <div style={{ animation: "orbit-rev 40s linear infinite" }}>
                <span className="grid size-12 place-items-center rounded-2xl border border-line bg-surface text-brand shadow-lg">
                  <n.icon className="size-6" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/30" />
        <span className="relative grid size-28 place-items-center rounded-full bg-brand-gradient text-white shadow-[0_20px_50px_-15px_rgb(var(--glow)/0.8)]">
          <Cloud className="size-12" />
        </span>
      </div>
    </div>
  );
}

/* ---------------- pillar 2: three-year horizontal timeline ---------------- */

const years = [
  {
    year: "Year 1",
    level: "Fundamental",
    title: "Build the Foundation",
    icon: Sprout,
    text: "Develop familiarity with technology concepts and establish a foundation for continuous digital learning.",
    areas: ["Microsoft Technology Ecosystem", "Cloud Computing Fundamentals", "Programming Concepts", "Digital Technologies", "Data Fundamentals"],
  },
  {
    year: "Year 2",
    level: "Intermediate",
    title: "Develop Technology Competence",
    icon: Layers,
    text: "Explore technology applications and strengthen conceptual understanding through progressive learning.",
    areas: ["Intermediate Cloud Concepts", "Database and Data Management", "Application Development", "Artificial Intelligence Fundamentals", "Applied Technology Learning"],
  },
  {
    year: "Year 3",
    level: "Advanced",
    title: "Advance Technology Knowledge",
    icon: Rocket,
    text: "Explore advanced technology domains and emerging areas relevant to the evolving industry landscape.",
    areas: ["Advanced Cloud Computing", "Artificial Intelligence", "Advanced Data Technologies", "Application and Solution Concepts", "Specialised Technology Pathways"],
  },
];

const STEP = 6000;

export function LearningTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const playing = auto && inView;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((v) => (v + 1) % years.length), STEP);
    return () => clearTimeout(t);
  }, [playing, i]);

  const y = years[i];
  return (
    <div ref={ref} className="mt-12">
      {/* track */}
      <div className="relative">
        <div className="absolute left-[16.66%] right-[16.66%] top-7 h-1 rounded-full bg-line" />
        <motion.div
          className="absolute left-[16.66%] top-7 h-1 origin-left rounded-full bg-brand-gradient"
          animate={{ width: `${(i / (years.length - 1)) * 66.68}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="relative grid grid-cols-3">
          {years.map((x, k) => {
            const on = k === i;
            const done = k < i;
            return (
              <button
                key={x.year}
                onClick={() => {
                  setI(k);
                  setAuto(false);
                }}
                aria-pressed={on}
                className="group flex flex-col items-center text-center"
              >
                <motion.span
                  animate={{ scale: on ? 1.08 : 1 }}
                  className={`relative grid size-14 place-items-center rounded-2xl border transition-colors duration-300 ${
                    on || done ? "border-transparent bg-brand-gradient text-white shadow-[0_12px_30px_-10px_rgb(var(--glow)/0.8)]" : "border-line bg-surface text-muted group-hover:border-brand/40"
                  }`}
                >
                  <x.icon className="size-6" />
                  {on && <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-2xl bg-brand/30" />}
                </motion.span>
                <span className={`mt-3 text-xs font-semibold uppercase tracking-wider ${on ? "text-accent" : "text-brand"}`}>{x.year}</span>
                <span className={`font-display text-base font-bold sm:text-lg ${on ? "" : "text-muted"}`}>{x.level}</span>
                {on && playing && (
                  <span className="mt-2 h-1 w-16 overflow-hidden rounded-full bg-line">
                    <motion.span key={`p${i}`} className="block h-full bg-brand" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: STEP / 1000, ease: "linear" }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={y.year}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="mt-8 grid gap-6 rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-45px_rgb(var(--glow)/0.55)] sm:p-9 lg:grid-cols-[1fr_1.2fr] lg:gap-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
              {y.year} · {y.level}
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">{y.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{y.text}</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">Learning Areas</div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {y.areas.map((a, k) => (
                <motion.span
                  key={a}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + k * 0.06 }}
                  className="rounded-2xl border border-brand/20 bg-brand/5 px-4 py-2.5 text-sm font-semibold"
                >
                  {a}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex justify-center">
        <button onClick={() => setAuto((a) => !a)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted hover:text-fg">
          {auto ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {auto ? "Pause journey" : "Play journey"}
        </button>
      </div>
    </div>
  );
}

/* ---------------- pillar 3: faculty illustration ---------------- */

export function FacultyVisual() {
  const chips = ["Technology Awareness", "Digital Resources", "Academic Integration", "Continuous Development", "Emerging Technologies"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-[2rem] bg-accent/25" />
        <span className="relative grid size-28 place-items-center rounded-[2rem] bg-accent-gradient text-white shadow-[0_20px_50px_-15px_rgb(var(--glow-accent)/0.8)]">
          <UserCog className="size-12" />
        </span>
      </div>
      {chips.map((c, i) => {
        const r = ((i * 72 - 90) * Math.PI) / 180;
        const x = +(50 + 40 * Math.cos(r)).toFixed(3);
        const y = +(50 + 40 * Math.sin(r)).toFixed(3);
        return (
          <motion.div
            key={c}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className="glass animate-float block whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-lg sm:text-xs" style={{ animationDelay: `${-i * 1.2}s` }}>
              {c}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------------- who benefits ---------------- */

const stakeholders = [
  { icon: Building2, who: "Institutional Management", value: "A structured digital campus initiative" },
  { icon: School, who: "Principals and Directors", value: "Technology-enabled academic positioning" },
  { icon: Layers, who: "HODs and Departments", value: "Organised technology learning opportunities" },
  { icon: Presentation, who: "Faculty Members", value: "Digital resource exposure and technology learning" },
  { icon: GraduationCap, who: "Students", value: "Progressive technology learning and development" },
  { icon: Cpu, who: "IT Departments", value: "Institutional technology ecosystem orientation" },
];

export function StakeholderGrid() {
  const [hi, setHi] = useState(0);
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-3 sm:grid-cols-2">
        {stakeholders.map((s, i) => {
          const on = hi === i;
          return (
            <button
              key={s.who}
              type="button"
              onMouseEnter={() => setHi(i)}
              onFocus={() => setHi(i)}
              onClick={() => setHi(i)}
              aria-pressed={on}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${on ? "border-brand/50 bg-brand/8 shadow-[0_16px_40px_-24px_rgb(var(--glow)/0.8)]" : "border-line bg-surface hover:border-brand/30"}`}
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors ${on ? "bg-brand-gradient text-white" : "bg-brand/10 text-brand"}`}>
                <s.icon className="size-5" />
              </span>
              <span className="font-display font-bold">{s.who}</span>
            </button>
          );
        })}
      </div>
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient animate-gradient p-8 text-white shadow-[0_30px_60px_-30px_rgb(var(--glow)/0.8)] sm:p-10">
        <div aria-hidden className="absolute -right-12 -top-12 size-48 animate-blob rounded-full bg-white/15 blur-2xl" />
        <div className="relative text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Value Proposition</div>
        <AnimatePresence mode="wait">
          <motion.div key={hi} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="relative">
            {(() => {
              const S = stakeholders[hi];
              return (
                <>
                  <span className="mt-6 grid size-14 place-items-center rounded-2xl bg-white/20">
                    <S.icon className="size-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold">{S.who}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/90">{S.value}</p>
                </>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
