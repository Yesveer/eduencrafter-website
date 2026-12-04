"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Mic, ShieldCheck, Timer, AppWindow } from "lucide-react";

const code = [
  "function maxProfit(prices) {",
  "  let min = Infinity, best = 0;",
  "  for (const p of prices) {",
  "    min = Math.min(min, p);",
  "    best = Math.max(best, p - min);",
  "  }",
  "  return best;",
  "}",
];

/** Live mock of a proctored coding test: typing code, countdown, face tracking, test results. */
export function AssessmentVisual() {
  const full = code.join("\n");
  const [n, setN] = useState(0);
  const [secs, setSecs] = useState(45 * 60);

  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= full.length + 40 ? 0 : v + 1)), 55);
    const c = setInterval(() => setSecs((s) => (s <= 0 ? 45 * 60 : s - 1)), 1000);
    return () => {
      clearInterval(t);
      clearInterval(c);
    };
  }, [full.length]);

  const typed = full.slice(0, n);
  const done = n >= full.length;
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative mx-auto w-full max-w-lg"
    >
      <div aria-hidden className="absolute -inset-6 -z-10 animate-pulse rounded-[3rem] bg-brand/20 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-semibold text-muted">Full Stack Track · Q2 of 2</span>
          <span className="flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 font-mono text-xs font-bold text-brand">
            <Timer className="size-3.5" />
            {mm}:{ss}
          </span>
        </div>

        <div className="grid grid-cols-[1fr_118px] sm:grid-cols-[1fr_140px]">
          <pre className="min-h-56 overflow-hidden bg-[#0b1020] p-4 font-mono text-[11px] leading-relaxed text-slate-200 sm:text-xs">
            {typed}
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-cyan-300 align-middle" />
          </pre>
          <div className="space-y-2 border-l border-line p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-800">
              <svg viewBox="0 0 100 120" className="absolute inset-0 size-full text-slate-500/70 dark:text-slate-500">
                <circle cx="50" cy="48" r="20" fill="currentColor" />
                <path d="M15 120c4-26 18-38 35-38s31 12 35 38z" fill="currentColor" />
              </svg>
              <motion.div
                className="absolute rounded-md border-2 border-emerald-400"
                animate={{ left: ["24%", "28%", "22%", "24%"], top: ["18%", "20%", "17%", "18%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ width: "52%", height: "44%" }}
              />
              <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-black/50 px-1 text-[9px] font-bold text-white">
                <span className="size-1.5 animate-pulse rounded-full bg-red-500" /> REC
              </span>
            </div>
            {[
              { icon: Eye, label: "Face Track" },
              { icon: Mic, label: "Audio Lock" },
              { icon: AppWindow, label: "Tab Guard" },
            ].map((x, i) => (
              <motion.div
                key={x.label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.2 }}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 sm:text-[11px]"
              >
                <x.icon className="size-3.5" /> {x.label}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="size-4" /> AI Secure Proctor Active
          </span>
          <motion.span
            key={done ? "pass" : "run"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-full px-2.5 py-1 font-semibold ${done ? "bg-emerald-500 text-white" : "bg-surface-2 text-muted"}`}
          >
            {done ? "✓ 12/12 tests passed" : "Running tests…"}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
