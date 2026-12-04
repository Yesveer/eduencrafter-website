import type { Metadata } from "next";
import { Award, BookOpenCheck, CheckCircle2, FlaskConical, GraduationCap, Presentation, School } from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { Section, SectionHeading } from "@/components/ui";
import { Steps } from "@/components/steps";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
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
        stats={[
          { value: "30+", label: "Academic Campuses Empowered" },
          { value: "500+", label: "Faculty Members Enabled" },
          { value: "15,000+", label: "Students Trained Annually" },
          { value: "100%", label: "Hands-on Sandbox Access" },
        ]}
      />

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

      <Section className="bg-surface-2/50">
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

      <Section>
        <SectionHeading eyebrow="Outcomes" title={<>Measurable <span className="text-gradient">Return on Investment</span></>} />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            { icon: School, title: "Benefits for the Institution", items: roi.institution },
            { icon: GraduationCap, title: "Benefits for Students", items: roi.students },
          ].map((b) => (
            <StaggerItem key={b.title}>
              <div className="spin-border h-full rounded-3xl border border-line bg-surface p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white"><b.icon className="size-6" /></span>
                  <h3 className="font-display text-xl font-bold">{b.title}</h3>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {b.items.map((t) => (
                    <li key={t} className="flex gap-3 text-muted">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section className="pt-0">
        <Reveal>
          <LeadForm
            id="coe-proposal"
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
        </Reveal>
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
