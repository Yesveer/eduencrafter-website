import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  Clock,
  FlaskConical,
  GraduationCap,
  MonitorPlay,
  Signal,
  Sparkles,
  Users,
  PhoneCall,
  MessageCircle,
  BadgeIndianRupee,
  Rocket,
} from "lucide-react";
import { courses, getCourse, inr } from "@/data/courses";
import { CourseArt } from "@/components/course-card";
import { Curriculum } from "@/components/curriculum";
import { WeekExplorer } from "@/components/week-explorer";
import { Spotlight, Tilt } from "@/components/interactive";
import { LeadForm } from "@/components/lead-form";
import { FormWithSteps } from "@/components/form-section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Aurora, ButtonLink, Initials } from "@/components/ui";
import { site } from "@/data/site";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  return c ? { title: c.title, description: c.intro } : {};
}

// NOTE: next-step wording is a draft. Confirm the admissions process with the client.
const applySteps = [
  { icon: PhoneCall, title: "Counselor call within 24 hours", text: "A program counselor reaches out to understand your background." },
  { icon: MessageCircle, title: "Goals & fit discussion", text: "We confirm the program fits your goals and share the cohort dates." },
  { icon: BadgeIndianRupee, title: "Fee & scholarship options", text: "Review the fee, payment options and any scholarship eligibility." },
  { icon: Rocket, title: "Seat confirmed & onboarding", text: "Get access to the learning portal and join your first live class." },
];

const anchors = [
  ["overview", "Overview"],
  ["curriculum", "Curriculum"],
  ["faculty", "Faculty"],
  ["certificate", "Certificate"],
  ["fees", "Fees"],
  ["apply", "Apply"],
] as const;

/**
 * The route param is URL data, so it is read inside <Suspense>.
 * This keeps one shared App Shell for every course link (instant navigations).
 */
export default function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  return (
    <Suspense fallback={<CourseSkeleton />}>
      <CourseView params={params} />
    </Suspense>
  );
}

function CourseSkeleton() {
  return (
    <section className="container-x animate-pulse pb-16 pt-32">
      <div className="h-4 w-28 rounded-full bg-surface-2" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="h-6 w-56 rounded-full bg-surface-2" />
          <div className="h-12 w-4/5 rounded-2xl bg-surface-2" />
          <div className="h-5 w-full rounded-full bg-surface-2" />
          <div className="grid gap-3 pt-4 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-2xl bg-surface-2" />
            ))}
          </div>
        </div>
        <div className="min-h-64 rounded-3xl bg-surface-2" />
      </div>
    </section>
  );
}

