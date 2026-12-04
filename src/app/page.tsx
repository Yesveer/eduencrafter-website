import Link from "next/link";
import { ArrowRight, Building2, Check, ClipboardCheck, GraduationCap, Laptop, Briefcase, CalendarCheck } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { CtaBand, Marquee, StatsBand } from "@/components/blocks";
import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CoursesExplorer } from "@/components/courses-explorer";
import { Steps } from "@/components/steps";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { domains, techStack } from "@/data/domains";

const verticals = [
  {
    icon: GraduationCap,
    tag: "For Higher Education",
    title: "College Training & Placement (T&P)",
    bullets: [
      "Targeted Aptitude & Technical Bootcamps",
      "Industry Mock Interview Simulations",
      "Continuous Student Performance Tracking",
      "Faculty Development Programs (FDP)",
    ],
    href: "/college-partnerships",
    cta: "Explore College Programs",
    span: "lg:col-span-3",
  },
  {
    icon: Building2,
    tag: "Institutional Infrastructure",
    title: "Center of Excellence (CoE)",
    bullets: [
      "Advanced Tech Labs in Academic Campuses",
      "Cloud, AI & DevOps Lab Infrastructure Setup",
      "Joint Institutional Certification Programs",
      "Research & Innovation Incubation Modules",
    ],
    href: "/coe",
    cta: "Establish a CoE",
    span: "lg:col-span-3",
  },
  {
    icon: Briefcase,
    tag: "For Enterprises",
    title: "Corporate Talent & Upskilling",
    bullets: [
      "Custom Enterprise Curriculum Co-Design",
      "Lateral Hiring & Role Transition Tracks",
      "Fresh-Hire Onboarding Bootcamps",
      "Benchmarking & Skill Gap Analytics",
    ],
    href: "/corporate-partnerships",
    cta: "Partner with Us",
    span: "lg:col-span-2",
  },
  {
    icon: ClipboardCheck,
    tag: "Evaluation Engine",
    title: "Assessment & Mock Test Platform",
    bullets: [
      "Domain-Specific Question Banks",
      "Coding & Algorithmic Problem Solving",
      "Automated Percentile & Weakness Reports",
      "Anti-Cheat Proctored Test Engine",
    ],
    href: "/assessment-platform",
    cta: "Explore Platform",
    span: "lg:col-span-2",
  },
  {
    icon: Laptop,
    tag: "Individual Learners",
    title: "Professional Tech Courses",
    bullets: [
      "8 Industry-Recognized Curriculum Tracks",
      "Live Interactive Labs & Capstone Projects",
      "Direct Mentor Guidance & Code Reviews",
      "Standardized Course Completion Credentials",
    ],
    href: "/courses",
    cta: "Browse All Courses",
    span: "lg:col-span-2",
  },
];

const pipeline = [
  {
    title: "Diagnostic Skill Gap Analysis",
    text: "A baseline assessment maps every learner's current skills against the target role before training begins.",
  },
  {
    title: "Practitioner-Led Instruction",
    text: "Live sessions run by working engineers and architects, not slide readers.",
  },
  {
    title: "Hands-on Sandbox & Projects",
    text: "Learners build in real cloud sandboxes and ship capstone projects that mirror production work.",
  },
  {
    title: "Standardized Assessment & Evaluation",
    text: "Proctored benchmark tests and verifiable credentials prove the outcome to employers.",
  },
];

// NOTE: quotes are drafts. Replace with the original approved testimonial text before going live.
const testimonials = [
  {
    quote:
      "The Center of Excellence gave our students hands-on cloud and AI labs on campus and gave our faculty a structured path to stay current with industry.",
    name: "Dr. K. Ramanathan",
    role: "Dean of Academic Affairs & Training",
    org: "Apex Engineering Institute",
  },
  {
    quote:
      "The onboarding bootcamp was co-designed around our own stack. New hires reached productive contribution noticeably faster than our previous cohorts.",
    name: "Ananya Deshmukh",
    role: "Head of Talent Development & L&D",
    org: "Global Enterprise Solutions",
  },
  {
    quote:
      "Live mentor code reviews and real capstone projects made the difference. I walked into interviews with work I could actually show and explain.",
    name: "Rahul Verma",
    role: "Software Development Engineer",
    org: "CEL Alumni (2025 Cohort)",
  },
];

