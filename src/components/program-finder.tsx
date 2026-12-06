"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Brain, Briefcase, Cloud, Code2, Database, GraduationCap, Infinity as InfinityIcon, RotateCcw, Server, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { courses, inr, type Category } from "@/data/courses";
import { CourseArt } from "./course-card";

const backgrounds = [
  { k: "student", l: "Student / fresher", icon: GraduationCap },
  { k: "dev", l: "Software developer", icon: Code2 },
  { k: "ops", l: "IT / support / ops", icon: Wrench },
  { k: "pro", l: "Working professional, switching roles", icon: Briefcase },
] as const;

const interests: { k: Category | "devops-pick"; l: string; icon: React.ElementType }[] = [
  { k: "Cloud", l: "Cloud & infrastructure", icon: Cloud },
  { k: "DevOps", l: "Automation & DevOps", icon: InfinityIcon },
  { k: "Full Stack", l: "Building web apps", icon: Server },
  { k: "AI & ML", l: "AI & machine learning", icon: Brain },
  { k: "Cybersecurity", l: "Cybersecurity", icon: ShieldCheck },
  { k: "Data Science", l: "Data & analytics", icon: Database },
];

function recommend(bg: string, interest: string) {
  const pool = courses.filter((c) => c.category === interest && c.fee);
  if (!pool.length) return courses[0];
  // students lean towards broader, beginner-friendly tracks; others towards the deepest track
  const score = (lvl = "") => (bg === "student" ? (lvl.includes("Beginner") ? 3 : lvl.startsWith("Intermediate") ? 2 : 1) : lvl.includes("Advanced") ? 3 : 2);
  return [...pool].sort((a, b) => score(b.level) - score(a.level) || (bg === "student" ? a.weeks - b.weeks : b.weeks - a.weeks))[0];
}

/** Two-question quiz that recommends a program. */
export function ProgramFinder() {
  const [bg, setBg] = useState<string | null>(null);
  const [interest, setInterest] = useState<string | null>(null);
  const step = !bg ? 0 : !interest ? 1 : 2;
  const pick = bg && interest ? recommend(bg, interest) : null;

  const Option = ({ on, label, Icon, onClick, i }: { on?: boolean; label: string; Icon: React.ElementType; onClick: () => void; i: number }) => (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-colors ${on ? "border-brand bg-brand/10" : "border-line bg-bg/60 hover:border-brand/40"}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white"><Icon className="size-5" /></span>
      {label}
    </motion.button>
  );

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.55)] sm:p-9">
      <div aria-hidden className="absolute -right-24 -top-24 size-64 animate-blob rounded-full bg-accent/10 blur-3xl" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-accent-gradient text-white"><Sparkles className="size-5" /></span>
          <div>
            <div className="font-display text-xl font-extrabold">Program Finder</div>
            <div className="text-xs text-muted">Two quick questions, one recommendation</div>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((s) => (
            <motion.span key={s} className="h-1.5 rounded-full" animate={{ width: s === step ? 28 : 10, backgroundColor: s <= step ? "var(--accent)" : "var(--line)" }} />
          ))}
        </div>
      </div>

      <div className="relative mt-7 min-h-64">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h3 className="font-display text-lg font-bold">Where are you today?</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {backgrounds.map((b, i) => <Option key={b.k} i={i} label={b.l} Icon={b.icon} onClick={() => setBg(b.k)} />)}
              </div>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h3 className="font-display text-lg font-bold">What excites you most?</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {interests.map((t, i) => <Option key={t.k} i={i} label={t.l} Icon={t.icon} onClick={() => setInterest(t.k)} />)}
              </div>
              <button onClick={() => setBg(null)} className="mt-4 text-xs font-semibold text-muted hover:text-fg">← Back</button>
            </motion.div>
          )}
          {step === 2 && pick && (
            <motion.div key="s2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="grid items-center gap-6 md:grid-cols-[1fr_1.1fr]">
              <motion.div initial={{ rotate: -6, y: 30 }} animate={{ rotate: 0, y: 0 }} transition={{ type: "spring", stiffness: 160, damping: 14 }} className="group overflow-hidden rounded-3xl">
                <CourseArt course={pick} />
              </motion.div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">Your best match</div>
                <h3 className="mt-1 font-display text-2xl font-extrabold">{pick.title}</h3>
                <p className="mt-2 text-sm text-muted">{pick.intro}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-surface-2 px-3 py-1">{pick.weeks} weeks</span>
                  {pick.level && <span className="rounded-full bg-surface-2 px-3 py-1">{pick.level}</span>}
                  {pick.fee && <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">{inr(pick.fee)}</span>}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/courses/${pick.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-sm font-bold text-white shadow-lg">
                    View program <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <button
                    onClick={() => {
                      setBg(null);
                      setInterest(null);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
                  >
                    <RotateCcw className="size-4" /> Start over
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
