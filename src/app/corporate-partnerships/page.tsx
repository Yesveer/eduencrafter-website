import type { Metadata } from "next";
import { Check, FileSignature, Handshake, PhoneCall, Rocket, X } from "lucide-react";
import { CtaBand, Marquee, PageHero, StatsBand } from "@/components/blocks";
import { Section, SectionHeading } from "@/components/ui";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { site } from "@/data/site";
import { FormWithSteps } from "@/components/form-section";
import { DashboardVisual } from "@/components/corporate/dashboard-visual";
import { SectionNav } from "@/components/corporate/section-nav";
import { Journey } from "@/components/corporate/journey";
import { SolutionsTabs } from "@/components/corporate/solutions-tabs";
import { DomainTracks } from "@/components/corporate/domain-tracks";
import { IndustryTailor } from "@/components/corporate/industry-tailor";
import { Formats } from "@/components/corporate/formats";
import { RoiCalculator } from "@/components/corporate/roi-calculator";

export const metadata: Metadata = {
  title: "Corporate Solutions",
  description:
    "Enterprise upskilling co-designed around your stack: onboarding bootcamps, role transitions, skill-gap analytics and AI strategy, delivered by practitioners and measured by outcomes.",
};

const navItems = [
  { id: "how-we-work", label: "How we work" },
  { id: "solutions", label: "Solutions" },
  { id: "domains", label: "Domains" },
  { id: "industries", label: "Industries" },
  { id: "formats", label: "Delivery" },
  { id: "roi", label: "ROI calculator" },
  { id: "why-us", label: "Why us" },
  { id: "faq", label: "FAQ" },
  { id: "corporate-rfp", label: "Get a proposal" },
];

const compare = [
  { k: "Curriculum", them: "Generic, catalogue courses", us: "Co-designed around your stack and codebase" },
  { k: "Starting point", them: "Everyone starts from module 1", us: "Proctored baseline maps each engineer's gaps" },
  { k: "Faculty", them: "Full-time trainers", us: "Working engineers and architects" },
  { k: "Practice", them: "Slides and demos", us: "Cloud sandboxes and real capstones" },
  { k: "Proof of skill", them: "Attendance certificates", us: "Proctored re-assessment and verifiable credentials" },
  { k: "Visibility", them: "End-of-program feedback form", us: "Live manager dashboard and before/after report" },
];

