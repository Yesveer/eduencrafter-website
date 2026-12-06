import type { Metadata } from "next";
import { Award, BookOpenCheck, FlaskConical, Presentation, PhoneCall, Search, FileSignature, Rocket } from "lucide-react";
import { PageHero, PillarGrid, CtaBand, StatsBand } from "@/components/blocks";
import { CoeConfigurator, CoeHeroVisual, RoiToggle } from "@/components/coe/coe-visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Steps } from "@/components/steps";
import { LeadForm } from "@/components/lead-form";
import { FormWithSteps } from "@/components/form-section";
import { baseFields } from "@/data/forms";
import { intakeOptions, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Center of Excellence (CoE)",
  description: "Establish an industry-certified Center of Excellence with Cloud, AI and DevOps labs in your campus.",
};

const roi = {
  institution: [
    "Stronger NAAC, NBA and NIRF documentation for industry alignment",
    "Industry-grade Cloud, AI and DevOps lab infrastructure on campus",
    "Upskilled faculty through structured enablement programs",
    "Joint certification programs that strengthen institutional brand",
    "Research and innovation incubation opportunities",
  ],
  students: [
    "Hands-on sandbox access to real cloud and AI tooling",
    "Industry-aligned curricula alongside the degree",
    "Verifiable certifications recognised by recruiters",
    "Capstone projects for a portfolio that stands out",
    "Better preparation for campus recruitment drives",
  ],
};

// NOTE: next-step wording is a draft. Confirm the process with the client.
const nextSteps = [
  { icon: PhoneCall, title: "Response within 24 hours", text: "Our institutional desk reviews your requirements and schedules a call." },
  { icon: Search, title: "Institutional needs audit", text: "We understand your programs, intake, existing labs and accreditation goals." },
  { icon: FileSignature, title: "MoU & lab blueprint", text: "You receive a tailored CoE proposal, lab blueprint and draft MoU." },
  { icon: Rocket, title: "Lab setup & faculty enablement", text: "We provision the labs, train your faculty and launch the first cohort." },
];

export default function CoePage() {
  return (
    <>
      <PageHero
        eyebrow="Institutional Infrastructure & Innovation"
        title="Establish an Industry-Certified Center of Excellence (CoE) in Your Campus"
        highlight="Center of Excellence (CoE)"
        sub="Bring advanced Cloud, AI and DevOps labs, faculty enablement and joint certification programs to your institution, set up in about 8 weeks."
        primary={{ label: "Request Institutional Proposal", href: "#coe-proposal" }}
        secondary={{ label: "Talk to our CoE desk", href: "/contact?type=college" }}
        note="CoE frameworks are designed to support NBA, NAAC and AICTE industry-alignment criteria. Subject to authorized partnership status and approved branding."
        visual={<CoeHeroVisual />}
      />

      <div className="container-x">
        <StatsBand
          stats={[
            { value: "30+", label: "Academic Campuses Empowered" },
            { value: "500+", label: "Faculty Members Enabled" },
            { value: "15,000+", label: "Students Trained Annually" },
            { value: "100%", label: "Hands-on Sandbox Access" },
          ]}
        />
      </div>

      <Section id="pillars">
        <SectionHeading
          eyebrow="The framework"
          title={<>The Four Pillars of an <span className="text-gradient">Institutional CoE</span></>}
        />
        <PillarGrid
          items={[
            { icon: FlaskConical, title: "Advanced Lab Infrastructure", text: "Cloud, AI and DevOps lab environments with sandbox provisioning for every student." },
            { icon: Presentation, title: "Faculty Enablement (FDP)", text: "Structured faculty development so your own team can deliver industry-grade content." },
            { icon: BookOpenCheck, title: "Industry-Aligned Curricula", text: "Curricula mapped to current roles and technologies, integrated with your academic calendar." },
            { icon: Award, title: "Verifiable Certifications", text: "Joint institutional certifications that students can share and recruiters can verify." },
          ]}
        />
      </Section>

      <Section id="configurator" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Design your CoE"
          title={<>Configure your <span className="text-gradient">Center of Excellence</span></>}
          sub="Pick the lab focus areas and your intake. Watch the floor plan and certification tracks update."
        />
        <CoeConfigurator />
      </Section>

      <Section id="roadmap">
        <SectionHeading
          eyebrow="CoE Setup Roadmap"
          title={<>From audit to launch <span className="text-gradient">within 8 weeks</span></>}
        />
        <Steps
          steps={[
            { when: "Weeks 1–2", title: "Institutional Needs Audit" },
            { when: "Weeks 3–4", title: "Formal MoU & Lab Blueprint" },
            { when: "Weeks 5–6", title: "Lab Setup & Sandbox Provisioning" },
            { when: "Weeks 7–8", title: "Faculty Enablement Program" },
            { when: "Ongoing Semester", title: "Student Cohort Launch & Capstones" },
          ]}
        />
      </Section>

      <Section className="bg-surface-2/50">
        <SectionHeading eyebrow="Outcomes" title={<>Measurable <span className="text-gradient">Return on Investment</span></>} />
        <RoiToggle institution={roi.institution} students={roi.students} />
      </Section>

      <Section id="coe-proposal">
        <FormWithSteps
          sub="From your enquiry to a running Center of Excellence."
          steps={nextSteps}
          form={
            <LeadForm
              title="Request a Custom CoE Proposal & MoU Blueprint"
              sub="Tell us about your institution. Our CoE team will share a tailored proposal."
              to={site.email}
              subject="CoE Proposal Request"
              submitLabel="Submit Institutional CoE Inquiry"
              fields={[
                ...baseFields(),
                { name: "intake", label: "Estimated Annual Student Intake", type: "select", options: intakeOptions },
                { name: "note", label: "Specific Lab Focus / Requirement Note", type: "textarea" },
              ]}
            />
          }
        />
      </Section>

      <CtaBand
        title="Explore campus placement programs too"
        sub="Pair your CoE with bootcamps, mock interviews and faculty development for placement season."
        primary={{ label: "Campus Training & Placement", href: "/college-partnerships" }}
        secondary={{ label: "Contact us", href: "/contact?type=college" }}
      />
    </>
  );
}
