import type { Metadata } from "next";
import { Clock, Code2, FileBarChart2, Library, ListChecks, ScanFace } from "lucide-react";
import { PageHero, PillarGrid, StatsBand, CtaBand } from "@/components/blocks";
import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { AssessmentVisual } from "@/components/assessment-visual";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Assessment Platform",
  description: "Automated competency benchmarking with a real-time coding sandbox and multi-modal AI proctoring.",
};

const tracks = [
  { title: "Cognitive & Aptitude", time: "45 mins", format: "40 MCQs" },
  { title: "Cloud & DevOps Architecture", time: "60 mins", format: "30 MCQs + 2 Scenarios" },
  { title: "Full Stack Software Engineering", time: "90 mins", format: "20 MCQs + 2 Coding Problems" },
  { title: "AI & Machine Learning Engineering", time: "60 mins", format: "25 MCQs + 1 Python Notebook" },
];

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise-Grade Evaluation Suite"
        title="Automated Competency Benchmarking & Proctoring Platform"
        highlight="Proctoring Platform"
        sub="Run tamper-proof coding and aptitude assessments with a real-time cloud sandbox, AI proctoring and instant skill-gap reports."
        primary={{ label: "Schedule Institutional Demo", href: "#assessment-demo" }}
        secondary={{ label: "View test tracks", href: "#tracks" }}
        badges={["Face Track", "Audio Lock", "Tab Guard", "Live Verified"]}
        visual={<AssessmentVisual />}
      />

      <div className="container-x">
        <StatsBand
          stats={[
            { value: "500K+", label: "Assessments Delivered" },
            { value: "99.98%", label: "Platform Uptime" },
            { value: "45+", label: "Programming Languages" },
            { value: "<2 sec", label: "Automated Code Evaluation" },
          ]}
        />
      </div>

      <Section>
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

      <Section id="tracks" className="bg-surface-2/50">
        <SectionHeading eyebrow="Ready to use" title={<>Pre-Configured Hiring &amp; <span className="text-gradient">Campus Tracks</span></>} />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((t, i) => (
            <StaggerItem key={t.title}>
              <div className="spin-border group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-transform hover:-translate-y-1.5">
                <span className="font-display text-5xl font-extrabold text-line transition-colors group-hover:text-brand/30">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{t.title}</h3>
                <div className="mt-4 space-y-2 text-sm text-muted">
                  <div className="flex items-center gap-2"><Clock className="size-4 text-brand" />{t.time}</div>
                  <div className="flex items-center gap-2"><ListChecks className="size-4 text-brand" />{t.format}</div>
                </div>
                <div className="mt-auto pt-6">
                  <ButtonLink href="#assessment-demo" variant="ghost" className="w-full py-2.5!">Request access</ButtonLink>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title={<>Platform <span className="text-gradient">questions</span></>} />
        {/* NOTE: answers are drafts based on the original site's FAQ topics. Review before going live. */}
        <Faq
          items={[
            { q: "Does the platform integrate with our LMS or ATS?", a: "Integrations are available for common LMS platforms such as Moodle, Blackboard and Canvas, and ATS platforms such as Greenhouse, Lever, Darwinbox and Workday." },
            { q: "Can candidates take tests on low-bandwidth connections?", a: "Yes. The test client is built to handle unstable connections with offline caching, so responses are not lost if the network drops briefly." },
            { q: "Can we upload our own questions?", a: "Yes. Institutions and companies can bulk-upload custom questions using Excel or CSV templates and mix them with our question banks." },
            { q: "How is candidate identity verified?", a: "Candidates complete an identity verification step before the test starts, and AI proctoring continues to monitor the session throughout." },
          ]}
        />
      </Section>

      <Section className="pt-0">
        <Reveal>
          <LeadForm
            id="assessment-demo"
            title="Assessment Demo & Sandbox Access"
            sub="Tell us how you plan to use the platform and we'll set up a demo."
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
        </Reveal>
      </Section>

      <CtaBand
        title="Use assessments to drive placement outcomes"
        primary={{ label: "Campus Training & Placement", href: "/college-partnerships" }}
        secondary={{ label: "Corporate Solutions", href: "/corporate-partnerships" }}
      />
    </>
  );
}
