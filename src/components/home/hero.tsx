"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  Bot,
  Boxes,
  Brain,
  CircuitBoard,
  Cloud,
  Code2,
  Cpu,
  Database,
  Drone,
  Glasses,
  Infinity as InfinityIcon,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
} from "lucide-react";
import { ButtonLink } from "../ui";
import { LogoMark } from "../logo";
import { Counter } from "../motion";
import { ParticleField } from "../particle-field";
import { domains } from "@/data/domains";

const words = ["Universities", "Enterprises", "Placement Cells", "Learners"];

type Orb = { icon: React.ElementType; label: string; a: number; hot?: boolean };

const rings: { inset: string; duration: number; reverse?: boolean; items: Orb[] }[] = [
  {
    inset: "27%",
    duration: 26,
    items: [
      { icon: Cloud, label: "Cloud", a: 0 },
      { icon: Brain, label: "AI & ML", a: 90, hot: true },
      { icon: ShieldCheck, label: "Security", a: 180 },
      { icon: Wifi, label: "IoT", a: 270, hot: true },
    ],
  },
  {
    inset: "14%",
    duration: 40,
    reverse: true,
    items: [
      { icon: Code2, label: "Full Stack", a: 20 },
      { icon: InfinityIcon, label: "DevOps", a: 92 },
      { icon: Bot, label: "Robotics", a: 164, hot: true },
      { icon: Database, label: "Data Science", a: 236 },
      { icon: Sparkles, label: "Gen AI", a: 308, hot: true },
    ],
  },
  {
    inset: "1%",
    duration: 64,
    items: [
      { icon: CircuitBoard, label: "Embedded", a: 10 },
      { icon: Boxes, label: "Blockchain", a: 70, hot: true },
      { icon: Glasses, label: "AR / VR", a: 130 },
      { icon: Network, label: "Networking", a: 190 },
      { icon: Smartphone, label: "Mobile", a: 250, hot: true },
      { icon: Drone, label: "Drones", a: 310 },
    ],
  },
];

const pos = (a: number) => {
  const r = (a * Math.PI) / 180;
  // rounded so the server and browser render identical strings (no hydration mismatch)
  return { x: +(50 + 50 * Math.cos(r)).toFixed(3), y: +(50 + 50 * Math.sin(r)).toFixed(3) };
};

