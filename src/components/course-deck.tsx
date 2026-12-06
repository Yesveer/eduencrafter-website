"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { courses, inr } from "@/data/courses";
import { CourseArt } from "./course-card";

/** Fanned deck of course covers that cycles automatically; click any card to bring it to the front. */
export function CourseDeck() {
  const list = courses.filter((c) => c.fee);
  const [top, setTop] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setTop((v) => (v + 1) % list.length), 2600);
    return () => clearInterval(t);
  }, [hover, list.length]);

  return (
    <div className="relative mx-auto h-[380px] w-full max-w-md sm:h-[420px]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div aria-hidden className="absolute inset-10 -z-10 animate-pulse rounded-full bg-brand/20 blur-3xl" />
      {list.map((c, k) => {
        const off = (k - top + list.length) % list.length;
        const visible = off < 4;
        return (
          <motion.div
            key={c.slug}
            className="absolute inset-x-6 top-6 cursor-pointer"
            onClick={() => setTop(k)}
            animate={{
              rotate: visible ? [-2, 6, 12, 18][off] : 22,
              x: visible ? off * 26 : 110,
              y: visible ? off * 14 : 60,
              scale: visible ? 1 - off * 0.05 : 0.8,
              opacity: visible ? 1 - off * 0.15 : 0,
              zIndex: 10 - off,
            }}
            transition={{ type: "spring", stiffness: 170, damping: 20 }}
            style={{ transformOrigin: "bottom left" }}
          >
            <div className="group overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
              <CourseArt course={c} />
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="truncate font-display font-bold">{c.title}</div>
                  <div className="text-xs text-muted">{c.weeks} weeks · {c.level}</div>
                </div>
                {off === 0 ? (
                  <Link href={`/courses/${c.slug}`} className="shrink-0 rounded-full bg-accent-gradient px-3 py-1.5 text-xs font-bold text-white">{c.fee ? inr(c.fee) : "View"}</Link>
                ) : (
                  <span className="shrink-0 text-xs font-bold text-accent">{c.fee ? inr(c.fee) : ""}</span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5">
        {list.map((c, k) => (
          <button key={c.slug} onClick={() => setTop(k)} aria-label={`Show ${c.title}`} className={`h-1.5 rounded-full transition-all ${k === top ? "w-6 bg-accent" : "w-1.5 bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
