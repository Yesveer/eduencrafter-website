"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";

export type Step = { title: string; text?: string; tag?: string; when?: string };

const lineGradient = "linear-gradient(90deg, var(--brand), var(--brand-2) 55%, var(--accent))";
const lineGradientV = "linear-gradient(180deg, var(--brand), var(--brand-2) 55%, var(--accent))";

/**
 * Numbered process driven by scroll: the line fills as you scroll,
 * each step lights up when the line reaches it, and a comet keeps travelling along the track.
 */
export function Steps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const [active, setActive] = useState(-1);
  useMotionValueEvent(progress, "change", (v) => {
    // step i sits at i/(n-1) along the track
    const idx = Math.floor(v * (steps.length - 1) + 0.15);
    setActive(Math.min(steps.length - 1, idx));
  });

  const cols = steps.length === 5 ? "lg:grid-cols-5" : steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <div ref={ref} className="relative mt-16">
      {/* horizontal track (desktop) */}
      <div className="absolute left-7 right-7 top-7 hidden h-1 rounded-full bg-line lg:block">
        <motion.div style={{ scaleX: progress, backgroundImage: lineGradient }} className="h-full origin-left rounded-full shadow-[0_0_14px_rgb(var(--glow)/0.6)]" />
        {/* comet: glowing head with a fading tail */}
        <span className="absolute top-1/2 -translate-y-1/2 animate-travel">
          <span className="-ml-[6.4rem] flex items-center">
            <span className="h-1 w-24 rounded-full bg-gradient-to-r from-transparent to-accent" />
            <span className="-ml-1 size-3 rounded-full bg-accent shadow-[0_0_18px_6px_rgb(var(--glow-accent)/0.7)]" />
          </span>
        </span>
      </div>
      {/* vertical track (mobile) */}
      <div className="absolute bottom-7 left-[26px] top-7 w-1 rounded-full bg-line lg:hidden">
        <motion.div style={{ scaleY: progress, backgroundImage: lineGradientV }} className="h-full origin-top rounded-full" />
      </div>

      <div className={`grid gap-10 ${cols} lg:gap-6`}>
        {steps.map((s, i) => {
          const on = i <= active;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex gap-5 lg:block"
            >
              <motion.div
                animate={{ scale: on ? 1 : 0.92 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border font-display text-lg font-extrabold transition-colors duration-500 ${
                  on
                    ? "border-transparent bg-brand-gradient text-white shadow-[0_12px_30px_-8px_rgb(var(--glow)/0.7)]"
                    : "border-line bg-surface text-muted"
                }`}
              >
                {on && i < active ? <Check className="size-6" strokeWidth={3} /> : String(i + 1).padStart(2, "0")}
                {on && (
                  <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-2xl bg-brand/30" style={{ animationDelay: `${i * 0.5}s` }} />
                )}
              </motion.div>
              <div className={`transition-opacity duration-500 lg:mt-6 lg:pr-4 ${on ? "opacity-100" : "opacity-60"}`}>
                {(s.when || s.tag) && (
                  <div className={`text-xs font-semibold uppercase tracking-wider ${on ? "text-accent" : "text-brand"}`}>{s.when ?? s.tag}</div>
                )}
                <h3 className="mt-1 font-display text-lg font-bold leading-snug">{s.title}</h3>
                {s.text && <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
