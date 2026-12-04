import type { Metadata } from "next";
import { BarChart3, Repeat, Rocket, Sparkles } from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { Section, SectionHeading } from "@/components/ui";
import { Steps } from "@/components/steps";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { Reveal } from "@/components/motion";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Corporate Solutions",
  description: "Fresh-hire onboarding, lateral role transitions, skill-gap analytics and AI strategy masterclasses for engineering teams.",
};

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Workforce Transformation"
        title="Future-Proof Your Engineering Teams with Corporate Solutions"
        highlight="Engineering Teams"
        sub="Custom upskilling, onboarding and benchmarking programs co-designed around your stack, delivered by practitioners and measured by outcomes."
        primary={{ label: "Schedule Corporate Consultation", href: "#corporate-rfp" }}
        secondary={{ label: "Explore Upskilling Tracks", href: "/courses" }}
        stats={[
          { value: "65%", label: "Faster Developer Time-to-Productivity" },
          { value: "40+", label: "Global Enterprises Upskilled" },
          { value: "100%", label: "Enterprise Stack Customization" },
          { value: "4.9 / 5", label: "Executive L&D Net Promoter Score" },
        ]}
      />

      <Section id="solutions">
        <SectionHeading eyebrow="Enterprise Tracks" title={<>Four Strategic <span className="text-gradient">Workforce Solutions</span></>} />
        <PillarGrid
          cols={2}
          items={[
            {
              icon: Rocket,
              tag: "Enterprise Track",
              title: "Fresh-Hire Onboarding Bootcamps",
              text: "From campus graduates to productive software engineers in 4–6 weeks.",
              bullets: ["Stack-specific onboarding curriculum", "Hands-on sandbox projects", "Weekly progress benchmarks", "Manager-ready readiness reports"],
            },
            {
              icon: Repeat,
              tag: "Enterprise Track",
              title: "Lateral Role-Transition Programs",
              text: "Move experienced engineers into Cloud, DevOps, Data or AI roles.",
              bullets: ["Role-mapped learning paths", "Practitioner-led live sessions", "Real-world capstones", "Competency sign-off"],
            },
            {
              icon: BarChart3,
              tag: "Enterprise Track",
              title: "Workforce Skill Gap Audits & Analytics",
              text: "Benchmark your teams and find exactly where to invest in training.",
              bullets: ["Proctored skill benchmarking", "Team and individual gap reports", "Prioritised training roadmap", "Re-assessment to measure progress"],
            },
            {
              icon: Sparkles,
              tag: "Enterprise Track",
              title: "Executive & Architect AI Strategy Masterclasses",
              text: "Help leaders and architects make sound AI adoption decisions.",
              bullets: ["Generative AI landscape briefings", "Architecture and governance patterns", "Use-case prioritisation workshops", "Adoption roadmap"],
            },
          ]}
        />
      </Section>

      <Section className="bg-surface-2/50">
        <SectionHeading eyebrow="Engagement Model" title={<>How we work <span className="text-gradient">with your teams</span></>} />
        <Steps
          steps={[
            { tag: "Milestone Verified", title: "Discovery & Tech Stack Audit" },
            { tag: "Milestone Verified", title: "Custom Curriculum Co-Design" },
            { tag: "Milestone Verified", title: "Practitioner-Led Sandbox Delivery" },
            { tag: "Milestone Verified", title: "Milestone Capstones & Manager Analytics" },
          ]}
        />
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title={<>Questions from <span className="text-gradient">L&amp;D leaders</span></>} />
        {/* NOTE: answers are drafts. Review with the client before going live. */}
        <Faq
          items={[
            { q: "Can the training be customized to our internal enterprise codebase and tools?", a: "Yes. The discovery audit maps your stack, tools and coding standards, and the curriculum and capstones are co-designed around them." },
            { q: "What delivery formats are supported for distributed teams?", a: "Live online cohorts, on-site sessions and blended formats, with cloud sandboxes so every engineer gets the same hands-on environment wherever they are." },
            { q: "How do you evaluate candidate progress during fresh-hire onboarding?", a: "Through milestone capstones and proctored benchmark assessments, with dashboards that give managers individual and cohort-level progress." },
          ]}
        />
      </Section>

      <Section className="pt-0">
        <Reveal>
          <LeadForm
            id="corporate-rfp"
            title="Request a Custom Corporate Training Proposal"
            sub="Share your goals. We aim to respond with an execution plan within 24 hours."
            to={site.email}
            subject="Enterprise Training RFP"
            submitLabel="Submit Enterprise Training RFP"
            fields={[
              ...baseFields("Company / Organization Name").map((f) =>
                f.name === "email" ? { ...f, label: "Official Corporate Work Email" } : f.name === "role" ? { ...f, label: "Your Designation (e.g. VP / CTO / L&D Head)" } : f,
              ),
              { name: "team", label: "Estimated Team Size for Upskilling", type: "select", options: ["10 – 25", "26 – 50", "51 – 100", "101 – 200", "200+ Engineers (Enterprise)"] },
              { name: "goals", label: "Technical Stack, Goals & Target Timeline", type: "textarea" },
            ]}
          />
        </Reveal>
      </Section>

      <CtaBand
        title="Benchmark your workforce before you train it"
        primary={{ label: "Explore the Assessment Platform", href: "/assessment-platform" }}
        secondary={{ label: "Contact our enterprise desk", href: "/contact?type=corporate" }}
      />
    </>
  );
}