const nextSteps = [
  { icon: PhoneCall, title: "Response within 24 hours", text: "Our enterprise desk reviews your goals and sets up a call." },
  { icon: FileSignature, title: "NDA & discovery call", text: "We sign an NDA and walk through your stack, roles and timelines." },
  { icon: Handshake, title: "Execution plan & proposal", text: "You receive a skill-audit plan, curriculum outline and commercials." },
  { icon: Rocket, title: "Pilot cohort", text: "Start with a pilot team, measure the results, then scale." },
];

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Workforce Transformation"
        title="Future-Proof Your Engineering Teams with Corporate Solutions"
        highlight="Engineering Teams"
        sub="Custom upskilling, onboarding and benchmarking programs co-designed around your stack, delivered by practitioners and measured by outcomes your managers can see."
        primary={{ label: "Schedule Corporate Consultation", href: "#corporate-rfp" }}
        secondary={{ label: "See how we work", href: "#how-we-work" }}
        badges={["Built on your stack", "Practitioner faculty", "Proctored proof of skill", "Manager analytics"]}
        visual={<DashboardVisual />}
      />

      <div className="container-x pb-4">
        <StatsBand
          stats={[
            { value: "65%", label: "Faster Developer Time-to-Productivity" },
            { value: "40+", label: "Global Enterprises Upskilled" },
            { value: "100%", label: "Enterprise Stack Customization" },
            { value: "4.9 / 5", label: "Executive L&D Net Promoter Score" },
          ]}
        />
        <Marquee
          label="Enterprise tracks across"
          items={["Cloud", "DevOps & SRE", "Generative AI", "Machine Learning", "Data Engineering", "Cybersecurity", "Full Stack", "IoT", "Robotics", "Embedded Systems", "Platform Engineering", "MLOps"]}
        />
      </div>

      <SectionNav items={navItems} />

      <Section id="how-we-work">
        <SectionHeading
          eyebrow="How we work"
          title={<>From skill gap to <span className="text-gradient">measurable impact</span> in 5 phases</>}
          sub="Every engagement follows the same transparent path, with clear deliverables at each phase. Watch the walkthrough or click any phase."
        />
        <Journey />
      </Section>

      <Section id="solutions" className="bg-surface-2/50">
        <SectionHeading eyebrow="Enterprise Tracks" title={<>Four Strategic <span className="text-gradient">Workforce Solutions</span></>} sub="Pick one, or combine them into a year-long capability program." />
        <SolutionsTabs />
      </Section>

      <Section id="domains">
        <SectionHeading
          eyebrow="Training domains"
          title={<>Deep expertise across <span className="text-gradient">8 technology domains</span></>}
          sub="Every domain comes with hands-on labs, sample topics below, and capstones tailored to your stack."
        />
        <DomainTracks />
      </Section>

      <Section id="industries" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Industry tailoring"
          title={<>Programs shaped for <span className="text-gradient">your industry</span></>}
          sub="Same rigour, different context. See how a program changes for each sector."
        />
        <IndustryTailor />
      </Section>

      <Section id="formats">
        <SectionHeading eyebrow="Delivery formats" title={<>Train the way your <span className="text-gradient">teams work</span></>} sub="Online, on-site, hybrid or self-paced, always with the same hands-on sandboxes." />
        <Formats />
      </Section>

      <Section id="roi" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="ROI calculator"
          title={<>Estimate the value of <span className="text-gradient">faster ramp-up</span></>}
          sub="See what shortening ramp-up time could be worth for your teams."
        />
        <RoiCalculator />
      </Section>

      <Section id="why-us">
        <SectionHeading eyebrow="Why EduEncrafters" title={<>Not another <span className="text-gradient">training vendor</span></>} />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface">
            <div className="grid grid-cols-[1fr_1fr] border-b border-line text-sm font-bold sm:grid-cols-[180px_1fr_1fr]">
              <div className="hidden p-5 text-muted sm:block" />
              <div className="p-5 text-muted">Typical training vendor</div>
              <div className="bg-brand/8 p-5 text-brand">EduEncrafters</div>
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
        <SectionHeading eyebrow="FAQ" title={<>Questions from <span className="text-gradient">L&amp;D leaders</span></>} />
        {/* NOTE: answers are drafts. Review with the client before going live. */}
        <Faq
          items={[
            { q: "Can the training be customized to our internal enterprise codebase and tools?", a: "Yes. The discovery audit maps your stack, tools and coding standards, and the curriculum, sandboxes and capstones are co-designed around them." },
            { q: "What delivery formats are supported for distributed teams?", a: "Live online cohorts, on-site sessions and blended formats, with cloud sandboxes so every engineer gets the same hands-on environment wherever they are." },
            { q: "How do you evaluate candidate progress during fresh-hire onboarding?", a: "Through milestone capstones and proctored benchmark assessments, with dashboards that give managers individual and cohort-level progress." },
            { q: "What team size do you work with?", a: "From a focused pilot team to large multi-cohort programs. Most engagements start with a pilot cohort and scale once results are measured." },
            { q: "How long does it take to launch a program?", a: "Discovery and co-design typically take one to two weeks, after which delivery can begin. Timelines depend on your scope and calendar." },
            { q: "How is our code and data protected?", a: "We sign an NDA before discovery, and labs run in isolated sandboxes. We only use the internal material you approve for training." },
            { q: "How is pricing structured?", a: "Pricing depends on scope, team size, format and duration. You receive a detailed proposal with commercials after the discovery call." },
          ]}
        />
      </Section>

      <Section id="corporate-rfp">
        <FormWithSteps
          sub="A clear path from your first message to a pilot cohort."
          steps={nextSteps}
          form={
            <LeadForm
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
          }
        />
      </Section>

      <CtaBand
        title="Benchmark your workforce before you train it"
        sub="Start with a proctored skill audit and see exactly where your teams stand."
        primary={{ label: "Explore the Assessment Platform", href: "/assessment-platform" }}
        secondary={{ label: "Contact our enterprise desk", href: "/contact?type=corporate" }}
      />
    </>
  );
}
