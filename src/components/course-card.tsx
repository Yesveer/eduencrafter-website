import Image from "next/image";
import Link from "next/link";
import { CourseScene } from "./course-scene";
import { ArrowUpRight, Brain, Clock, Cloud, Code2, Database, Monitor, Server, ShieldCheck, Signal } from "lucide-react";
import type { Category, Course } from "@/data/courses";
import { inr } from "@/data/courses";

export const categoryStyle: Record<Category, { icon: React.ElementType; from: string; to: string }> = {
  Cloud: { icon: Cloud, from: "#4f46e5", to: "#06b6d4" },
  "Full Stack": { icon: Code2, from: "#7c3aed", to: "#ec4899" },
  DevOps: { icon: Server, from: "#0ea5e9", to: "#10b981" },
  "AI & ML": { icon: Brain, from: "#8b5cf6", to: "#06b6d4" },
  Cybersecurity: { icon: ShieldCheck, from: "#1e3a8a", to: "#ef4444" },
  "Data Science": { icon: Database, from: "#f59e0b", to: "#ec4899" },
};

export function CourseArt({ course, large = false }: { course: Course; large?: boolean }) {
  const s = categoryStyle[course.category];
  return (
    <div
      className={`relative overflow-hidden ${large ? "h-full min-h-64 rounded-3xl" : "h-44"}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
    >
      <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:16px_16px] animate-grid" />
      <div aria-hidden className="absolute -right-10 -top-10 size-44 rounded-full border-[18px] border-white/15 animate-spin-slow" />
      <div aria-hidden className="absolute -bottom-16 -left-8 size-40 animate-blob rounded-full bg-white/20 blur-2xl" />
      {course.image ? (
        <>
          <Image src={course.image} alt="" fill sizes={large ? "(min-width:1024px) 40vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
        </>
      ) : (
        <CourseScene slug={course.slug} />
      )}
      <div className="absolute left-4 top-4 flex gap-2">
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{course.category}</span>
        {course.featured && (
          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#1b1f4b]">Featured</span>
        )}
      </div>
      {course.code && (
        <span className="absolute bottom-4 left-4 font-mono text-xs font-semibold tracking-wider text-white/80">{course.code}</span>
      )}
    </div>
  );
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="spin-border group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgb(var(--glow)/0.55)]"
    >
      <CourseArt course={course} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-brand">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{course.intro}</p>
        <div className="mb-6 mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted">
          <span className="flex items-center gap-1.5"><Clock className="size-3.5 text-brand" />{course.weeks} Weeks</span>
          <span className="flex items-center gap-1.5"><Monitor className="size-3.5 text-brand" />Online</span>
          {course.level && <span className="flex items-center gap-1.5"><Signal className="size-3.5 text-brand" />{course.level}</span>}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
          <span className="font-display font-bold">{course.fee ? inr(course.fee) : "Fee on request"}</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-brand">
            Explore program
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
