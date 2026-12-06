"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Building2, Factory, HeartPulse, Landmark, RadioTower, ShoppingCart, Target } from "lucide-react";

// NOTE: sample programs are illustrative drafts. Review with the client before going live.
const industries = [
  { icon: Building2, name: "IT Services & SaaS", focus: "Billable-ready engineers on client stacks, fast.", tracks: ["Fresh-hire onboarding on your delivery stack", "Cloud & DevOps certification readiness", "GenAI for engineering productivity"], outcome: "Shorter bench time and faster project allocation" },
  { icon: Landmark, name: "Banking & Financial Services", focus: "Secure, compliant platforms and data-driven decisions.", tracks: ["Cloud security & compliance controls", "Data engineering for risk analytics", "Secure API & microservices design"], outcome: "Modernisation without compromising compliance" },
  { icon: HeartPulse, name: "Healthcare & Pharma", focus: "Data, AI and privacy-first engineering for clinical systems.", tracks: ["Healthcare data pipelines & analytics", "Applied ML for clinical & operations data", "Privacy & security engineering"], outcome: "Teams ready to ship data and AI use cases responsibly" },
  { icon: Factory, name: "Manufacturing & Industrial", focus: "Connected factories, automation and predictive maintenance.", tracks: ["IoT & edge computing", "Robotics & industrial automation", "Predictive maintenance with ML"], outcome: "Shop-floor data turned into uptime and efficiency" },
  { icon: ShoppingCart, name: "Retail & E-commerce", focus: "Scalable storefronts and personalisation at scale.", tracks: ["High-traffic cloud architecture", "Recommendation systems with ML", "Full stack performance engineering"], outcome: "Peak-season ready platforms and smarter personalisation" },
  { icon: RadioTower, name: "Telecom & Networking", focus: "Cloud-native networks and automated operations.", tracks: ["Kubernetes for network functions", "Network automation & observability", "Security operations (SOC)"], outcome: "Automated, observable and secure network operations" },
];

export function IndustryTailor() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });

  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setI((v) => (v + 1) % industries.length), 4500);
    return () => clearTimeout(t);
  }, [i, auto, inView]);

  const it = industries[i];
  return (
    <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="grid grid-cols-2 gap-3 self-start">
        {industries.map((ind, k) => {
          const on = k === i;
          return (
            <button
              key={ind.name}
              onClick={() => {
                setI(k);
                setAuto(false);
              }}
              className={`relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                on ? "border-transparent text-white shadow-lg" : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/30"
              }`}
            >
              {on && <motion.span layoutId="ind-bg" className="absolute inset-0 bg-brand-gradient" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <ind.icon className={`relative size-6 ${on ? "" : "text-brand"}`} />
              <span className="relative text-sm font-bold leading-snug">{ind.name}</span>
              {on && auto && (
                <motion.span key={i} className="absolute bottom-0 left-0 h-1 bg-white/70" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 4.5, ease: "linear" }} />
              )}
            </button>
          );
        })}
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-9">
        <div aria-hidden className="absolute -bottom-20 -right-20 size-64 animate-blob rounded-full bg-accent/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="flex items-center gap-3">
              <motion.span initial={{ rotate: -20, scale: 0.6 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring" }} className="grid size-12 place-items-center rounded-2xl bg-accent-gradient text-white">
                <it.icon className="size-6" />
              </motion.span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">Sample program for</div>
                <h3 className="font-display text-xl font-extrabold sm:text-2xl">{it.name}</h3>
              </div>
            </div>
            <p className="mt-4 text-muted">{it.focus}</p>
            <div className="mt-6 space-y-2.5">
              {it.tracks.map((t, k) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + k * 0.12 }}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-bg/60 p-3.5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand/10 font-display text-sm font-extrabold text-brand">{k + 1}</span>
                  <span className="text-sm font-semibold">{t}</span>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 flex items-center gap-3 rounded-2xl bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400"
            >
              <Target className="size-5 shrink-0" /> Target outcome: {it.outcome}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
