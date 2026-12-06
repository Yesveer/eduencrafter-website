"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowDownUp, Search, Shuffle, X } from "lucide-react";
import { categories, courses, type Category } from "@/data/courses";
import { CourseCard } from "./course-card";
import { Tilt } from "./interactive";

type Sort = "recommended" | "fee-asc" | "fee-desc" | "weeks";
const sorts: { k: Sort; l: string }[] = [
  { k: "recommended", l: "Recommended" },
  { k: "fee-asc", l: "Fee: low to high" },
  { k: "fee-desc", l: "Fee: high to low" },
  { k: "weeks", l: "Duration: shortest" },
];
const levels = ["All levels", "Beginner", "Intermediate", "Advanced"];

// deterministic "random" tilt per card so server and client agree
const spin = (i: number) => ((i * 37) % 11) - 5;

export function CoursesExplorer({ limit, showSearch = false }: { limit?: number; showSearch?: boolean }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("recommended");
  const [level, setLevel] = useState(levels[0]);
  const [shuffle, setShuffle] = useState(0);

  const bump = () => setShuffle((v) => v + 1);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = courses.filter(
      (c) =>
        (cat === "All" || c.category === cat) &&
        (level === levels[0] || (c.level ?? "").includes(level)) &&
        (!needle || `${c.title} ${c.category} ${c.intro} ${c.modules?.map((m) => m.title).join(" ")}`.toLowerCase().includes(needle)),
    );
    out = [...out].sort((a, b) => {
      if (sort === "fee-asc") return (a.fee ?? Infinity) - (b.fee ?? Infinity);
      if (sort === "fee-desc") return (b.fee ?? -1) - (a.fee ?? -1);
      if (sort === "weeks") return a.weeks - b.weeks;
      return Number(!!b.featured) - Number(!!a.featured);
    });
    return limit ? out.slice(0, limit) : out;
  }, [cat, q, limit, sort, level]);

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
                <motion.button
                  key={c}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setCat(c);
                    bump();
                  }}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "border-transparent text-white" : "border-line bg-surface text-muted hover:border-brand/40 hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-brand-gradient shadow-lg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                  )}
                  <span className="relative">
                    {c === "All" ? "All Programs" : c}
                    <span className={`ml-1.5 text-xs ${active ? "text-white/80" : "text-muted"}`}>{count(c)}</span>
                  </span>
                </motion.button>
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
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <motion.span key={list.length} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block font-bold text-fg">
              {list.length}
            </motion.span>{" "}
            program{list.length === 1 ? "" : "s"}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-line bg-surface p-1 text-xs font-semibold">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setLevel(l);
                    bump();
                  }}
                  className={`relative rounded-full px-3 py-1.5 transition-colors ${level === l ? "text-white" : "text-muted hover:text-fg"}`}
                >
                  {level === l && <motion.span layoutId="lvl-pill" className="absolute inset-0 rounded-full bg-accent-gradient" />}
                  <span className="relative">{l}</span>
                </button>
              ))}
            </div>
            <label className="relative flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-3 pr-2 text-xs font-semibold">
              <ArrowDownUp className="size-3.5 text-brand" />
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as Sort);
                  bump();
                }}
                aria-label="Sort programs"
                className="cursor-pointer bg-transparent pr-1 outline-none"
              >
                {sorts.map((s) => (
                  <option key={s.k} value={s.k}>{s.l}</option>
                ))}
              </select>
            </label>
            <button onClick={bump} aria-label="Shuffle animation" title="Shuffle" className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-brand">
              <motion.span key={shuffle} initial={{ rotate: -180 }} animate={{ rotate: 0 }}><Shuffle className="size-3.5" /></motion.span>
            </button>
          </div>
        </div>
      )}

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.7, y: 60, rotate: spin(i) * 2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: spin(i) * 3, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: i * 0.05 }}
            >
              {/* a quick wobble on every filter/sort change makes the shuffle visible even for cards that stay */}
              <motion.div
                key={shuffle}
                className="h-full"
                initial={shuffle ? { rotate: spin(i), scale: 0.94 } : false}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: i * 0.04 }}
              >
                <Tilt className="h-full">
                  <CourseCard course={c} />
                </Tilt>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No programs match your filters. Try a different keyword or level.
        </motion.div>
      )}
    </div>
  );
}
