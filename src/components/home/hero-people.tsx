"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { BadgeCheck, CheckCircle2, Video } from "lucide-react";
import { Counter } from "../motion";

/* Illustrated people for the home hero. Everything is SVG + CSS keyframes (see globals.css → "Hero people"),
   so it stays light and keeps animating without JavaScript timers except the terminal and chat. */

const SKIN = { learner: "#e9b48c", mentor: "#c68863", grad: "#8d5a3b" };
const HAIR = { learner: "#2a1a14", mentor: "#3a2a20", grad: "#1a1110" };
const a = (name: string, dur: string, extra = "") => ({ animation: `${name} ${dur} ease-in-out infinite ${extra}` });

/** Learner at a desk: blinks, nods, types; laptop glows; tea steams; plant sways. */
function Learner() {
  return (
    <svg viewBox="0 0 400 380" className="size-full overflow-visible" role="img" aria-label="A learner working on a live cloud lab">
      <defs>
        <radialGradient id="hp-halo" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="rgb(var(--glow))" stopOpacity="0.28" />
          <stop offset="100%" stopColor="rgb(var(--glow))" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hp-hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--brand)" }} />
          <stop offset="100%" style={{ stopColor: "var(--brand-2)" }} />
        </linearGradient>
        <linearGradient id="hp-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e2a6b" />
          <stop offset="100%" stopColor="#1b1846" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="185" fill="url(#hp-halo)" />

      {/* plant */}
      <g transform="translate(36 228)">
        <g className="hp-anim" style={{ ...a("hp-sway", "5s"), transformOrigin: "50% 100%" }}>
          <path d="M30 70 C10 50 6 22 18 4 C26 26 30 44 30 70Z" fill="#14b8a6" />
          <path d="M32 70 C40 40 56 22 70 18 C64 40 52 58 32 70Z" fill="#0d9488" />
          <path d="M30 72 C24 50 30 30 44 12 C46 36 40 56 30 72Z" fill="#2dd4bf" />
        </g>
        <path d="M12 70 H52 L46 106 H18 Z" style={{ fill: "var(--surface-2)", stroke: "var(--line)" }} strokeWidth="2" />
      </g>

      {/* chair */}
      <rect x="118" y="178" width="164" height="190" rx="44" style={{ fill: "var(--surface-2)", stroke: "var(--line)" }} strokeWidth="2" />

      {/* body */}
      <g className="hp-anim" style={{ ...a("hp-breathe", "4s"), transformOrigin: "50% 100%" }}>
        <path d="M104 380 C104 292 138 250 200 250 C262 250 296 292 296 380 Z" fill="url(#hp-hoodie)" />
        <path d="M168 252 C176 276 224 276 232 252" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
        <path d="M188 268 v26 M212 268 v26" stroke="rgba(255,255,255,.7)" strokeWidth="3" strokeLinecap="round" />
        <rect x="188" y="214" width="24" height="42" rx="11" fill="#d49b74" />
      </g>

      {/* head */}
      <g className="hp-anim" style={{ ...a("hp-nod", "6s"), transformOrigin: "50% 95%" }}>
        <circle cx="200" cy="158" r="52" fill={HAIR.learner} />
        <circle cx="200" cy="98" r="22" fill={HAIR.learner} />
        <circle cx="157" cy="172" r="9" fill={SKIN.learner} />
        <circle cx="243" cy="172" r="9" fill={SKIN.learner} />
        <circle cx="157" cy="184" r="3.5" style={{ fill: "var(--accent-2)" }} />
        <circle cx="243" cy="184" r="3.5" style={{ fill: "var(--accent-2)" }} />
        <ellipse cx="200" cy="170" rx="42" ry="48" fill={SKIN.learner} />
        <path d="M156 162 C156 122 188 110 206 118 C228 110 250 132 244 164 C232 142 210 136 194 142 C180 148 166 152 156 162 Z" fill={HAIR.learner} />
        <path d="M178 160 q7 -5 14 0 M208 160 q7 -5 14 0" stroke="#3b2418" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <g className="hp-anim" style={a("hp-blink", "4.5s")}>
          <ellipse cx="185" cy="173" rx="4" ry="5.5" fill="#2a1a14" />
          <ellipse cx="215" cy="173" rx="4" ry="5.5" fill="#2a1a14" />
          <circle cx="186.5" cy="171" r="1.4" fill="#fff" />
          <circle cx="216.5" cy="171" r="1.4" fill="#fff" />
        </g>
        <circle cx="174" cy="190" r="6.5" fill="#f472b6" opacity=".35" />
        <circle cx="226" cy="190" r="6.5" fill="#f472b6" opacity=".35" />
        <path d="M188 195 Q200 206 212 195" stroke="#7a3b2a" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* sleeves typing */}
      <g className="hp-anim" style={a("hp-type", "0.45s")}>
        <path d="M134 290 Q114 332 160 350" stroke="url(#hp-hoodie)" strokeWidth="30" fill="none" strokeLinecap="round" />
      </g>
      <g className="hp-anim" style={a("hp-type", "0.45s", "-0.22s")}>
        <path d="M266 290 Q286 332 240 350" stroke="url(#hp-hoodie)" strokeWidth="30" fill="none" strokeLinecap="round" />
      </g>

      {/* desk + laptop */}
      <rect x="0" y="340" width="400" height="40" rx="10" style={{ fill: "var(--surface)", stroke: "var(--line)" }} strokeWidth="2" />
      <rect x="128" y="252" width="144" height="94" rx="12" fill="url(#hp-lid)" />
      <g opacity=".35"><circle cx="200" cy="299" r="15" style={{ fill: "var(--accent-2)", ...a("hp-glow", "2.6s") }} /></g>
      <circle cx="200" cy="299" r="7" fill="#fff" opacity=".9" />
      <rect x="112" y="340" width="176" height="9" rx="4.5" fill="#2e2a6b" />

      {/* tea */}
      <g transform="translate(318 292)">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${10 + i * 9} 2 q-5 -8 0 -16 q5 -8 0 -16`} stroke="var(--muted)" strokeWidth="2.5" fill="none" strokeLinecap="round" className="hp-anim" style={{ animation: `hp-steam 2.4s ease-out infinite ${i * 0.7}s`, opacity: 0 }} />
        ))}
        <rect x="0" y="8" width="38" height="40" rx="8" style={{ fill: "var(--accent)" }} />
        <path d="M38 16 h6 a9 9 0 0 1 0 18 h-6" fill="none" style={{ stroke: "var(--accent)" }} strokeWidth="5" />
      </g>
    </svg>
  );
}

/** Mentor on a video call, waving. */
function Mentor() {
  return (
    <svg viewBox="0 0 120 96" className="size-full" aria-hidden>
      <rect width="120" height="96" rx="12" fill="url(#hp-call)" />
      <defs>
        <linearGradient id="hp-call" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ccfbf1" />
          <stop offset="100%" stopColor="#e0e7ff" />
        </linearGradient>
      </defs>
      <path d="M22 96 C22 70 40 62 60 62 C80 62 98 70 98 96 Z" fill="#0d9488" />
      <path d="M52 62 L60 74 L68 62" fill="#fff" />
      {/* waving arm */}
      <g className="hp-anim" style={{ ...a("hp-wave", "2.8s"), transformOrigin: "10% 95%" }}>
        <path d="M92 78 Q104 62 100 44" stroke="#0d9488" strokeWidth="11" fill="none" strokeLinecap="round" />
        <circle cx="100" cy="40" r="7.5" fill={SKIN.mentor} />
      </g>
      <rect x="54" y="48" width="12" height="16" rx="5" fill="#b07552" />
      <circle cx="60" cy="36" r="18" fill={SKIN.mentor} />
      <path d="M42 34 C42 18 52 14 62 15 C74 15 80 24 78 34 C72 26 62 24 54 26 C48 28 44 30 42 34 Z" fill={HAIR.mentor} />
      <path d="M44 40 C46 56 74 56 76 40 C72 48 66 50 60 50 C54 50 48 48 44 40 Z" fill={HAIR.mentor} />
      <g className="hp-anim" style={a("hp-blink", "5s", "-1s")}>
        <circle cx="53" cy="36" r="2" fill="#1f130c" />
        <circle cx="67" cy="36" r="2" fill="#1f130c" />
      </g>
      <rect x="47" y="31" width="11" height="9" rx="3" fill="none" stroke="#1f130c" strokeWidth="1.5" />
      <rect x="62" y="31" width="11" height="9" rx="3" fill="none" stroke="#1f130c" strokeWidth="1.5" />
      <path d="M58 35 h4" stroke="#1f130c" strokeWidth="1.5" />
      <path d="M55 45 Q60 49 65 45" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Graduate tossing a cap, with confetti. */
function Graduate() {
  const confetti = ["#4f46e5", "#14b8a6", "#f472b6", "#f59e0b", "#7c3aed", "#06b6d4"];
  return (
    <svg viewBox="0 0 120 120" className="size-full overflow-visible" aria-hidden>
      {confetti.map((c, i) => (
        <rect key={i} x={14 + i * 17} y={4} width="5" height="8" rx="1.5" fill={c} className="hp-anim" style={{ animation: `hp-confetti ${2.6 + (i % 3) * 0.5}s linear infinite ${i * 0.45}s`, opacity: 0 }} />
      ))}
      <path d="M24 120 C24 88 42 78 60 78 C78 78 96 88 96 120 Z" fill="#1e1b4b" />
      <path d="M50 78 L60 96 L70 78" style={{ fill: "var(--accent-2)" }} />
      {/* raised arm */}
      <path d="M88 92 Q104 74 98 54" stroke="#1e1b4b" strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="98" cy="50" r="7" fill={SKIN.grad} />
      <rect x="54" y="62" width="12" height="18" rx="5" fill="#734628" />
      <circle cx="60" cy="50" r="19" fill={SKIN.grad} />
      <path d="M41 48 C41 32 52 28 60 28 C70 28 80 34 79 48 C74 40 66 38 60 38 C52 38 46 42 41 48 Z" fill={HAIR.grad} />
      <path d="M53 49 q3 -3 6 0 M61 49 q3 -3 6 0" stroke="#1f130c" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M52 57 Q60 65 68 57 Z" fill="#fff" stroke="#5a2e1a" strokeWidth="1.5" strokeLinejoin="round" />
      {/* cap */}
      <g className="hp-anim" style={a("hp-toss", "3.6s")}>
        <path d="M60 14 L86 24 L60 34 L34 24 Z" fill="#111827" />
        <rect x="47" y="27" width="26" height="8" rx="2" fill="#111827" />
        <path d="M84 25 v12" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="84" cy="38" r="2.5" fill="#f59e0b" />
      </g>
    </svg>
  );
}

const lab = [
  { t: "$ terraform apply -auto-approve", c: "text-slate-200" },
  { t: "✓ 12 resources created", c: "text-teal-300" },
  { t: "$ kubectl get pods", c: "text-slate-200" },
  { t: "✓ web-7f9c   Running   2/2", c: "text-teal-300" },
  { t: "$ git push origin main", c: "text-slate-200" },
  { t: "✓ Lab 4 passed · +50 XP", c: "text-indigo-300" },
];

/** Live lab terminal that keeps typing. */
function LabTerminal() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= lab.length + 2 ? 1 : v + 1)), 1100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#0e0c26]/95 shadow-2xl shadow-indigo-900/30 sm:w-64">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-rose-400" />
        <span className="size-2 rounded-full bg-amber-300" />
        <span className="size-2 rounded-full bg-teal-400" />
        <span className="ml-2 text-[10px] font-medium text-slate-400">live-lab · cloud</span>
      </div>
      <div className="h-[7.5rem] space-y-1 px-3 py-2.5 font-mono text-[10.5px] leading-snug sm:text-[11px]">
        {lab.slice(0, Math.min(n, lab.length)).map((l, i) => (
          <motion.div key={`${l.t}-${i}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={`truncate ${l.c}`}>
            {l.t}
          </motion.div>
        ))}
        <span className="inline-block h-3 w-1.5 bg-teal-300 align-middle" style={{ animation: "hp-caret 1s steps(1) infinite" }} />
      </div>
    </div>
  );
}

