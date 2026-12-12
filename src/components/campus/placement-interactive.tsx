"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  Handshake,
  Info,
  LineChart,
  MessagesSquare,
  Pause,
  Play,
  Presentation,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";

/*
 * Interactive pieces for /placement-industry-connect. All wording comes from the client's
 * "Placement & Industry Connect – Public Website Content" document. Nothing here shows how the
 * work is delivered: no process, tools, assessment design or dashboards.
 */

/* ---------------- shared: fill the enquiry form ---------------- */

function fillEnquiry(values: { message?: string; role?: string; interest?: string }) {
  const form = document.querySelector<HTMLFormElement>("#enquiry form");
  if (form) {
    const set = (name: string, v?: string) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
      if (el && v !== undefined) {
        el.value = v;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    };
    set("message", values.message);
    set("role", values.role);
    set("interest", values.interest);
  }
  (form ?? document.getElementById("enquiry"))?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------------- 1. priorities picker ---------------- */

const areas = [
  { key: "emp", icon: Sparkles, title: "Student Employability" },
  { key: "career", icon: MessagesSquare, title: "Career Preparation" },
  { key: "industry", icon: Users, title: "Industry Engagement" },
  { key: "placement", icon: Briefcase, title: "Placement Support" },
  { key: "insights", icon: LineChart, title: "Progress & Institutional Insights" },
] as const;
type AreaKey = (typeof areas)[number]["key"];

const priorities: { icon: React.ElementType; text: string; areas: AreaKey[] }[] = [
  { icon: Compass, text: "Improving student awareness of career and workplace expectations.", areas: ["career", "emp"] },
  { icon: Sparkles, text: "Strengthening professional, technical and job-readiness capabilities.", areas: ["emp"] },
  { icon: UserCheck, text: "Supporting students as they prepare to participate in recruitment processes.", areas: ["career", "placement"] },
  { icon: Handshake, text: "Creating opportunities for meaningful industry interaction.", areas: ["industry"] },
  { icon: Briefcase, text: "Supporting the college's placement team with agreed placement-related activities.", areas: ["placement"] },
  { icon: Eye, text: "Providing institutional visibility into programme participation and progress.", areas: ["insights"] },
];

export function PriorityPicker() {
  const [sel, setSel] = useState<number[]>([]);
  const toggle = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const matched = new Set(sel.flatMap((i) => priorities[i].areas));

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="mb-4 text-sm font-semibold text-muted">Select the priorities that matter to your institution:</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {priorities.map((p, i) => {
            const on = sel.includes(i);
            return (
              <motion.button
                key={p.text}
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`group relative flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  on ? "border-brand/50 bg-brand/8 shadow-[0_16px_40px_-24px_rgb(var(--glow)/0.8)]" : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/30"
                }`}
              >
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${on ? "bg-brand-gradient text-white" : "bg-brand/10 text-brand"}`}>
                  <p.icon className="size-5" />
                </span>
                <span className="flex-1 pt-0.5 text-sm font-medium leading-snug">{p.text}</span>
                <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-all ${on ? "border-transparent bg-brand text-white" : "border-line"}`}>
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-7">
          <div aria-hidden className="absolute -right-16 -top-16 size-44 animate-blob rounded-full bg-brand/10 blur-2xl" />
          <h3 className="relative font-display text-lg font-bold">How we can support</h3>
          <p className="relative mt-1 text-sm text-muted">
            {sel.length ? `${sel.length} ${sel.length === 1 ? "priority" : "priorities"} selected` : "Pick one or more priorities to see the related support areas."}
          </p>
          <ul className="relative mt-5 space-y-2.5">
            {areas.map((a) => {
              const on = matched.has(a.key);
              return (
                <motion.li key={a.key} layout className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 transition-all duration-300 ${on ? "border-brand/40 bg-brand/8" : "border-line opacity-55"}`}>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${on ? "bg-brand text-white" : "bg-surface-2 text-muted"}`}>
                    <a.icon className="size-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold">{a.title}</span>
                  <AnimatePresence>
                    {on && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <CheckCircle2 className="size-5 text-brand" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
          <button
            type="button"
            disabled={!sel.length}
            onClick={() => fillEnquiry({ message: "Our priorities:\n" + sel.map((i) => `• ${priorities[i].text}`).join("\n") })}
            className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-accent-gradient animate-gradient px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            Add to my enquiry
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. support explorer ---------------- */

const explore = [
  {
    key: "employability",
    icon: GraduationCap,
    label: "Student Employability",
    title: "Student Employability & Career Readiness",
    tagline: "Helping students build the capabilities and confidence to take their next step.",
    text: "EduEncrafters supports student development across relevant areas of employability and workplace readiness. The focus is on helping students recognise their strengths, build relevant capabilities and prepare to engage more effectively with career opportunities.",
    listTitle: "Areas of support may include",
    items: [
      "Professional communication and workplace effectiveness.",
      "Aptitude, reasoning and problem-solving development.",
      "Technical and role-relevant learning support.",
      "Resume, interview and career preparation.",
      "Professional confidence and recruitment readiness.",
      "Exposure to workplace expectations and career pathways.",
    ],
    note: "The specific interventions and delivery approach are determined in consultation with the institution. Detailed programme design is not published as a standard public template.",
  },
  {
    key: "industry",
    icon: Presentation,
    label: "Industry Connect",
    title: "Industry Connect",
    tagline: "Creating stronger connections between campus talent and the world of work.",
    text: "Meaningful industry engagement can help students better understand career pathways, workplace expectations and emerging opportunities. EduEncrafters supports colleges in developing relevant interactions with employers and industry stakeholders, aligned with institutional priorities.",
    listTitle: "Engagement may include",
    items: [
      "Industry interactions and expert-led sessions.",
      "Employer and corporate engagement initiatives.",
      "Career awareness and role-oriented discussions.",
      "Internship and project-related opportunity awareness, where available.",
      "Recruitment-related interactions and employer coordination.",
    ],
    note: "Specific employer participation and opportunities are dependent on employer interest, requirements and availability. No employer relationship or hiring commitment is implied unless separately confirmed.",
  },
  {
    key: "placement",
    icon: Briefcase,
    label: "Placement Support",
    title: "Placement Support",
    tagline: "Working alongside the college's Training & Placement function.",
    text: "EduEncrafters provides agreed placement-related support in coordination with the institution. Our role is to complement the college's existing placement ecosystem, support relevant engagement activities and help students participate more effectively in available opportunities.",
    listTitle: "Support may include",
    items: [
      "Placement-related coordination and student communication.",
      "Sharing relevant opportunity information, where available.",
      "Support for recruitment activities and interview coordination.",
      "Coordination with participating employers and recruitment stakeholders.",
      "Follow-up support and agreed placement progress updates.",
    ],
    note: "The college retains ownership of its placement policies, student eligibility decisions and institutional approvals. Employers retain full control over their recruitment criteria and selection decisions.",
  },
];

const TOUR = 9000;

export function SupportExplorer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const playing = auto && inView;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((v) => (v + 1) % explore.length), TOUR);
    return () => clearTimeout(t);
  }, [playing, i]);

  const e = explore[i];
  return (
    <div ref={ref} className="mt-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div role="tablist" className="grid flex-1 grid-cols-3 gap-2 rounded-2xl border border-line bg-surface p-1.5">
          {explore.map((x, k) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={k === i}
              onClick={() => {
                setI(k);
                setAuto(false);
              }}
              className={`relative flex items-center justify-center gap-2 overflow-hidden rounded-xl px-2 py-3 text-xs font-semibold transition-colors sm:text-sm ${k === i ? "text-white" : "text-muted hover:text-fg"}`}
            >
              {k === i && <motion.span layoutId="explore-pill" className="absolute inset-0 rounded-xl bg-brand-gradient" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <x.icon className="relative hidden size-4 sm:block" />
              <span className="relative">{x.label}</span>
              {k === i && playing && (
                <motion.span key={`bar-${i}`} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: TOUR / 1000, ease: "linear" }} />
              )}
            </button>
          ))}
        </div>
        <button onClick={() => setAuto((a) => !a)} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-muted hover:text-fg">
          {auto ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {auto ? "Pause tour" : "Play tour"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={e.key}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid gap-6 rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-45px_rgb(var(--glow)/0.55)] sm:p-9 lg:grid-cols-2 lg:gap-12"
        >
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float">
              <e.icon className="size-7" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{e.title}</h3>
            <p className="mt-3 font-display text-lg font-semibold text-fg/80">{e.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{e.text}</p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold">{e.listTitle}</h4>
            <ul className="mt-4 space-y-3">
              {e.items.map((t, k) => (
                <motion.li key={t} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.07 }} className="flex gap-3 leading-relaxed text-muted">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>{t}</span>
                </motion.li>
              ))}
            </ul>
            <p className="mt-6 flex gap-3 rounded-2xl border border-line bg-surface-2/60 px-4 py-3 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>{e.note}</span>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- 3. collaboration map ---------------- */

const pairs = [
  { us: "Deliver agreed student development and career-readiness support.", college: "Identify institutional priorities and coordinate relevant stakeholders." },
  { us: "Support agreed industry engagement and placement-related activities.", college: "Facilitate student participation and institutional coordination." },
  { us: "Provide agreed programme updates and reporting.", college: "Retain ownership of institutional placement policies and approvals." },
  { us: "Coordinate delivery in line with the agreed scope.", college: "Provide relevant information, schedules and access as agreed." },
];

export function CollaborationMap() {
  const [hi, setHi] = useState<number | null>(null);
  return (
    <div className="mx-auto mt-14 max-w-5xl">
      <div className="hidden grid-cols-[1fr_80px_1fr] items-center gap-2 md:grid">
        <div className="flex items-center gap-3 rounded-2xl bg-brand-gradient animate-gradient px-5 py-3 text-white">
          <Handshake className="size-5" />
          <span className="font-display font-bold">EduEncrafters</span>
        </div>
        <div />
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-3">
          <Building2 className="size-5 text-brand" />
          <span className="font-display font-bold">College / Institution</span>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {pairs.map((p, i) => {
          const on = hi === i;
          return (
            <motion.div
              key={p.us}
              onMouseEnter={() => setHi(i)}
              onMouseLeave={() => setHi(null)}
              onClick={() => setHi(on ? null : i)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="grid cursor-pointer items-stretch gap-2 md:grid-cols-[1fr_80px_1fr]"
            >
              <div className={`rounded-2xl border p-4 text-sm leading-relaxed transition-all duration-300 sm:p-5 ${on ? "border-brand/50 bg-brand/8 text-fg" : "border-line bg-surface text-muted"}`}>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-brand md:hidden">EduEncrafters</span>
                {p.us}
              </div>
              <div className="relative hidden items-center md:flex">
                <div className="h-0.5 w-full rounded-full bg-line" />
                <motion.div className="absolute left-0 h-0.5 rounded-full bg-brand-gradient" animate={{ width: on ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
                <motion.span
                  className="absolute left-1/2 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-line bg-surface text-brand"
                  animate={{ scale: on ? 1.15 : 1, rotate: on ? 360 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Handshake className="size-4" />
                </motion.span>
              </div>
              <div className={`rounded-2xl border p-4 text-sm leading-relaxed transition-all duration-300 sm:p-5 ${on ? "border-brand/50 bg-brand/8 text-fg" : "border-line bg-surface text-muted"}`}>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-brand md:hidden">College / Institution</span>
                {p.college}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 4. who can connect ---------------- */

const audience = [
  { icon: Building2, text: "College management, Directors and Principals.", role: "Director / Principal" },
  { icon: GraduationCap, text: "Deans and Heads of Training & Placement.", role: "Dean / Head of Training & Placement" },
  { icon: Briefcase, text: "Placement Officers and Career Development teams.", role: "Placement Officer / Career Development" },
  { icon: Award, text: "Academic leaders responsible for student development and employability.", role: "Academic Leader" },
];

export function AudiencePicker() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <ul className="mt-4 space-y-3">
      {audience.map((a, i) => {
        const on = sel === i;
        return (
          <li key={a.text}>
            <button
              type="button"
              onClick={() => {
                setSel(i);
                fillEnquiry({ role: a.role });
              }}
              className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${on ? "border-brand/50 bg-brand/8" : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/30"}`}
            >
              <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors ${on ? "bg-brand text-white" : "bg-brand/10 text-brand"}`}>
                <a.icon className="size-4" />
              </span>
              <span className="flex-1 text-sm font-medium">{a.text}</span>
              <span className="text-xs font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">{on ? "Added" : "That's me"}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