function Ring({ inset, duration, reverse, items }: (typeof rings)[number]) {
  const spin = reverse ? "orbit-rev" : "orbit";
  const counter = reverse ? "orbit" : "orbit-rev";
  return (
    <div className="absolute" style={{ inset }}>
      {/* ring line + comet trail */}
      <div className="absolute inset-0 rounded-full border border-line/80" />
      <div
        className="absolute inset-0 rounded-full [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_0)]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0 70%, rgb(var(${reverse ? "--glow-accent" : "--glow"}) / 0.9), transparent 72%)`,
          animation: `${spin} ${duration / 2}s linear infinite`,
        }}
      />
      <div className="absolute inset-0" style={{ animation: `${spin} ${duration}s linear infinite` }}>
        {/* data beams from the core to each node */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {items.map((it, i) => {
            const p = pos(it.a);
            return (
              <line
                key={it.label}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke={`rgb(var(${it.hot ? "--glow-accent" : "--glow"}))`}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                vectorEffect="non-scaling-stroke"
                style={{ animation: `dash-flow ${2 + (i % 3) * 0.6}s linear infinite` }}
              />
            );
          })}
        </svg>
        {items.map((it) => {
          const p = pos(it.a);
          return (
            <div key={it.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <div style={{ animation: `${counter} ${duration}s linear infinite` }}>
                <div
                  title={it.label}
                  className="group flex items-center gap-1.5 rounded-xl border border-line bg-surface/95 p-1 shadow-lg shadow-black/5 backdrop-blur transition-transform duration-300 hover:scale-110 sm:rounded-2xl sm:p-1.5 sm:pr-2.5"
                >
                  <span
                    className={`grid size-7 place-items-center rounded-lg text-white sm:size-8 sm:rounded-xl ${
                      it.hot ? "bg-accent-gradient" : "bg-brand-gradient"
                    }`}
                  >
                    <it.icon className="size-3.5 sm:size-4" />
                  </span>
                  <span className="hidden whitespace-nowrap text-[11px] font-semibold sm:block">{it.label}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeroVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 110, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 110, damping: 18 });
  const coreX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 90, damping: 16 });
  const coreY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), { stiffness: 90, damping: 16 });

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[580px] [perspective:1400px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative size-full [transform-style:preserve-3d]">
        <div aria-hidden className="absolute inset-[18%] rounded-full bg-brand/15 blur-3xl" />
        <div aria-hidden className="absolute inset-[30%] animate-pulse rounded-full bg-accent/15 blur-3xl" />

        {rings.map((r) => (
          <Ring key={r.inset} {...r} />
        ))}

        {/* core */}
        <motion.div style={{ x: coreX, y: coreY }} className="absolute left-1/2 top-1/2 -ml-14 -mt-14 sm:-ml-16 sm:-mt-16">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/30" />
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent/30 [animation-delay:1.2s]" />
          <div className="relative size-28 rounded-full p-[3px] sm:size-32">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, var(--brand), var(--brand-2), var(--accent), var(--accent-2), var(--brand))",
                animation: "orbit 6s linear infinite",
              }}
            />
            <div className="relative grid size-full place-items-center rounded-full bg-surface shadow-[0_20px_60px_-15px_rgb(var(--glow)/0.7)]">
              <LogoMark className="size-16 sm:size-20" />
            </div>
          </div>
        </motion.div>

        {/* floating cards in the free corners */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="absolute -left-1 top-0 hidden sm:block">
          <div className="glass animate-float rounded-2xl p-3.5 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <BadgeCheck className="size-4 text-emerald-500" /> Academic MoUs
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold">
              <Counter value="50+" />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.7 }} className="absolute -right-3 top-2 hidden sm:block">
          <div className="glass animate-float rounded-2xl p-3.5 shadow-xl [animation-delay:-2s]">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <Activity className="size-4 text-accent" /> Assessments
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold">
              <Counter value="10,000+" />
            </div>
            <div className="mt-2 flex h-7 items-end gap-1">
              {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                <motion.span
                  key={i}
                  className={`w-1.5 rounded-sm ${i % 3 === 2 ? "bg-accent-gradient" : "bg-brand-gradient"}`}
                  animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.6}%`, `${h}%`] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.7 }} className="absolute -bottom-2 -left-2 sm:bottom-0 sm:-left-4">
          <div className="glass animate-float w-48 rounded-2xl p-3 shadow-xl [animation-delay:-4s] sm:w-56 sm:p-3.5">
            <div className="flex items-center justify-between text-[11px] sm:text-xs">
              <span className="flex items-center gap-1.5 font-medium text-muted">
                <Cpu className="size-4 text-brand" /> Live Lab · Robotics
              </span>
              <span className="flex items-center gap-1 font-semibold text-emerald-500">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> LIVE
              </span>
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <motion.div className="h-full rounded-full bg-accent-gradient" animate={{ width: ["8%", "94%", "8%"] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
            </div>
            <div className="mt-1.5 text-[11px] text-muted">Flashing firmware to rover…</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.7 }} className="absolute -bottom-2 -right-2 hidden sm:bottom-2 sm:-right-4 sm:block">
          <div className="glass animate-float rounded-2xl px-3.5 py-3 shadow-xl [animation-delay:-1s]">
            <div className="text-xs font-medium text-muted">Tech domains</div>
            <div className="mt-0.5 font-display text-2xl font-extrabold">
              <Counter value={`${domains.length}+`} className="text-accent-gradient" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Pill with a looping ticker of every domain we cover. */
function DomainTicker() {
  const row = [...domains, ...domains];
  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand/25 bg-surface/70 p-1 pr-0 backdrop-blur">
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-accent-gradient animate-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-white" />
          <span className="relative size-1.5 rounded-full bg-white" />
        </span>
        {domains.length}+ Domains
      </span>
      <div className="mask-fade-x w-[15rem] overflow-hidden sm:w-[22rem]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center text-xs font-semibold uppercase tracking-[0.12em] text-brand">
          {row.map((d, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              {d}
              <span className="mx-2.5 size-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, []);

  // cursor spotlight
  const sx = useMotionValue(-1000);
  const sy = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgb(var(--glow) / 0.12), transparent 70%)`;

  return (
    <section
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(e.clientX - r.left);
        sy.set(e.clientY - r.top);
      }}
    >
      {/* layered animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg animate-grid mask-radial" />
        <div className="absolute -left-32 -top-32 size-[30rem] animate-blob rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -right-24 top-10 size-[26rem] animate-blob rounded-full bg-brand-2/20 blur-3xl [animation-delay:-6s]" />
        <div className="absolute bottom-[-10rem] left-1/3 size-[24rem] animate-blob rounded-full bg-accent/20 blur-3xl [animation-delay:-12s]" />
        <ParticleField className="opacity-60 lg:opacity-100 lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.25)_30%,#000_55%)]" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-6">
        <div className="min-w-0">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <DomainTicker />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem] xl:text-6xl"
          >
            Technology-Enabled Education &amp; <span className="text-gradient">Workforce</span>{" "}
            <span className="text-accent-gradient">Ecosystem</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-5 flex flex-wrap items-center gap-x-2 font-display text-lg font-semibold sm:text-xl"
          >
            <span className="text-muted">Industry-ready talent for</span>
            <span className="relative inline-flex h-[1.6em] min-w-[11ch] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={words[i]}
                  initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 whitespace-nowrap text-accent"
                >
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Building industry-ready talent through applied technology and institutional excellence: Centers of
            Excellence, outcome-driven training and assessment platforms across Cloud, AI, IoT, Robotics and more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/courses">Explore Programs</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Partner With Us
            </ButtonLink>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6 text-xs text-muted">
            Subject to authorized partnership status and approved branding.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
