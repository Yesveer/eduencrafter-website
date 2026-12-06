"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Calculator, Info, TrendingUp } from "lucide-react";

const fmtINR = (n: number) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
};

function Animated({ value, format }: { value: number; format: (n: number) => string }) {
  const mv = useMotionValue(value);
  const txt = useTransform(mv, format);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.8, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [value, mv]);
  return <motion.span>{txt}</motion.span>;
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  display,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (n: number) => void;
  display: string;
  hint?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold">{label}</span>
        <span className="font-display text-lg font-extrabold text-brand">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--accent)] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--accent)] [&::-webkit-slider-thumb]:shadow-[0_2px_10px_rgb(var(--glow-accent)/0.6)] [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-125"
        style={{ background: `linear-gradient(90deg, var(--brand) 0%, var(--brand-2) ${pct}%, var(--line) ${pct}%)` }}
      />
      {hint && <span className="mt-1.5 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

/** Interactive estimate of the salary cost recovered by shortening ramp-up time. */
export function RoiCalculator() {
  const [team, setTeam] = useState(50);
  const [ctc, setCtc] = useState(12); // ₹ lakh per year
  const [ramp, setRamp] = useState(12); // weeks
  const [gain, setGain] = useState(40); // % reduction

  const weeksSaved = (ramp * gain) / 100;
  const newRamp = ramp - weeksSaved;
  const weeklyCost = (ctc * 1e5) / 52;
  const value = team * weeksSaved * weeklyCost;
  const engWeeks = team * weeksSaved;

  return (
    <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-line bg-surface lg:grid-cols-2">
      <div className="space-y-7 p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white"><Calculator className="size-5" /></span>
          <div>
            <div className="font-display text-lg font-extrabold">Your team</div>
            <div className="text-xs text-muted">Move the sliders to match your organisation</div>
          </div>
        </div>
        <Slider label="Engineers to upskill" value={team} min={10} max={500} step={5} onChange={setTeam} display={`${team}`} />
        <Slider label="Average annual CTC" value={ctc} min={3} max={40} onChange={setCtc} display={`₹${ctc} L`} />
        <Slider label="Current ramp-up time" value={ramp} min={4} max={26} onChange={setRamp} display={`${ramp} weeks`} hint="Time a new or transitioning engineer takes to become productive today." />
        <Slider label="Assumed ramp-up reduction" value={gain} min={10} max={65} onChange={setGain} display={`${gain}%`} hint="A planning assumption. We validate it with your baseline assessment." />
      </div>

      <div className="relative overflow-hidden bg-[#071330] p-6 text-white sm:p-10">
        <div aria-hidden className="absolute inset-0 bg-brand-gradient opacity-90 animate-gradient" />
        <div aria-hidden className="absolute -right-16 -top-16 size-64 animate-blob rounded-full bg-accent/40 blur-3xl" />
        <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative">
          <div className="flex items-center gap-2 text-sm font-semibold text-white/80"><TrendingUp className="size-4" /> Estimated productivity value recovered</div>
          <div className="mt-2 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
            <Animated value={value} format={fmtINR} />
          </div>
          <div className="mt-1 text-sm text-white/80">per cohort</div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
              <div className="text-xs text-white/75">Weeks saved per engineer</div>
              <div className="mt-1 font-display text-2xl font-extrabold"><Animated value={weeksSaved} format={(n) => n.toFixed(1)} /></div>
            </div>
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
              <div className="text-xs text-white/75">Productive engineer-weeks gained</div>
              <div className="mt-1 font-display text-2xl font-extrabold"><Animated value={engWeeks} format={(n) => Math.round(n).toLocaleString("en-IN")} /></div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/75">Ramp-up time</div>
            {[
              { l: "Today", v: ramp, c: "bg-white/40" },
              { l: "With EduEncrafters", v: newRamp, c: "bg-accent-gradient" },
            ].map((b) => (
              <div key={b.l}>
                <div className="flex justify-between text-xs"><span>{b.l}</span><span className="font-bold">{b.v.toFixed(1)} weeks</span></div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div className={`h-full rounded-full ${b.c}`} animate={{ width: `${(b.v / 26) * 100}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 flex gap-2 text-xs leading-relaxed text-white/75">
            <Info className="mt-0.5 size-3.5 shrink-0" />
            Indicative estimate only: salary cost of the ramp-up weeks saved (CTC ÷ 52 × weeks saved × engineers). It excludes training fees and is not a guarantee of results.
          </p>
        </div>
      </div>
    </div>
  );
}
