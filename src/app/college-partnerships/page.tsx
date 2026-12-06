import type { Metadata } from "next";
import { PhoneCall, Users, ClipboardCheck, Rocket } from "lucide-react";
import { PageHero, CtaBand, StatsBand } from "@/components/blocks";
import { CampusHeroVisual, CohortSegmentation, TrainingPlan } from "@/components/campus/campus-visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Steps } from "@/components/steps";
import { Testimonials } from "@/components/testimonials";
import { LeadForm } from "@/components/lead-form";
import { FormWithSteps } from "@/components/form-section";
import { baseFields } from "@/data/forms";
import { intakeOptions, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Campus Training & Placement",
  description: "High-impact Training & Placement programs: DSA, aptitude, tech-stack bootcamps and 1-on-1 mock interviews.",
};

// NOTE: next-step wording is a draft. Confirm the process with the client.
const nextSteps = [
  { icon: PhoneCall, title: "Response within 24 hours", text: "Our campus desk reviews your batch details and sets up a strategy session." },
  { icon: Users, title: "Strategy session with your TPO", text: "We align on target companies, tech stacks and the placement calendar." },
  { icon: ClipboardCheck, title: "Diagnostic baseline assessment", text: "Every student takes a proctored baseline test so training fits each cohort." },
  { icon: Rocket, title: "Training plan & cohort launch", text: "You receive the training plan and bootcamps begin on your schedule." },
];

export default function CollegePage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Placement Readiness & Bootcamps"
        title="Supercharge Campus Placements with High-Impact Training & Placement (T&P)"
        highlight="Training & Placement (T&P)"
        sub="Structured bootcamps, aptitude training, production tech-stack labs and industry mock interviews that get your students ready for placement season."
        primary={{ label: "Request Institutional Consultation", href: "#tp-inquiry" }}
        secondary={{ label: "Set up a CoE", href: "/coe" }}
        visual={<CampusHeroVisual />}
      />

      <div className="container-x">
        <StatsBand
          stats={[
            { value: "85%+", label: "Average Technical Clear Rate" },
            { value: "200+", label: "Campus Drives Supported" },
            { value: "50,000+", label: "Mock Interviews Conducted" },
            { value: "4.8 / 5", label: "TPO & Dean Satisfaction" },
          ]}
        />
      </div>

      <Section id="pillars">
        <SectionHeading eyebrow="Curriculum" title={<>Four Pillars of <span className="text-gradient">Technical Employability</span></>} sub="150 classroom hours plus 1-on-1 mock interviews. Click a pillar or a slice to explore." />
        <TrainingPlan />
      </Section>

      <Section className="bg-surface-2/50">
        <SectionHeading eyebrow="Process" title={<>The 4-Stage Campus <span className="text-gradient">Placement Pipeline</span></>} />
        <Steps
          steps={[
            { tag: "Stage 1", title: "Diagnostic Baseline Assessment", text: "Benchmark every student's aptitude and technical level." },
            { tag: "Stage 2", title: "Targeted Cohort Segmentation", text: "Group students by readiness so training fits each cohort." },
            { tag: "Stage 3", title: "Intensive Classroom & Lab Delivery", text: "Bootcamps, labs and continuous performance tracking." },
            { tag: "Stage 4", title: "Company-Specific Placement Marathon", text: "Focused preparation for upcoming recruiter drives." },
          ]}
        />
      </Section>

      <Section id="cohorts">
        <SectionHeading
          eyebrow="See it in action"
          title={<>Diagnostic-first <span className="text-gradient">cohort segmentation</span></>}
          sub="Every student starts with a baseline test, so nobody sits through training they don't need."
        />
        <CohortSegmentation />
      </Section>

      <Section className="bg-surface-2/50">
        <SectionHeading eyebrow="TPO Endorsements" title={<>Trusted by <span className="text-gradient">placement leaders</span></>} />
        {/* NOTE: quotes are drafts. Replace with the original approved testimonial text before going live. */}
        <Testimonials
          items={[
            {
              quote: "The diagnostic-first approach helped us segment our batch and focus effort where it mattered before the placement season.",
              name: "Prof. S. K. Bhattacharya",
              role: "Head - Training & Corporate Relations",
              org: "National Institute of Technology & Management",
            },
            {
              quote: "Mock interviews with industry engineers gave our students the confidence and feedback that classroom training alone could not.",
              name: "Dr. Meenakshi Sundaram",
              role: "Director of Placements",
              org: "Southern Engineering Academy",
            },
          ]}
        />
      </Section>

      <Section id="tp-inquiry">
        <FormWithSteps
          sub="From your enquiry to placement-ready cohorts."
          steps={nextSteps}
          form={
            <LeadForm
              title="Schedule a Campus T&P Strategy Session"
              sub="Share your batch details and placement goals. We'll propose a training plan."
              to={site.email}
              subject="Campus T&P Proposal Request"
              submitLabel="Request Campus T&P Proposal"
              fields={[
                ...baseFields(),
                { name: "batch", label: "Target Batch Size for Training", type: "select", options: intakeOptions },
                { name: "goals", label: "Placement Goals & Focus Tech Stacks", type: "textarea" },
              ]}
            />
          }
        />
      </Section>

      <CtaBand
        title="Build lasting capability with a Center of Excellence"
        primary={{ label: "Explore the CoE model", href: "/coe" }}
        secondary={{ label: "Assessment Platform", href: "/assessment-platform" }}
      />
    </>
  );
}
