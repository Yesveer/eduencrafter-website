"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Initials } from "./ui";

export type Testimonial = { quote: string; name: string; role: string; org: string };

const DURATION = 6000;

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [i, items.length]);

  const t = items[i];
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <div className="relative mx-auto mt-14 max-w-4xl">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-7 sm:p-12">
        <Quote aria-hidden className="absolute right-5 top-5 size-14 text-brand/15 sm:size-20" />
        <div aria-hidden className="absolute -bottom-20 -left-20 size-60 animate-blob rounded-full bg-brand/10 blur-3xl" />
        <div className="relative min-h-[260px] sm:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -40, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="pr-10 font-display text-lg font-medium leading-relaxed sm:pr-20 sm:text-2xl">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <Initials name={t.name} className="size-14" />
                <div>
                  <div className="font-display font-bold">{t.name}</div>
                  <div className="text-sm text-muted">
                    {t.role}, {t.org}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex flex-1 gap-2">
          {items.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Show testimonial ${k + 1}`}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line"
            >
              {k === i && (
                <motion.span
                  key={i}
                  className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: DURATION / 1000, ease: "linear" }}
                />
              )}
              {k < i && <span className="absolute inset-0 rounded-full bg-brand/40" />}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-brand/40 hover:text-brand">
            <ChevronLeft className="size-5" />
          </button>
          <button onClick={() => go(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-brand/40 hover:text-brand">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
