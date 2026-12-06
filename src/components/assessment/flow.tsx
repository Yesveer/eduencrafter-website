"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, FileBarChart2, FilePlus2, GraduationCap, ListChecks, Send, ShieldCheck, UserCheck } from "lucide-react";
import { Counter } from "../motion";

const audiences = {
  college: {
    label: "For Colleges & TPOs",
    icon: GraduationCap,
    stages: [
      { icon: FilePlus2, title: "Create the test", text: "Pick a pre-built placement track or assemble sections from the question bank.", n: "1 test" },
      { icon: Send, title: "Invite the batch", text: "Bulk-upload students via Excel / CSV and schedule the window.", n: "1,200" },
      { icon: ShieldCheck, title: "Proctored attempt", text: "Secure browser, AI proctoring and auto-graded coding.", n: "1,140" },
      { icon: FileBarChart2, title: "Reports to the TPO", text: "Percentiles, weak areas per student and batch-level analytics.", n: "100%" },
    ],
  },
  recruiter: {
    label: "For Recruiters",
    icon: Briefcase,
    stages: [
      { icon: ListChecks, title: "Role-based test", text: "Start from a hiring track or mirror your own interview rounds.", n: "1 role" },
      { icon: Send, title: "Invite applicants", text: "Send links from your ATS or upload a candidate list.", n: "800" },
      { icon: ShieldCheck, title: "Proctored & auto-graded", text: "Integrity flags and code evaluation in seconds.", n: "690" },
      { icon: UserCheck, title: "Ranked shortlist", text: "Export the top candidates with reports to your ATS.", n: "120" },
    ],
  },
};

type Key = keyof typeof audiences;

/** Two-door flow with candidates streaming through each stage. Numbers are illustrative. */
export function Flow() {
  const [k, setK] = useState<Key>("college");
  const A = audiences[k];

  return (
    <div className="mt-12">
      <div className="mx-auto flex w-fit rounded-full border border-line bg-surface p-1.5">
        {(Object.keys(audiences) as Key[]).map((key) => {
          const on = key === k;
          const Icon = audiences[key].icon;
          return (
            <button key={key} onClick={() => setK(key)} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-6 ${on ? "text-white" : "text-muted hover:text-fg"}`}>
              {on && <motion.span layoutId="flow-tab" className="absolute inset-0 rounded-full bg-brand-gradient" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <Icon className="relative size-4" />
              <span className="relative">{audiences[key].label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="relative mt-12">
          {/* stream of candidates (desktop) */}
          <div aria-hidden className="absolute left-[12%] right-[12%] top-10 hidden h-1 rounded-full bg-line lg:block">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-brand via-brand-2 to-accent opacity-40" />
            {Array.from({ length: 10 }).map((_, d) => (
              <span
                key={d}
                className={`absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full ${d % 3 === 0 ? "bg-accent" : "bg-brand"} shadow-[0_0_10px_rgb(var(--glow)/0.8)]`}
                style={{ animation: `travel ${5 + (d % 4) * 0.7}s linear infinite`, animationDelay: `${-d * 0.6}s`, opacity: 1 - (d % 4) * 0.18 }}
              />
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {A.stages.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 grid size-20 place-items-center rounded-3xl border border-line bg-surface shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="absolute inset-0 animate-pulse-ring rounded-3xl bg-brand/25" style={{ animationDelay: `${i * 0.6}s` }} />
                  <span className={`grid size-14 place-items-center rounded-2xl text-white ${i === A.stages.length - 1 ? "bg-accent-gradient" : "bg-brand-gradient"}`}>
                    <s.icon className="size-7" />
                  </span>
                  <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-surface text-xs font-extrabold shadow ring-1 ring-line">{i + 1}</span>
                </div>
                <div className="mt-5 font-display text-3xl font-extrabold"><Counter value={s.n} className="text-gradient" /></div>
                <h3 className="mt-1 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 max-w-60 text-sm leading-relaxed text-muted">{s.text}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted">Numbers shown are an illustrative example drive.</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
