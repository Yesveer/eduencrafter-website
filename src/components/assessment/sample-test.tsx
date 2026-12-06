"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, RotateCcw, Trophy, XCircle } from "lucide-react";
import Link from "next/link";

const questions = [
  {
    skill: "Quantitative aptitude",
    q: "A train 150 m long passes a pole in 15 seconds. What is its speed in km/h?",
    options: ["30 km/h", "36 km/h", "40 km/h", "45 km/h"],
    answer: 1,
    why: "Speed = 150 ÷ 15 = 10 m/s, and 10 × 18/5 = 36 km/h.",
  },
  {
    skill: "Logical reasoning",
    q: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: 2,
    why: "The gaps grow by 2 each time (4, 6, 8, 10, 12), so 30 + 12 = 42.",
  },
  {
    skill: "Data structures",
    q: "What is the time complexity of binary search on a sorted array of n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    why: "Each comparison halves the search space, giving O(log n).",
  },
  {
    skill: "Cloud & DevOps",
    q: "Which Kubernetes object keeps a specified number of identical pods running?",
    options: ["ConfigMap", "Service", "ReplicaSet", "Ingress"],
    answer: 2,
    why: "A ReplicaSet maintains the desired number of pod replicas (Deployments manage ReplicaSets).",
  },
  {
    skill: "SQL",
    q: "Which SQL clause filters groups after aggregation?",
    options: ["WHERE", "HAVING", "ORDER BY", "GROUP BY"],
    answer: 1,
    why: "WHERE filters rows before grouping; HAVING filters the aggregated groups.",
  },
];

const TOTAL = 150; // seconds

/** A real, working 5-question mini test with timer, instant feedback and a result summary. */
export function SampleTest({ ctaHref = "#assessment-demo" }: { ctaHref?: string }) {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [left, setLeft] = useState(TOTAL);
  const done = answers.length === questions.length || (started && left === 0);

  useEffect(() => {
    if (!started || done) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [started, done]);

  const reset = () => {
    setStarted(false);
    setI(0);
    setPicked(null);
    setAnswers([]);
    setLeft(TOTAL);
  };

  const next = () => {
    setAnswers((a) => [...a, picked]);
    setPicked(null);
    setI((v) => v + 1);
  };

  const score = answers.filter((a, k) => a === questions[k].answer).length;
  const Q = questions[Math.min(i, questions.length - 1)];
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.55)]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="flex gap-1.5"><span className="size-2.5 rounded-full bg-red-400" /><span className="size-2.5 rounded-full bg-amber-400" /><span className="size-2.5 rounded-full bg-emerald-400" /></span>
          <span className="ml-2">Sample Placement Test</span>
        </div>
        <div className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${left < 30 ? "bg-red-500/10 text-red-500" : "bg-brand/10 text-brand"}`}>
          <Clock className="size-4" /> {mm}:{ss}
        </div>
      </div>

      <div className="h-1.5 bg-surface-2">
        <motion.div className="h-full bg-accent-gradient" animate={{ width: `${(answers.length / questions.length) * 100}%` }} />
      </div>

      <div className="relative min-h-[420px] p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div key="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="flex flex-col items-center py-8 text-center">
              <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="grid size-16 place-items-center rounded-2xl bg-accent-gradient text-white shadow-lg">
                <Trophy className="size-8" />
              </motion.span>
              <h3 className="mt-5 font-display text-2xl font-extrabold">5 questions · 2.5 minutes</h3>
              <p className="mt-2 max-w-md text-muted">Aptitude, reasoning, DSA, cloud and SQL. The same experience your students and candidates get, minus the proctoring.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {questions.map((q) => (
                  <span key={q.skill} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">{q.skill}</span>
                ))}
              </div>
              <button onClick={() => setStarted(true)} className="group relative mt-8 overflow-hidden rounded-full bg-accent-gradient animate-gradient px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5">
                <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                <span className="relative">Start the test</span>
              </button>
            </motion.div>
          ) : done ? (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="relative mx-auto size-32">
                <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="3" />
                  <motion.circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: score / questions.length }} transition={{ duration: 1.2 }} />
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <div>
                    <div className="font-display text-3xl font-extrabold">{score}/{questions.length}</div>
                    <div className="text-xs text-muted">{TOTAL - left}s taken</div>
                  </div>
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold">{score >= 4 ? "Excellent! Interview-ready signals." : score >= 2 ? "Good start. A few gaps to close." : "Plenty of room to grow."}</h3>
              <div className="mx-auto mt-6 max-w-lg space-y-2 text-left">
                {questions.map((q, k) => {
                  const ok = answers[k] === q.answer;
                  return (
                    <motion.div key={q.skill} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.1 }} className="flex items-start gap-3 rounded-xl border border-line bg-bg/60 p-3 text-sm">
                      {ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" />}
                      <div>
                        <div className="font-semibold">{q.skill}</div>
                        <div className="text-xs text-muted">{q.why}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href={ctaHref} className="rounded-full bg-accent-gradient px-6 py-3 text-sm font-bold text-white shadow-lg">Get the full platform for your campus</Link>
                <button onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold"><RotateCcw className="size-4" /> Try again</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-brand">{Q.skill}</span>
                <span className="text-muted">Question {i + 1} of {questions.length}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">{Q.q}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {Q.options.map((o, k) => {
                  const reveal = picked !== null;
                  const correct = k === Q.answer;
                  const chosen = k === picked;
                  return (
                    <motion.button
                      key={o}
                      whileTap={{ scale: 0.97 }}
                      disabled={reveal}
                      onClick={() => setPicked(k)}
                      className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-colors ${
                        reveal && correct
                          ? "border-emerald-500 bg-emerald-500/10"
                          : reveal && chosen
                            ? "border-red-500 bg-red-500/10"
                            : "border-line hover:border-brand/50 hover:bg-brand/5"
                      }`}
                    >
                      <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${reveal && correct ? "bg-emerald-500 text-white" : reveal && chosen ? "bg-red-500 text-white" : "bg-surface-2"}`}>
                        {String.fromCharCode(65 + k)}
                      </span>
                      {o}
                    </motion.button>
                  );
                })}
              </div>
              <AnimatePresence>
                {picked !== null && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex flex-col gap-4 rounded-2xl bg-surface-2/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm">
                      <span className={`font-bold ${picked === Q.answer ? "text-emerald-500" : "text-red-500"}`}>{picked === Q.answer ? "Correct. " : "Not quite. "}</span>
                      <span className="text-muted">{Q.why}</span>
                    </p>
                    <button onClick={next} className="shrink-0 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white">
                      {i === questions.length - 1 ? "See result" : "Next →"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
