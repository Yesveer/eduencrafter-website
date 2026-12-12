"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { categories, courses, type Category } from "@/data/courses";

type Tab = "All" | Category;

/**
 * Courses mega menu: categories on the left, the hovered category's courses on the right,
 * and a "Show All Courses" button. Everything is generated from src/data/courses.ts.
 */
export function CoursesMegaMenu() {
  const [tab, setTab] = useState<Tab>("All");
  const tabs: { k: Tab; count: number }[] = [
    { k: "All", count: courses.length },
    ...categories.map((c) => ({ k: c as Tab, count: courses.filter((x) => x.category === c).length })).filter((t) => t.count > 0),
  ];
  const list = tab === "All" ? courses : courses.filter((c) => c.category === tab);
  const allHref = tab === "All" ? "/courses#all-programs" : `/courses?category=${encodeURIComponent(tab)}#all-programs`;

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-24px_rgba(2,8,23,0.4)] md:grid-cols-[260px_1fr]">
      {/* categories */}
      <ul className="border-b border-line bg-surface-2/40 py-2 md:border-b-0 md:border-r">
        {tabs.map((t) => {
          const on = t.k === tab;
          return (
            <li key={t.k}>
              <button
                type="button"
                onMouseEnter={() => setTab(t.k)}
                onFocus={() => setTab(t.k)}
                onClick={() => setTab(t.k)}
                className={`relative flex w-full items-center justify-between gap-3 px-5 py-3 text-left text-[15px] transition-colors ${on ? "bg-brand/8 font-semibold text-brand" : "text-fg hover:bg-surface-2"}`}
              >
                {on && <motion.span layoutId="mega-tab" className="absolute inset-y-0 left-0 w-1 rounded-r-full bg-brand" />}
                <span>{t.k === "All" ? "All Courses" : t.k}</span>
                <span className="flex items-center gap-2">
                  <span className={`rounded-full px-2 text-[11px] font-semibold ${on ? "bg-brand/15 text-brand" : "bg-surface-2 text-muted"}`}>{t.count}</span>
                  <ChevronRight className={`size-4 ${on ? "text-brand" : "text-muted"}`} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* courses */}
      <div className="flex min-h-[300px] flex-col p-5">
        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.16 }}
            className="grid content-start gap-x-6 gap-y-1 sm:grid-cols-2 xl:grid-cols-3"
          >
            {list.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2">
                  <span className="block text-[15px] leading-snug text-fg group-hover:text-brand">
                    {c.code && <span className="font-semibold">{c.code}: </span>}
                    {c.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {c.weeks} weeks · {c.category}
                    {c.level ? ` · ${c.level}` : ""}
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
        <div className="mt-auto flex justify-center pt-5">
          <Link href={allHref} className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5">
            {tab === "All" ? "Show All Courses" : `Show All ${tab} Courses`}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