async function CourseView({ params }: { params: PageProps<"/courses/[slug]">["params"] }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) notFound();

  const facts = [
    { icon: Clock, label: "Duration", value: `${c.weeks} Weeks${c.hours ? ` · ${c.hours} hrs` : ""}` },
    { icon: MonitorPlay, label: "Mode", value: c.mode },
    { icon: Signal, label: "Recommended for", value: c.level ?? "All levels" },
    { icon: CalendarClock, label: "Next cohort", value: "Contact us for dates" },
  ];

  const highlights = [
    { icon: Users, title: "Live practitioner-led learning", text: "Interactive live online sessions led by industry practitioners." },
    { icon: FlaskConical, title: "Applied projects", text: `Hands-on labs and a project in each of the ${c.modules?.length ?? 4} modules, building towards a capstone.` },
    { icon: GraduationCap, title: "Expert guidance", text: c.instructor ? `Mentored by ${c.instructor.name}, with ${c.instructor.years} of industry experience.` : "Mentored by senior industry practitioners." },
    { icon: Award, title: "Verifiable credential", text: c.credential ? `Earn the ${c.credential} on completion.` : "Earn a verifiable credential on completion." },
  ];

  const related = courses.filter((x) => x.slug !== c.slug && x.category === c.category).concat(courses.filter((x) => x.slug !== c.slug && x.category !== c.category)).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-32">
        <Aurora />
        <div className="container-x relative">
          <Link href="/courses" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All programs
          </Link>
          <div className="mt-6 grid items-stretch gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-brand">{c.category}</span>
                {c.code && <span className="rounded-full border border-line px-3 py-1 font-mono text-muted">{c.code}</span>}
                <span className="text-muted">EduEncrafters · Professional Program</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{c.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{c.intro}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                      <f.icon className="size-5" />
                    </span>
                    <div>
                      <div className="text-xs text-muted">{f.label}</div>
                      <div className="text-sm font-semibold">{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#apply">Apply now</ButtonLink>
                <ButtonLink href="#apply" variant="ghost">Request curriculum</ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="group">
              <CourseArt course={c} large />
            </Reveal>
          </div>
        </div>
      </section>

      <nav className="sticky top-16 z-30 border-y border-line glass lg:top-[72px]">
        <div className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {anchors.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg">
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-20">
          <section id="overview">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">Program overview</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Skills built for real-world impact</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {c.intro} Designed for {c.level ? c.level.toLowerCase() : "motivated"} learners who want job-ready skills they can
                demonstrate, not just a certificate.
              </p>
              {c.alignment && (
                <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                  <Sparkles className="size-4 text-brand" /> {c.alignment}
                </p>
              )}
            </Reveal>
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <StaggerItem key={h.title}>
                  <Spotlight className="spin-border group h-full rounded-2xl border border-line bg-surface p-5 transition-transform hover:-translate-y-1">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:rotate-6 group-hover:bg-brand group-hover:text-white"><h.icon className="size-6" /></span>
                    <h3 className="mt-3 font-display font-bold">{h.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                  </Spotlight>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          <section id="curriculum">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">Detailed curriculum</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
                {c.modules ? `${c.modules.length} project-based modules` : "Curriculum"}
              </h2>
            </Reveal>
            {c.modules ? (
              <>
                <WeekExplorer modules={c.modules} weeks={c.weeks} />
                <Curriculum modules={c.modules} />
              </>
            ) : (
              <Reveal>
                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-dashed border-line p-6 text-muted">
                  <BookOpen className="size-6 shrink-0 text-brand" />
                  The detailed module plan for this program is shared on request. Submit the form below and our counselor will send it to you.
                </div>
              </Reveal>
            )}
          </section>

          <section id="faculty">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">Faculty & industry experts</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Learn from practitioners</h2>
              {c.instructor ? (
                <div className="mt-6 flex items-center gap-5 rounded-3xl border border-line bg-surface p-6">
                  <Initials name={c.instructor.name} className="size-16 text-lg" />
                  <div>
                    <div className="font-display text-lg font-bold">{c.instructor.name}</div>
                    <div className="text-sm text-muted">{c.instructor.role}</div>
                    <div className="mt-2 inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                      {c.instructor.years} industry experience
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-muted">Faculty details are shared with the curriculum.</p>
              )}
            </Reveal>
          </section>

          <section id="certificate">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">Certificate</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Earn a verifiable credential</h2>
              <Tilt className="mt-6" max={6}>
              <div className="relative overflow-hidden rounded-3xl border-2 border-brand/20 bg-surface p-8 shadow-[0_30px_60px_-30px_rgb(var(--glow)/0.5)] sm:p-10">
                <div aria-hidden className="absolute inset-3 rounded-2xl border border-dashed border-line" />
                <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
                <div className="absolute right-6 top-6 grid size-20 animate-spin-slow place-items-center rounded-full border-2 border-dashed border-brand/40">
                  <BadgeCheck className="size-9 text-brand" style={{ animation: "orbit-rev 40s linear infinite" }} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Certificate of Completion</div>
                <div className="mt-3 max-w-md font-display text-2xl font-extrabold">{c.credential ?? `${c.title} Professional Credential`}</div>
                <div className="mt-6 h-px w-40 bg-brand-gradient" />
                <div className="mt-3 text-sm text-muted">Issued by EduEncrafters on successful completion of all modules and the capstone assessment.</div>
              </div>
              </Tilt>
            </Reveal>
          </section>

          <section id="fees">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand">Fee structure</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Transparent program fee</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-brand-gradient animate-gradient p-7 text-white">
                  <div className="text-sm text-white/80">Program fee</div>
                  <div className="mt-1 font-display text-4xl font-extrabold">{c.fee ? inr(c.fee) : "On request"}</div>
                  <div className="mt-2 text-sm text-white/80">{c.fee ? "+ applicable taxes" : "Contact a counselor for fees"}</div>
                </div>
                <div className="rounded-3xl border border-line bg-surface p-7">
                  <div className="font-display text-lg font-bold">Scholarship options available</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Ask our program counselor about scholarship eligibility when you apply.
                  </p>
                </div>
              </div>
            </Reveal>
          </section>

        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-40 space-y-4">
            <div className="spin-border overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-[0_30px_60px_-35px_rgb(var(--glow)/0.6)]">
              <div className="text-sm text-muted">Program fee</div>
              <div className="mt-1 font-display text-3xl font-extrabold">{c.fee ? inr(c.fee) : "On request"}</div>
              <ul className="mt-5 space-y-3 text-sm">
                {facts.map((f) => (
                  <li key={f.label} className="flex items-center gap-3">
                    <f.icon className="size-4 shrink-0 text-brand" />
                    <span className="text-muted">{f.label}:</span>
                    <span className="ml-auto text-right font-medium">{f.value}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href="#apply" className="mt-6 w-full">Apply now</ButtonLink>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-6">
              <div className="font-display font-bold">Have questions?</div>
              <p className="mt-1 text-sm text-muted">Speak with a program counselor.</p>
              <Link href="/contact?type=learner" className="mt-3 inline-block text-sm font-semibold text-brand">Talk to an advisor →</Link>
            </div>
          </div>
        </aside>
      </div>

      <section id="apply" className="container-x pb-20">
        <FormWithSteps
          sub="From application to your first live class."
          steps={applySteps}
          form={
              <LeadForm
                title="Reserve your seat"
                sub="Next cohort starts soon. Share your details and a program counselor will contact you with dates."
                to={site.email}
                subject={`Application: ${c.title}${c.code ? ` (${c.code})` : ""}`}
                submitLabel="Submit application"
                consent="I agree to be contacted about this program."
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "email", label: "Email address", type: "email", required: true },
                  { name: "phone", label: "Phone number (10 digits)", type: "tel", required: true },
                  { name: "experience", label: "Work experience (Yrs)", type: "number" },
                  { name: "org", label: "Organization", full: true },
                ]}
              />
          }
        />
      </section>

      <section className="container-x">
        <Reveal>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">You may also like</h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <StaggerItem key={r.slug}>
              <Link href={`/courses/${r.slug}`} className="group block overflow-hidden rounded-3xl border border-line bg-surface transition-transform hover:-translate-y-1">
                <CourseArt course={r} />
                <div className="p-5">
                  <div className="font-display font-bold group-hover:text-brand">{r.title}</div>
                  <div className="mt-1 text-sm text-muted">{r.weeks} Weeks · {r.fee ? inr(r.fee) : "Fee on request"}</div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
