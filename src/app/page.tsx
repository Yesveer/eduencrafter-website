import { CalendarCheck } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { CtaBand, Marquee, StatsBand } from "@/components/blocks";
import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Ecosystem } from "@/components/home/ecosystem";
import { SampleTest } from "@/components/assessment/sample-test";
import { CoursesExplorer } from "@/components/courses-explorer";
import { Steps } from "@/components/steps";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { domains, techStack } from "@/data/domains";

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
          sub="One ecosystem connecting campuses, enterprises and learners. Take the tour or click any vertical to see it in action."
        />
        <Ecosystem />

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

      <Section id="skill-test" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Test yourself"
          title={<>How job-ready are you? <span className="text-gradient">Find out in 2 minutes</span></>}
          sub="Five real questions from our assessment platform across aptitude, reasoning, DSA, cloud and SQL."
        />
        <SampleTest ctaHref="/assessment-platform#assessment-demo" />
      </Section>

      <Section id="testimonials">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Endorsed by Deans, L&amp;D Heads <span className="text-gradient">&amp; Alumni</span></>}
        />
        <Testimonials items={testimonials} />
      </Section>

      <Section id="faq" className="bg-surface-2/50">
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