// NOTE: answers are drafts based on the site's content. Review with the client before going live.
const faqs = [
  {
    q: "What makes EduEncrafters distinct from traditional coaching institutes?",
    a: "Our programs are led by working practitioners, run on live cloud sandboxes and end in proctored, standardized assessments with verifiable credentials. We partner with institutions and enterprises, not just individuals, so curricula stay aligned to real hiring needs.",
  },
  {
    q: "How do colleges benefit from setting up a Center of Excellence (CoE)?",
    a: "A CoE brings industry-grade Cloud, AI and DevOps labs, faculty enablement and joint certification programs onto your campus. It strengthens accreditation readiness and gives students hands-on, job-relevant experience before placement season.",
  },
  {
    q: "Are the corporate training modules customized to company requirements?",
    a: "Yes. Every engagement starts with a discovery and tech-stack audit, followed by a co-designed curriculum built around your tools, codebase patterns and target roles, with manager-level progress analytics.",
  },
  {
    q: "How does the Mock Test and Assessment Platform operate?",
    a: "Candidates take domain-specific tests in a secure browser with a real-time coding sandbox and AI proctoring. Results are auto-evaluated into percentile scores and skill-gap reports for institutions and recruiters.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="container-x">
        <Marquee label="Technologies & domains across our ecosystem" items={techStack} />
        <Marquee items={domains} reverse />
        <StatsBand
          stats={[
            { value: "50+", label: "Academic & Institutional MoUs" },
            { value: "100+", label: "Industry Practical Lab Modules" },
            { value: "8+", label: "Specialized Tech Curricula" },
            { value: "10,000+", label: "Assessments Conducted" },
          ]}
        />
      </div>

      <Section id="verticals">
        <SectionHeading
          eyebrow="What we do"
          title={<>Our Five Strategic <span className="text-gradient">Business Verticals</span></>}
          sub="One ecosystem connecting campuses, enterprises and learners, from lab infrastructure to placement-ready talent."
        />
        <Stagger className="mt-14 grid gap-5 lg:grid-cols-6">
          {verticals.map((v, i) => (
            <StaggerItem key={v.title} className={v.span}>
              <Link
                href={v.href}
                className="spin-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(var(--glow)/0.45)]"
              >
                <div aria-hidden className="absolute -right-20 -top-20 size-56 rounded-full bg-brand/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-brand-2/20" />
                <div className="relative flex items-center gap-4">
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float" style={{ animationDelay: `${-i}s` }}>
                    <v.icon className="size-7" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand">{v.tag}</div>
                    <h3 className="font-display text-xl font-bold leading-snug">{v.title}</h3>
                  </div>
                </div>
                <ul className="relative mt-6 grid gap-2.5">
                  {v.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm text-muted">
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand/12 text-brand">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-brand">
                  {v.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <div className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl border border-brand/25 bg-brand/5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
            <div className="relative flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface text-brand shadow">
                <CalendarCheck className="size-6" />
              </span>
              <h3 className="font-display text-lg font-bold sm:text-xl">Looking to Establish an Academic MoU or Enterprise Pilot?</h3>
            </div>
            <ButtonLink href="/contact" className="relative shrink-0">Schedule Solution Briefing</ButtonLink>
          </div>
        </Reveal>
      </Section>

      <Section id="programs" className="bg-surface-2/50">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Find your next step"
            title={<>Explore our <span className="text-gradient">programs</span></>}
            sub="Practical, instructor-led programs with live labs, capstone projects and verifiable credentials."
          />
          <Reveal>
            <ButtonLink href="/courses" variant="ghost">View all programs</ButtonLink>
          </Reveal>
        </div>
        <CoursesExplorer limit={6} />
      </Section>

      <Section id="pipeline">
        <SectionHeading
          eyebrow="How we deliver"
          title={<>The Four-Stage Learning &amp; <span className="text-gradient">Delivery Pipeline</span></>}
          sub="Every program, cohort and campus engagement follows the same measurable path from skill gap to verified outcome."
        />
        <Steps steps={pipeline} />
      </Section>

      <Section id="testimonials" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Endorsed by Deans, L&amp;D Heads <span className="text-gradient">&amp; Alumni</span></>}
        />
        <Testimonials items={testimonials} />
      </Section>

      <Section id="faq">
        <SectionHeading eyebrow="FAQ" title={<>Frequently asked <span className="text-gradient">questions</span></>} />
        <Faq items={faqs} />
      </Section>

      <CtaBand
        eyebrow="Start Your Partnership"
        title="Empower Your Students & Teams with Future-Ready Competencies"
        sub="Talk to our institutional desk about a CoE, campus placement program, enterprise pilot or assessment rollout."
        primary={{ label: "Request Institutional Proposal", href: "/contact" }}
        secondary={{ label: "View Course Directory", href: "/courses" }}
      />
    </>
  );
}
