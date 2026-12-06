import type { Metadata } from "next";
import { Check, Clock, Code2, FileBarChart2, Library, ListChecks, ScanFace, X, PhoneCall, MonitorPlay, FlaskConical, Rocket } from "lucide-react";
import { CtaBand, PageHero, PillarGrid, StatsBand } from "@/components/blocks";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { FormWithSteps } from "@/components/form-section";
import { baseFields } from "@/data/forms";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { AssessmentVisual } from "@/components/assessment-visual";
import { SectionNav } from "@/components/corporate/section-nav";
import { SampleTest } from "@/components/assessment/sample-test";
import { Flow } from "@/components/assessment/flow";
import { Proctoring } from "@/components/assessment/proctoring";
import { TestBuilder } from "@/components/assessment/test-builder";
import { SampleReport } from "@/components/assessment/sample-report";
import { Integrations } from "@/components/assessment/integrations";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Assessment Platform",
  description:
    "Proctored aptitude, coding and technical assessments with a real-time cloud sandbox, AI proctoring and instant skill-gap reports for colleges and recruiters.",
};

const navItems = [
  { id: "try", label: "Try a test" },
  { id: "how-it-works", label: "How it works" },
  { id: "proctoring", label: "Proctoring" },
  { id: "builder", label: "Test builder" },
  { id: "tracks", label: "Tracks" },
  { id: "reports", label: "Reports" },
  { id: "integrations", label: "Integrations" },
  { id: "why-us", label: "Why us" },
  { id: "faq", label: "FAQ" },
  { id: "assessment-demo", label: "Book a demo" },
];

const tracks = [
  { title: "Cognitive & Aptitude", time: 45, format: "40 MCQs" },
  { title: "Cloud & DevOps Architecture", time: 60, format: "30 MCQs + 2 Scenarios" },
  { title: "Full Stack Software Engineering", time: 90, format: "20 MCQs + 2 Coding Problems" },
  { title: "AI & Machine Learning Engineering", time: 60, format: "25 MCQs + 1 Python Notebook" },
];

const compare = [
  { k: "Question formats", them: "MCQs only", us: "MCQ, coding, SQL, scenarios and Python notebooks" },
  { k: "Coding evaluation", them: "Manual checking or output match", us: "Cloud sandbox with automated test cases" },
  { k: "Integrity", them: "Honour system or basic tab detection", us: "ID check, face, audio, tab, copy-paste and full-screen signals" },
  { k: "Flag handling", them: "Auto-disqualify or ignore", us: "Evidence-backed flags for human review" },
  { k: "Reports", them: "A single total score", us: "Percentile, section scores, strengths and weak areas" },
  { k: "Workflow", them: "Separate tools and spreadsheets", us: "LMS / ATS integrations and Excel / CSV upload" },
];