const chats = ["Nice! Your pods are healthy 🚀", "Next: add autoscaling 📈", "Great work, Priya! 👏"];

function MentorCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % chats.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="glass w-44 rounded-2xl p-2.5 shadow-xl sm:w-52">
      <div className="mb-2 flex items-center justify-between text-[10px] font-semibold">
        <span className="flex items-center gap-1 text-muted"><Video className="size-3.5 text-accent" /> Mentor session</span>
        <span className="flex items-center gap-1 text-rose-500"><span className="size-1.5 animate-pulse rounded-full bg-rose-500" /> LIVE</span>
      </div>
      <div className="aspect-[5/4] overflow-hidden rounded-xl">
        <Mentor />
      </div>
      <div className="relative mt-2 h-9">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="absolute inset-0 rounded-xl rounded-tl-sm bg-brand-gradient px-2.5 py-1.5 text-[11px] font-semibold leading-tight text-white">
            {chats[i]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function GraduateCard() {
  return (
    <div className="glass flex w-48 items-center gap-2.5 rounded-2xl p-2.5 shadow-xl sm:w-56">
      <div className="size-16 shrink-0 rounded-xl bg-gradient-to-br from-teal-100 to-indigo-100 p-1 dark:from-teal-500/20 dark:to-indigo-500/20 sm:size-[4.5rem]">
        <Graduate />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1 text-[11px] font-semibold text-accent"><BadgeCheck className="size-3.5" /> Placed!</div>
        <div className="text-sm font-bold leading-tight">Rahul got placed</div>
        <div className="text-[11px] leading-tight text-muted">Cloud Engineer 🎉</div>
      </div>
    </div>
  );
}

/** Moves a layer up to `k` px with the pointer (closer layers move more). */
function useParallax(mx: MotionValue<number>, my: MotionValue<number>, k: number) {
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [-k, k]), { stiffness: 90, damping: 16 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [-k, k]), { stiffness: 90, damping: 16 });
  return { x, y };
}

