"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AppWindow, ClipboardX, Eye, IdCard, Maximize, Mic, ShieldCheck, Users } from "lucide-react";

const signals = [
  { key: "id", icon: IdCard, label: "ID verification" },
  { key: "face", icon: Eye, label: "Face tracking" },
  { key: "multi", icon: Users, label: "Multiple faces" },
  { key: "audio", icon: Mic, label: "Audio monitoring" },
  { key: "tab", icon: AppWindow, label: "Tab-switch guard" },
  { key: "paste", icon: ClipboardX, label: "Copy-paste lock" },
  { key: "full", icon: Maximize, label: "Full-screen lock" },
] as const;

type SigKey = (typeof signals)[number]["key"];

// A scripted session that loops: each step may raise a flag on one signal.
const script: { t: string; msg: string; flag?: SigKey; delta: number }[] = [
  { t: "00:00", msg: "Identity verified against ID photo", delta: 0 },
  { t: "04:12", msg: "Candidate switched browser tab", flag: "tab", delta: -6 },
  { t: "04:14", msg: "Returned to test window", delta: 0 },
  { t: "11:37", msg: "Second face detected in frame", flag: "multi", delta: -8 },
  { t: "11:41", msg: "Single face restored", delta: 0 },
  { t: "18:05", msg: "Background voices detected", flag: "audio", delta: -5 },
  { t: "25:00", msg: "Session flagged for human review", delta: 0 },
];

/** Live proctoring simulation: signals light up, a log streams in and the integrity score reacts. */
export function Proctoring() {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % (script.length + 1)), step === script.length ? 2500 : 1700);
    return () => clearTimeout(t);
  }, [step, inView]);

  const shown = script.slice(0, step);
  const score = 100 + shown.reduce((a, s) => a + s.delta, 0);
  const current = script[step - 1];
  const activeFlag = current?.flag;
  const flagged = new Set(shown.filter((s) => s.flag).map((s) => s.flag));

  return (
    <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* camera + signals */}
      <div className="rounded-[2rem] border border-line bg-surface p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-800">
            <svg viewBox="0 0 160 120" className="absolute inset-0 size-full text-slate-500/70 dark:text-slate-500">
              <circle cx="80" cy="50" r="22" fill="currentColor" />
              <path d="M38 120c4-30 22-44 42-44s38 14 42 44z" fill="currentColor" />
              <AnimatePresence>
                {activeFlag === "multi" && (
                  <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                    <circle cx="135" cy="58" r="14" fill="currentColor" opacity="0.8" />
                    <path d="M110 120c3-22 14-32 25-32s22 10 25 32z" fill="currentColor" opacity="0.8" />
                  </motion.g>
                )}
              </AnimatePresence>
            </svg>
            <motion.div
              className={`absolute rounded-lg border-2 ${activeFlag ? "border-red-500" : "border-emerald-400"}`}
              animate={{ left: ["33%", "36%", "32%", "33%"], top: ["16%", "18%", "15%", "16%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: "34%", height: "44%" }}
            />
            <AnimatePresence>
              {activeFlag === "multi" && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute right-[3%] top-[30%] h-[38%] w-[22%] rounded-lg border-2 border-red-500" />
              )}
            </AnimatePresence>
            <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-bold text-white">
              <span className="size-1.5 animate-pulse rounded-full bg-red-500" /> REC
            </span>
            <AnimatePresence mode="wait">
              {current && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`absolute inset-x-2 bottom-2 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur ${current.flag ? "bg-red-500/85" : "bg-emerald-600/80"}`}
                >
                  {current.msg}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
            {signals.map((s) => {
              const live = activeFlag === s.key;
              const wasFlagged = flagged.has(s.key);
              return (
                <motion.li
                  key={s.key}
                  animate={live ? { x: [0, -3, 3, -2, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    live ? "border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-400" : wasFlagged ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400" : "border-line text-fg"
                  }`}
                >
                  <s.icon className="size-4 shrink-0" />
                  <span className="flex-1">{s.label}</span>
                  <span className={`size-2 rounded-full ${live ? "animate-ping bg-red-500" : wasFlagged ? "bg-amber-500" : "bg-emerald-500"}`} />
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* integrity score + log */}
      <div className="flex flex-col rounded-[2rem] border border-line bg-surface p-5 sm:p-7">
        <div className="flex items-center gap-5">
          <div className="relative size-28 shrink-0">
            <svg viewBox="0 0 36 36" className="size-full -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="3" />
              <motion.circle
                cx="18" cy="18" r="15.9" fill="none" strokeWidth="3" strokeLinecap="round"
                animate={{ pathLength: score / 100, stroke: score > 90 ? "#10b981" : score > 82 ? "#f59e0b" : "#ef4444" }}
                transition={{ duration: 0.6 }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className="font-display text-2xl font-extrabold">{score}</div>
                <div className="text-[10px] text-muted">integrity</div>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-bold"><ShieldCheck className="size-5 text-emerald-500" /> Integrity score</div>
            <p className="mt-1 text-sm text-muted">Every signal is time-stamped with evidence. Suspicious sessions are flagged for human review, never auto-rejected.</p>
          </div>
        </div>

        <div className="mt-6 flex-1 rounded-2xl bg-[#0b1020] p-4 font-mono text-[11px] leading-relaxed">
          <div className="mb-2 text-slate-500">{"// proctoring event log · candidate #A1042"}</div>
          <AnimatePresence initial={false}>
            {shown.map((s) => (
              <motion.div key={s.t + s.msg} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
                <span className="text-slate-500">{s.t}</span>
                <span className={s.flag ? "text-red-400" : "text-emerald-400"}>{s.flag ? "⚑" : "✓"}</span>
                <span className="text-slate-200">{s.msg}</span>
                {s.delta !== 0 && <span className="ml-auto text-red-400">{s.delta}</span>}
              </motion.div>
            ))}
          </AnimatePresence>
          <span className="inline-block h-3 w-1.5 animate-pulse bg-sky-300 align-middle" />
        </div>
      </div>
    </div>
  );
}
