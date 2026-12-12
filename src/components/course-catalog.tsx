"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, Check, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, courses, inr, type Course } from "@/data/courses";
import { CourseCard } from "./course-card";
import { Tilt } from "./interactive";

/* ---------------- facets ---------------- */

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
type Level = (typeof LEVELS)[number];

/** "Intermediate to Advanced" covers Intermediate and Advanced; "Beginner to Advanced" covers all three. */
function levelsOf(c: Course): Level[] {
  const l = c.level ?? "";
  const found = LEVELS.filter((x) => l.includes(x));
  if (found.length === 2 && l.includes(" to ")) {
    const [a, b] = [LEVELS.indexOf(found[0]), LEVELS.indexOf(found[1])];
    return LEVELS.slice(Math.min(a, b), Math.max(a, b) + 1);
  }
  return found;
}

const DURATIONS = [
  { k: "short", l: "Up to 12 weeks", test: (w: number) => w <= 12 },
  { k: "mid", l: "13 – 16 weeks", test: (w: number) => w > 12 && w <= 16 },
  { k: "long", l: "17+ weeks", test: (w: number) => w > 16 },
] as const;

const FEES = [
  { k: "lt40", l: "Under ₹40,000", test: (f?: number) => f !== undefined && f < 40000 },
  { k: "40-45", l: "₹40,000 – ₹45,000", test: (f?: number) => f !== undefined && f >= 40000 && f <= 45000 },
  { k: "gt45", l: "Above ₹45,000", test: (f?: number) => f !== undefined && f > 45000 },
  { k: "na", l: "Fee on request", test: (f?: number) => f === undefined },
] as const;

type Sort = "recommended" | "fee-asc" | "fee-desc" | "weeks-asc" | "weeks-desc" | "title";
const SORTS: { k: Sort; l: string }[] = [
  { k: "recommended", l: "Recommended" },
  { k: "fee-asc", l: "Fee: low to high" },
  { k: "fee-desc", l: "Fee: high to low" },
  { k: "weeks-asc", l: "Duration: shortest first" },
  { k: "weeks-desc", l: "Duration: longest first" },
  { k: "title", l: "Name: A to Z" },
];

type Filters = { q: string; cats: string[]; levels: string[]; durations: string[]; fees: string[]; popular: boolean };
const EMPTY: Filters = { q: "", cats: [], levels: [], durations: [], fees: [], popular: false };

/** Does a course pass the filters? `skip` ignores one facet, so that facet's counts reflect the other filters. */
function matches(c: Course, f: Filters, skip?: keyof Filters) {
  const needle = f.q.trim().toLowerCase();
  if (skip !== "q" && needle && !`${c.title} ${c.category} ${c.intro} ${c.code ?? ""} ${c.modules?.map((m) => m.title).join(" ") ?? ""}`.toLowerCase().includes(needle)) return false;
  if (skip !== "cats" && f.cats.length && !f.cats.includes(c.category)) return false;
  if (skip !== "levels" && f.levels.length && !levelsOf(c).some((l) => f.levels.includes(l))) return false;
  if (skip !== "durations" && f.durations.length && !DURATIONS.some((d) => f.durations.includes(d.k) && d.test(c.weeks))) return false;
  if (skip !== "fees" && f.fees.length && !FEES.some((x) => f.fees.includes(x.k) && x.test(c.fee))) return false;
  if (skip !== "popular" && f.popular && !c.featured) return false;
  return true;
}

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/* ---------------- sidebar pieces ---------------- */