/** The hero scene: learner in the middle, mentor, live lab and a placed graduate around her. Tilts with the mouse. */
export function HeroPeople() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 110, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 110, damping: 18 });
  const p1 = useParallax(mx, my, 10);
  const p2 = useParallax(mx, my, 18);
  const p3 = useParallax(mx, my, 14);
  const p4 = useParallax(mx, my, 16);
  const p5 = useParallax(mx, my, 12);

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
        {/* soft stage */}
        <div aria-hidden className="absolute inset-[10%] rounded-full bg-gradient-to-br from-brand/20 via-brand-2/10 to-accent/20 blur-2xl" />
        <div aria-hidden className="absolute inset-x-[14%] bottom-[4%] top-[30%] rounded-full bg-gradient-to-t from-accent/15 to-transparent blur-xl" />

        {/* learner */}
        <motion.div style={p1} className="absolute inset-x-[6%] bottom-[2%] top-[30%] sm:inset-x-[2%] sm:bottom-[3%] sm:top-[16%]">
          <Learner />
        </motion.div>

        {/* mentor (top-left) */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="absolute left-0 top-0">
          <motion.div style={p2}>
            <div className="origin-top-left scale-[0.78] sm:scale-100"><div className="animate-float"><MentorCard /></div></div>
          </motion.div>
        </motion.div>

        {/* live lab (top-right) */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.7 }} className="absolute right-0 top-[6%]">
          <motion.div style={p3}>
            <div className="origin-top-right scale-[0.78] sm:scale-100"><div className="animate-float [animation-delay:-2s]"><LabTerminal /></div></div>
          </motion.div>
        </motion.div>

        {/* placed graduate (bottom-right) */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }} className="absolute -right-2 bottom-0 hidden sm:block">
          <motion.div style={p4}>
            <div className="animate-float [animation-delay:-4s]"><GraduateCard /></div>
          </motion.div>
        </motion.div>

        {/* MoUs (bottom-left) */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.7 }} className="absolute -left-2 bottom-[2%]">
          <motion.div style={p5}>
            <div className="glass animate-float rounded-2xl px-3.5 py-2.5 shadow-xl [animation-delay:-1s]">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted"><CheckCircle2 className="size-3.5 text-accent" /> Academic MoUs</div>
              <div className="font-display text-xl font-extrabold sm:text-2xl"><Counter value="50+" className="text-gradient" /></div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
