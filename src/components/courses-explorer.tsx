"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { categories, courses, type Category } from "@/data/courses";
import { CourseCard } from "./course-card";

export function CoursesExplorer({ limit, showSearch = false }: { limit?: number; showSearch?: boolean }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = courses.filter(
      (c) =>
        (cat === "All" || c.category === cat) &&
        (!needle || `${c.title} ${c.category} ${c.intro} ${c.modules?.map((m) => m.title).join(" ")}`.toLowerCase().includes(needle)),
    );
    return limit ? filtered.slice(0, limit) : filtered;
  }, [cat, q, limit]);

  const chips: (Category | "All")[] = ["All", ...categories];
  const count = (c: Category | "All") => (c === "All" ? courses.length : courses.filter((x) => x.category === c).length);

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <LayoutGroup id={showSearch ? "dir" : "home"}>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {chips.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "border-transparent text-white" : "border-line bg-surface text-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="chip"
                      className="absolute inset-0 rounded-full bg-brand-gradient"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {c === "All" ? "All Programs" : c}
                    <span className={`ml-1.5 text-xs ${active ? "text-white/80" : "text-muted"}`}>{count(c)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {showSearch && (
          <label className="relative block w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search programs, skills, tools…"
              aria-label="Search programs"
              className="w-full rounded-full border border-line bg-surface py-3 pl-11 pr-10 text-sm outline-none transition focus:border-brand/50 focus:ring-4 focus:ring-brand/10"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg">
                <X className="size-4" />
              </button>
            )}
          </label>
        )}
      </div>

      {showSearch && (
        <p className="mt-6 text-sm text-muted">
          Showing <span className="font-semibold text-fg">{list.length}</span> program{list.length === 1 ? "" : "s"}
        </p>
      )}

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <CourseCard course={c} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-10 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No programs match “{q}”. Try a different keyword.
        </div>
      )}
    </div>
  );
}
