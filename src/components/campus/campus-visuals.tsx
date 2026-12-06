"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useInView } from "framer-motion";
import { Binary, Brain, Layers, Mic, Play, RotateCcw, Users } from "lucide-react";

// deterministic pseudo-random score per student (0..99) so server and client agree
const score = (i: number) => (i * 47 + 13) % 100;

/* ---------- hero: batch readiness tracker ---------- */

const stages = ["Baseline", "Bootcamps", "Mock interviews", "Drive ready"];
export function CampusHeroVisual() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setS((v) => (v + 1) % (stages.length + 1)), 1600);
    return () => clearInterval(t);
  }, []);
  const stage = Math.min(s, stages.length - 1);
  const threshold = [70, 50, 32, 18][stage];
  const ready = Array.from({ length: 48 }).filter((_, i) => score(i) >= threshold).length;

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto w-full max-w-lg">
      <div aria-hidden className="absolute -inset-8 -z-10 animate-pulse rounded-[3rem] bg-accent/15 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-surface-2/70 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-bold"><Users className="size-4 text-brand" /> Batch placement readiness</div>
          <span className="text-[11px] font-semibold text-muted">48 students</span>
        </div>
        <div className="p-5">
          <div className="flex gap-1.5">
            {stages.map((st, i) => (
              <div key={st} className="flex-1">
                <div className={`h-1.5 rounded-full transition-colors duration-500 ${i <= stage ? "bg-accent" : "bg-line"}`} />
                <div className={`mt-1.5 text-[10px] font-semibold ${i === stage ? "text-accent" : "text-muted"}`}>{st}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-12 gap-1.5">
            {Array.from({ length: 48 }).map((_, i) => {
              const ok = score(i) >= threshold;
              return (
                <motion.span
                  key={i}
                  className={`aspect-square rounded-full transition-colors duration-700 ${ok ? "bg-emerald-500" : "bg-line"}`}
                  animate={ok ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                  transition={{ duration: 0.5, delay: (i % 12) * 0.03 }}
                />
              );
            })}
          </div>
          <div className="mt-5 flex items-end justify-between">
            <div>
              <div className="text-xs text-muted">Interview-ready</div>
              <motion.div key={ready} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-3xl font-extrabold text-emerald-500">{Math.round((ready / 48) * 100)}%</motion.div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="max-w-[60%] rounded-2xl rounded-br-sm bg-brand-gradient px-3 py-2 text-xs text-white">
                {["Baseline test done. Weak areas mapped per student.", "DSA and aptitude bootcamps in progress.", "Interviewer: Walk me through your capstone design.", "Batch shortlisted for the upcoming campus drive."][stage]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">Illustrative example of a batch progressing through the program.</p>
    </motion.div>
  );
}

/* ---------- training hours planner ---------- */

const pillars = [
  { icon: Binary, hours: 60, tag: "60 Hours", title: "Algorithmic Problem Solving & DSA", text: "Data structures, algorithms and coding-round practice on the patterns recruiters test.", color: "var(--brand)" },
  { icon: Brain, hours: 40, tag: "40 Hours", title: "Aptitude & Logical Reasoning", text: "Quantitative, logical and verbal reasoning for first-round online assessments.", color: "var(--brand-2)" },
  { icon: Layers, hours: 50, tag: "50 Hours", title: "Production Tech Stack Bootcamps", text: "Hands-on bootcamps on the stacks companies actually hire for.", color: "var(--accent)" },
  { icon: Mic, hours: 0, tag: "Per Candidate", title: "1-on-1 Industry Mock Interviews", text: "Realistic technical and HR interviews with structured feedback for each student.", color: "var(--accent-2)" },
];

export function TrainingPlan() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setI((v) => (v + 1) % pillars.length), 3200);
    return () => clearTimeout(t);
  }, [i, auto, inView]);

  const total = pillars.reduce((a, p) => a + p.hours, 0);
  const C = 2 * Math.PI * 15.9;
  const offsets = pillars.map((_, k) => pillars.slice(0, k).reduce((a, p) => a + (p.hours / total) * C, 0));
  const P = pillars[i];

  return (
    <div ref={ref} className="mt-14 grid items-center gap-8 lg:grid-cols-[360px_1fr]">
      <div className="relative mx-auto size-72 sm:size-80">
        <svg viewBox="0 0 36 36" className="size-full -rotate-90">
          {pillars.filter((p) => p.hours).map((p) => {
            const k = pillars.indexOf(p);
            const len = (p.hours / total) * C;
            return (
              <motion.circle
                key={p.title}
                cx="18" cy="18" r="15.9" fill="none" stroke={p.color} strokeLinecap="butt"
                strokeDasharray={`${len - 0.6} ${C}`}
                strokeDashoffset={-offsets[k]}
                initial={{ strokeWidth: 3.2, opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                animate={{ strokeWidth: k === i ? 4.6 : 3.2, opacity: k === i || i === 3 ? 1 : 0.45 }}
                transition={{ duration: 0.4 }}
                className="cursor-pointer"
                onClick={() => {
                  setI(k);
                  setAuto(false);
                }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
              <P.icon className="mx-auto size-7" style={{ color: P.color }} />
              <div className="mt-1 font-display text-3xl font-extrabold">{P.hours ? `${P.hours}h` : "1:1"}</div>
              <div className="text-xs text-muted">{P.hours ? `of ${total} classroom hours` : "per candidate"}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {pillars.map((p, k) => {
          const on = k === i;
          return (
            <motion.button
              key={p.title}
              onClick={() => {
                setI(k);
                setAuto(false);
              }}
              whileHover={{ y: -3 }}
              className={`relative overflow-hidden rounded-3xl border p-5 text-left transition-all duration-300 ${on ? "border-transparent bg-surface shadow-[0_20px_50px_-24px_rgb(var(--glow)/0.6)]" : "border-line bg-surface/60"}`}
            >
              {on && <motion.span layoutId="pillar-ring" className="absolute inset-0 rounded-3xl border-2" style={{ borderColor: p.color }} />}
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl text-white" style={{ background: p.color }}><p.icon className="size-5" /></span>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: p.color }}>{p.tag}</span>
              </div>
              <div className="mt-3 font-display font-bold leading-snug">{p.title}</div>
              <p className="mt-1.5 text-sm text-muted">{p.text}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- cohort segmentation ---------- */

const groups = [
  { k: "f", l: "Foundation", range: [0, 40], cls: "bg-accent" },
  { k: "i", l: "Intermediate", range: [40, 75], cls: "bg-brand-2" },
  { k: "a", l: "Advanced", range: [75, 101], cls: "bg-brand" },
];

export function CohortSegmentation() {
  const [run, setRun] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25%" });
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setRun(true), 900);
    return () => clearTimeout(t);
  }, [inView]);

  const students = Array.from({ length: 36 }).map((_, i) => ({ i, s: score(i * 3 + 1) }));
  const groupOf = (s: number) => groups.find((g) => s >= g.range[0] && s < g.range[1])!;

  return (
    <div ref={ref} className="mt-12 rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-display text-lg font-bold">{run ? "Cohorts created from the diagnostic test" : "36 students before the diagnostic test"}</div>
          <div className="text-sm text-muted">Each student is placed in the cohort that matches their baseline score.</div>
        </div>
        <button onClick={() => setRun((r) => !r)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-sm font-bold text-white shadow-lg">
          {run ? <RotateCcw className="size-4" /> : <Play className="size-4" />} {run ? "Reset" : "Run diagnostic"}
        </button>
      </div>
      <LayoutGroup>
        {!run ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {students.map((st) => (
              <motion.span key={st.i} layoutId={`stu-${st.i}`} className="grid size-9 place-items-center rounded-full bg-surface-2 text-[10px] font-bold text-muted">
                {st.i + 1}
              </motion.span>
            ))}
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {groups.map((g) => {
              const members = students.filter((st) => groupOf(st.s).k === g.k);
              return (
                <div key={g.k} className="rounded-2xl border border-line p-4">
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${g.cls}`} />{g.l}</span>
                    <span className="text-muted">{members.length}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {members.map((st) => (
                      <motion.span
                        key={st.i}
                        layoutId={`stu-${st.i}`}
                        transition={{ type: "spring", stiffness: 160, damping: 18, delay: st.i * 0.015 }}
                        className={`grid size-9 place-items-center rounded-full text-[10px] font-bold text-white ${g.cls}`}
                      >
                        {st.s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </LayoutGroup>
      <p className="mt-4 text-xs text-muted">Illustrative scores. Real cohorts use the proctored baseline assessment.</p>
    </div>
  );
}