function Group({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line py-4 last:border-0">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between text-left">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-fg">{title}</span>
        <ChevronDown className={`size-4 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
            <div className="space-y-1 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckRow({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
  const disabled = count === 0 && !checked;
  return (
    <label className={`group flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-sm transition-colors hover:bg-surface-2 ${disabled ? "cursor-not-allowed opacity-45" : ""}`}>
      <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={onChange} />
      <span className={`grid size-[18px] shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 ${checked ? "border-transparent bg-brand text-white" : "border-line bg-surface group-hover:border-brand/50"}`}>
        {checked && <Check className="size-3" strokeWidth={3.5} />}
      </span>
      <span className={`flex-1 ${checked ? "font-semibold text-fg" : "text-muted"}`}>{label}</span>
      <span className={`min-w-6 rounded-full px-1.5 text-center text-[11px] font-semibold ${checked ? "bg-brand/12 text-brand" : "bg-surface-2 text-muted"}`}>{count}</span>
    </label>
  );
}

function FilterPanel({ f, set, reset, active }: { f: Filters; set: (p: Partial<Filters>) => void; reset: () => void; active: number }) {
  const count = (skip: keyof Filters, test: (c: Course) => boolean) => courses.filter((c) => matches(c, f, skip) && test(c)).length;
  return (
    <div>
      <div className="flex items-center justify-between pb-3">
        <span className="flex items-center gap-2 font-display text-base font-bold">
          <SlidersHorizontal className="size-4 text-brand" /> Filters
        </span>
        <button type="button" onClick={reset} disabled={!active} className="inline-flex items-center gap-1 text-xs font-semibold text-brand disabled:text-muted disabled:opacity-60">
          <RotateCcw className="size-3.5" /> Clear all
        </button>
      </div>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          value={f.q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Search programs, skills, tools…"
          aria-label="Search programs"
          className="w-full rounded-xl border border-line bg-bg/60 py-2.5 pl-10 pr-9 text-sm outline-none transition focus:border-brand/50 focus:ring-4 focus:ring-brand/10"
        />
        {f.q && (
          <button type="button" onClick={() => set({ q: "" })} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg">
            <X className="size-4" />
          </button>
        )}
      </label>

      <div className="mt-2">
        <Group title="Category">
          {categories.map((c) => (
            <CheckRow key={c} label={c} count={count("cats", (x) => x.category === c)} checked={f.cats.includes(c)} onChange={() => set({ cats: toggle(f.cats, c) })} />
          ))}
        </Group>
        <Group title="Level">
          {LEVELS.map((l) => (
            <CheckRow key={l} label={l} count={count("levels", (x) => levelsOf(x).includes(l))} checked={f.levels.includes(l)} onChange={() => set({ levels: toggle(f.levels, l) })} />
          ))}
        </Group>
        <Group title="Duration">
          {DURATIONS.map((d) => (
            <CheckRow key={d.k} label={d.l} count={count("durations", (x) => d.test(x.weeks))} checked={f.durations.includes(d.k)} onChange={() => set({ durations: toggle(f.durations, d.k) })} />
          ))}
        </Group>
        <Group title="Program Fee">
          {FEES.map((x) => (
            <CheckRow key={x.k} label={x.l} count={count("fees", (c) => x.test(c.fee))} checked={f.fees.includes(x.k)} onChange={() => set({ fees: toggle(f.fees, x.k) })} />
          ))}
        </Group>
        <Group title="Highlights">
          <CheckRow label="Popular programs" count={count("popular", (x) => !!x.featured)} checked={f.popular} onChange={() => set({ popular: !f.popular })} />
        </Group>
      </div>
    </div>
  );
}

/* ---------------- catalog ---------------- */

/** Full course directory: filter sidebar on the left (a drawer on mobile), results on the right. */
export function CourseCatalog() {
  const [f, setF] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<Sort>("recommended");
  const [drawer, setDrawer] = useState(false);
  const set = (p: Partial<Filters>) => setF((x) => ({ ...x, ...p }));
  const reset = () => setF(EMPTY);

  // deep link from the Courses menu: /courses?category=Cloud
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL once on mount
    if (c && (categories as string[]).includes(c)) setF({ ...EMPTY, cats: [c] });
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [drawer]);

  const list = useMemo(() => {
    const out = courses.filter((c) => matches(c, f));
    return [...out].sort((a, b) => {
      switch (sort) {
        case "fee-asc":
          return (a.fee ?? Infinity) - (b.fee ?? Infinity);
        case "fee-desc":
          return (b.fee ?? -1) - (a.fee ?? -1);
        case "weeks-asc":
          return a.weeks - b.weeks;
        case "weeks-desc":
          return b.weeks - a.weeks;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return Number(!!b.featured) - Number(!!a.featured);
      }
    });
  }, [f, sort]);

  // removable chips for everything currently applied
  const chips: { label: string; remove: () => void }[] = [
    ...(f.q.trim() ? [{ label: `“${f.q.trim()}”`, remove: () => set({ q: "" }) }] : []),
    ...f.cats.map((c) => ({ label: c, remove: () => set({ cats: f.cats.filter((x) => x !== c) }) })),
    ...f.levels.map((l) => ({ label: l, remove: () => set({ levels: f.levels.filter((x) => x !== l) }) })),
    ...f.durations.map((d) => ({ label: DURATIONS.find((x) => x.k === d)!.l, remove: () => set({ durations: f.durations.filter((x) => x !== d) }) })),
    ...f.fees.map((d) => ({ label: FEES.find((x) => x.k === d)!.l, remove: () => set({ fees: f.fees.filter((x) => x !== d) }) })),
    ...(f.popular ? [{ label: "Popular", remove: () => set({ popular: false }) }] : []),
  ];

  const fees = courses.map((c) => c.fee).filter((x): x is number => x !== undefined);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr] xl:gap-10">
      {/* desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-[0_24px_60px_-40px_rgb(var(--glow)/0.5)] [scrollbar-width:thin]">
          <FilterPanel f={f} set={set} reset={reset} active={chips.length} />
        </div>
      </aside>

      <div className="min-w-0">
        {/* toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between sm:pl-5">
          <p className="text-sm text-muted">
            Showing{" "}
            <motion.span key={list.length} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block font-bold text-fg">
              {list.length}
            </motion.span>{" "}
            of {courses.length} programs
            {fees.length > 0 && <span className="hidden xl:inline"> · fees from {inr(Math.min(...fees))}</span>}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand/40 lg:hidden"
            >
              <SlidersHorizontal className="size-4 text-brand" /> Filters
              {chips.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-brand text-[11px] font-bold text-white">{chips.length}</span>}
            </button>
            <label className="relative flex flex-1 items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm font-semibold sm:flex-none">
              <ArrowDownUp className="size-4 shrink-0 text-brand" />
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort programs" className="w-full cursor-pointer bg-transparent pr-1 outline-none">
                {SORTS.map((s) => (
                  <option key={s.k} value={s.k}>{s.l}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* active filters */}
        <AnimatePresence>
          {chips.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="flex flex-wrap items-center gap-2 pt-4">
                {chips.map((c) => (
                  <motion.button
                    key={c.label}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    type="button"
                    onClick={c.remove}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/8 py-1 pl-3 pr-2 text-xs font-semibold text-brand transition-colors hover:bg-brand/15"
                  >
                    {c.label}
                    <X className="size-3.5" />
                  </motion.button>
                ))}
                <button type="button" onClick={reset} className="text-xs font-semibold text-muted underline-offset-2 hover:text-fg hover:underline">
                  Clear all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* results */}
        <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 2xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 280, damping: 26, delay: Math.min(i * 0.04, 0.3) }}
              >
                <Tilt className="h-full">
                  <CourseCard course={c} />
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-3xl border border-dashed border-line p-12 text-center">
            <p className="font-display text-lg font-bold">No programs match these filters</p>
            <p className="mt-1 text-sm text-muted">Try removing a filter or searching for a different skill.</p>
            <button type="button" onClick={reset} className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white">
              <RotateCcw className="size-4" /> Clear all filters
            </button>
          </motion.div>
        )}
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-[61] flex w-[320px] max-w-[88vw] flex-col bg-surface shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-end border-b border-line px-4 py-3">
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg">
                  <X className="size-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-3">
                <FilterPanel f={f} set={set} reset={reset} active={chips.length} />
              </div>
              <div className="border-t border-line p-4">
                <button type="button" onClick={() => setDrawer(false)} className="w-full rounded-xl bg-brand-gradient py-3 text-sm font-bold text-white">
                  Show {list.length} program{list.length === 1 ? "" : "s"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
