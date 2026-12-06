"use client";

import { motion } from "framer-motion";

export const radarAxes = ["Cloud", "DevOps", "AI / ML", "Security", "Data", "Full Stack"];

const pt = (i: number, v: number, n: number, r = 40) => {
  const a = (Math.PI * 2 * i) / n - Math.PI / 2;
  return `${(50 + Math.cos(a) * r * v).toFixed(2)},${(50 + Math.sin(a) * r * v).toFixed(2)}`;
};

const poly = (values: number[]) => values.map((v, i) => pt(i, v, values.length)).join(" ");

/** Animated skill radar. `values` are 0..1 per axis; the shape morphs when values change. */
export function Radar({ values, ghost, labels = radarAxes, accent = false }: { values: number[]; ghost?: number[]; labels?: string[]; accent?: boolean }) {
  const n = labels.length;
  return (
    <svg viewBox="-12 -6 124 112" className="size-full overflow-visible">
      {[0.25, 0.5, 0.75, 1].map((s) => (
        <polygon key={s} points={poly(Array(n).fill(s))} fill="none" stroke="var(--line)" strokeWidth="0.5" />
      ))}
      {labels.map((_, i) => (
        <line key={i} x1="50" y1="50" x2={pt(i, 1, n).split(",")[0]} y2={pt(i, 1, n).split(",")[1]} stroke="var(--line)" strokeWidth="0.5" />
      ))}
      {ghost && <polygon points={poly(ghost)} fill="none" stroke="var(--muted)" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.6" />}
      <motion.polygon
        initial={false}
        animate={{ points: poly(values) }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        fill={accent ? "rgb(var(--glow-accent) / 0.22)" : "rgb(var(--glow) / 0.22)"}
        stroke={accent ? "var(--accent)" : "var(--brand)"}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {values.map((v, i) => {
        const [x, y] = pt(i, v, n).split(",");
        return (
          <motion.circle
            key={i}
            initial={false}
            animate={{ cx: +x, cy: +y }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            r="1.6"
            fill={accent ? "var(--accent)" : "var(--brand)"}
          />
        );
      })}
      {labels.map((l, i) => {
        const [x, y] = pt(i, 1.22, n).split(",");
        return (
          <text key={l} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="5" fontWeight="600" fill="var(--muted)">
            {l}
          </text>
        );
      })}
    </svg>
  );
}