// NOTE: next-step wording is a draft. Confirm the process with the client.
const nextSteps = [
  { icon: PhoneCall, title: "Response within 24 hours", text: "Our team reviews your use case and schedules a demo." },
  { icon: MonitorPlay, title: "Live platform demo", text: "See test creation, proctoring and reports with your own scenarios." },
  { icon: FlaskConical, title: "Sandbox access", text: "Try sample tests with your team before you commit." },
  { icon: Rocket, title: "Pilot drive", text: "Run a pilot drive or hiring round, review the reports, then scale." },
];

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise-Grade Evaluation Suite"
        title="Automated Competency Benchmarking & Proctoring Platform"
        highlight="Proctoring Platform"
        sub="Run tamper-proof aptitude, coding and technical assessments for campus placements and hiring, with a real-time cloud sandbox, AI proctoring and instant skill-gap reports."
        primary={{ label: "Book a Live Demo", href: "#assessment-demo" }}
        secondary={{ label: "Try a sample test", href: "#try" }}
        badges={["Face Track", "Audio Lock", "Tab Guard", "Auto-graded coding"]}
        visual={<AssessmentVisual />}
      />

      <div className="container-x pb-6">
        <StatsBand
          stats={[
            { value: "500K+", label: "Assessments Delivered" },
            { value: "99.98%", label: "Platform Uptime" },
            { value: "45+", label: "Programming Languages" },
            { value: "<2 sec", label: "Automated Code Evaluation" },
          ]}
        />
      </div>

      <SectionNav items={navItems} />

      <Section id="try">
        <SectionHeading
          eyebrow="Try it now"
          title={<>Take a <span className="text-gradient">2-minute sample test</span></>}
          sub="No sign-up. Five real questions across aptitude, reasoning, DSA, cloud and SQL, with instant feedback."
        />
        <SampleTest />
      </Section>

      <Section id="how-it-works" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="How it works"
          title={<>One platform, <span className="text-gradient">two workflows</span></>}
          sub="Run placement drives for your whole batch, or screen applicants for a role, from test creation to results in four steps."
        />
        <Flow />
      </Section>

      <Section id="proctoring">
        <SectionHeading
          eyebrow="Integrity you can show"
          title={<>Live AI proctoring, <span className="text-gradient">evidence included</span></>}
          sub="Watch a simulated session. Seven signals run throughout every test, and each flag is time-stamped for review."
        />
        <Proctoring />
      </Section>

      <Section id="builder" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Test builder"
          title={<>Build a test in <span className="text-gradient">seconds</span></>}
          sub="Pick a preset or click sections from the 50,000+ question bank. Totals update as you go."
        />
        <TestBuilder />
      </Section>

      <Section id="tracks">
        <SectionHeading eyebrow="Ready to use" title={<>Pre-Configured Hiring &amp; <span className="text-gradient">Campus Tracks</span></>} />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((t, i) => (
            <StaggerItem key={t.title}>
              <div className="spin-border group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-transform hover:-translate-y-1.5">
                <span className="font-display text-5xl font-extrabold text-line transition-colors group-hover:text-brand/30">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{t.title}</h3>
                <div className="mt-4 space-y-2 text-sm text-muted">
                  <div className="flex items-center gap-2"><Clock className="size-4 text-brand" />{t.time} mins</div>
                  <div className="flex items-center gap-2"><ListChecks className="size-4 text-brand" />{t.format}</div>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full origin-left rounded-full bg-accent-gradient scale-x-[0.35] transition-transform duration-700 group-hover:scale-x-100" style={{ width: `${(t.time / 90) * 100}%` }} />
                </div>
                <div className="mt-auto pt-6">
                  <ButtonLink href="#assessment-demo" variant="ghost" className="w-full py-2.5!">Request access</ButtonLink>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section id="reports" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Reports"
          title={<>See exactly what <span className="text-gradient">you&apos;ll receive</span></>}
          sub="Every candidate gets a detailed report, and TPOs and recruiters get batch-level analytics."
        />
        <SampleReport />
      </Section>

      <Section id="platform">
        <SectionHeading eyebrow="Platform" title={<>Four Pillars of <span className="text-gradient">Tamper-Proof Assessment</span></>} />
        <PillarGrid
          items={[
            { icon: Code2, title: "Real-Time Cloud Coding Sandbox", text: "Candidates write, run and test code in the browser with automated evaluation." },
            { icon: ScanFace, title: "Multi-Modal AI Proctoring Suite", text: "Face tracking, audio monitoring and tab-switch detection throughout the test." },
            { icon: FileBarChart2, title: "Granular Competency & Skill Gap Reports", text: "Automated percentile, strength and weakness reports per candidate and cohort." },
            { icon: Library, title: "Vetted 50,000+ Question Repository", text: "Domain-specific question banks across aptitude, coding, cloud, data and AI." },
          ]}
        />
      </Section>

      <Section id="integrations" className="bg-surface-2/50">
        <SectionHeading eyebrow="Integrations" title={<>Fits into the tools <span className="text-gradient">you already use</span></>} sub="Connect your LMS or ATS, or bulk-upload candidates and questions with Excel / CSV." />
        <Integrations />
      </Section>

      <Section id="why-us">
        <SectionHeading eyebrow="Why EduEncrafters" title={<>More than a <span className="text-gradient">mock test portal</span></>} />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface">
            <div className="grid grid-cols-[1fr_1fr] border-b border-line text-sm font-bold sm:grid-cols-[180px_1fr_1fr]">
              <div className="hidden p-5 sm:block" />
              <div className="p-5 text-muted">Typical mock-test portal</div>
              <div className="bg-brand/8 p-5 text-brand">EduEncrafters Assess</div>
            </div>
            <Stagger>
              {compare.map((c) => (
                <StaggerItem key={c.k}>
                  <div className="group grid grid-cols-[1fr_1fr] border-b border-line last:border-0 transition-colors hover:bg-surface-2/50 sm:grid-cols-[180px_1fr_1fr]">
                    <div className="col-span-2 px-5 pt-4 text-xs font-semibold uppercase tracking-wider text-muted sm:col-span-1 sm:p-5 sm:text-sm sm:normal-case sm:tracking-normal sm:text-fg">{c.k}</div>
                    <div className="flex items-start gap-2.5 p-5 pt-2 text-sm text-muted sm:pt-5">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-500/10 text-red-500"><X className="size-3" strokeWidth={3} /></span>
                      {c.them}
                    </div>
                    <div className="flex items-start gap-2.5 bg-brand/5 p-5 pt-2 text-sm font-medium sm:pt-5">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 transition-transform group-hover:scale-125 dark:text-emerald-400"><Check className="size-3" strokeWidth={3} /></span>
                      {c.us}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </Section>

      <Section id="faq" className="bg-surface-2/50">
        <SectionHeading eyebrow="FAQ" title={<>Platform <span className="text-gradient">questions</span></>} />
        {/* NOTE: answers are drafts based on the original site's FAQ topics. Review before going live. */}
        <Faq
          items={[
            { q: "Does the platform integrate with our LMS or ATS?", a: "Integrations are available for common LMS platforms such as Moodle, Blackboard and Canvas, and ATS platforms such as Greenhouse, Lever, Darwinbox and Workday." },
            { q: "Can candidates take tests on low-bandwidth connections?", a: "Yes. The test client is built to handle unstable connections with offline caching, so responses are not lost if the network drops briefly." },
            { q: "Can we upload our own questions?", a: "Yes. Institutions and companies can bulk-upload custom questions using Excel or CSV templates and mix them with our question banks." },
            { q: "How is candidate identity verified?", a: "Candidates complete an identity verification step before the test starts, and AI proctoring continues to monitor the session throughout." },
            { q: "What happens when a session is flagged?", a: "Flags are recorded with time-stamped evidence and the session is marked for human review. Candidates are not rejected automatically." },
            { q: "Which programming languages are supported?", a: "The coding sandbox supports 45+ programming languages, with automated test-case evaluation." },
          ]}
        />
      </Section>

      <Section id="assessment-demo">
        <FormWithSteps
          sub="From your enquiry to your first proctored drive."
          steps={nextSteps}
          form={
            <LeadForm
              title="Assessment Demo & Sandbox Access"
              sub="Tell us how you plan to use the platform and we'll set up a live demo for your team."
              to={site.email}
              subject="Assessment Platform Demo Request"
              submitLabel="Request Assessment Demo & Sandbox Access"
              fields={[
                ...baseFields("College / Company Name").slice(0, 4),
                { name: "deployment", label: "Target Deployment", type: "select", options: ["Campus Placement & Internal Exams", "Corporate Recruitment & Lateral Hiring", "Government / Competitive Testing"] },
                { name: "volume", label: "Estimated Annual Test Volume", type: "select", options: ["100 – 500", "501 – 2,000", "2,001 – 10,000", "10,000+"] },
                { name: "needs", label: "Special Evaluation Requirements", type: "textarea" },
              ]}
            />
          }
        />
      </Section>

      <CtaBand
        title="Use assessments to drive placement outcomes"
        primary={{ label: "Campus Training & Placement", href: "/college-partnerships" }}
        secondary={{ label: "Corporate Solutions", href: "/corporate-partnerships" }}
      />
    </>
  );
}
