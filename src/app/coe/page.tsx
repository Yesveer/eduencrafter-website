import type { Metadata } from "next";
import { BookOpenCheck, Building2, FlaskConical, Hammer, Info, Lightbulb, Presentation, Rocket, Target, Users } from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { CoeTechVisual } from "@/components/coe/coe-tech-visual";
import { coeAreas } from "@/data/coe";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { intakeOptions, site } from "@/data/site";

/*
 * Copy source: "EduEncrafters – Website Content – 9 Dec", sections 3A (Centre of Excellence) and 5
 * (Centre of Excellence – Technology & Innovation). Earlier copy that went beyond the approved content
 * (8-week setup roadmap, next-step process, accreditation and certification claims, lab configurator)
 * was removed in line with the client's confidentiality guideline; it remains in git history and the
 * unused components stay in src/components/coe/coe-visuals.tsx.
 */

export const metadata: Metadata = {
  title: "Centre of Excellence (CoE)",
  description:
    "Industry-oriented Centres of Excellence for educational institutions: technology-focused learning environments that connect academic learning with practical technology applications.",
};

const philosophy = [
  { icon: Building2, title: "Technology-oriented learning environments." },
  { icon: BookOpenCheck, title: "Industry-relevant curriculum and learning pathways." },
  { icon: Hammer, title: "Hands-on exercises and practical exposure." },
  { icon: Presentation, title: "Faculty development and enablement." },
  { icon: FlaskConical, title: "Project-based learning." },
  { icon: Lightbulb, title: "Technology awareness and innovation initiatives." },
  { icon: Rocket, title: "Opportunities for professional skill development." },
];

export default function CoePage() {
  return (
    <>
      <PageHero
        eyebrow="Centre of Excellence – Technology & Innovation"
        title="Building the Technology Ecosystem of Tomorrow"
        highlight="Technology Ecosystem"
        sub="Industry-Oriented Centres of Excellence for Educational Institutions. EduEncrafters supports institutions in establishing technology-focused Centres of Excellence that connect academic learning with practical technology applications."
        primary={{ label: "Request Institutional Proposal", href: "#coe-proposal" }}
        secondary={{ label: "Key Technology Areas", href: "#technology-areas" }}
        note="Technology is reshaping industries, business models and professional roles. Educational institutions must continuously evolve their learning environments to prepare students for this transformation."
        visual={<CoeTechVisual />}
      />

      <Section id="pillars" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Our CoE Philosophy"
          title={<>What an EduEncrafters <span className="text-gradient">Centre of Excellence</span> stands for</>}
          sub="We support educational institutions in developing industry-oriented Centres of Excellence that promote technology education, practical learning and innovation."
        />
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.map((p, i) => (
            <StaggerItem key={p.title} className={i === philosophy.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="spin-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(var(--glow)/0.45)]">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float" style={{ animationDelay: `${-i * 1.1}s` }}>
                    <p.icon className="size-6" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-line transition-colors group-hover:text-brand/25">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold leading-snug">{p.title}</h3>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section id="technology-areas">
        <SectionHeading
          eyebrow="Technology & Institutional Development"
          title={<>Key <span className="text-gradient">technology areas</span></>}
          sub="Our CoE initiatives focus on emerging and industry-relevant technology domains."
        />
        <PillarGrid cols={4} items={coeAreas.map((a) => ({ icon: a.icon, title: a.label }))} />
        <Reveal className="mt-12">
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-4 overflow-hidden rounded-3xl bg-brand-gradient animate-gradient p-8 text-center text-white shadow-[0_30px_60px_-30px_rgb(var(--glow)/0.8)] sm:p-10">
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/10" />
            <span className="relative grid size-12 place-items-center rounded-2xl bg-white/20">
              <Target className="size-6" />
            </span>
            <div className="relative text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Our objective</div>
            <p className="relative font-display text-xl font-bold leading-snug sm:text-2xl">
              To create an environment where students and faculty can explore, learn and apply technologies relevant to the evolving digital economy.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section id="coe-proposal" className="bg-surface-2/50">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Centre of Excellence</div>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Connect academic learning with <span className="text-gradient">practical technology applications</span>.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Tell us about your institution and the technology areas you want to focus on. Our institutional team will get in touch to discuss a
              Centre of Excellence for your campus.
            </p>
            <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Users className="size-4 text-brand" /> For institutional decision-makers
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["College Management", "Principals & Directors", "Deans & HODs", "Academic Leaders"].map((t) => (
                  <span key={t} className="rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <LeadForm
              title="Request a Centre of Excellence Proposal"
              sub="Share a few details and our institutional team will get in touch."
              to={site.email}
              subject="CoE Proposal Request"
              submitLabel="Submit Institutional CoE Inquiry"
              fields={[
                ...baseFields(),
                { name: "intake", label: "Estimated Annual Student Intake", type: "select", options: intakeOptions },
                { name: "interest", label: "Technology Area of Interest", type: "select", options: [...coeAreas.map((a) => a.label), "Not sure yet"] },
                { name: "note", label: "Requirement Note (optional)", type: "textarea", full: true },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <p className="mx-auto flex max-w-4xl gap-3 rounded-2xl border border-line bg-surface-2/60 px-5 py-4 text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>
              The Centre of Excellence concept draws on established industry-academia collaboration approaches, including curriculum integration,
              experiential learning, faculty enablement and technology-based practical learning. It does not imply an existing IBM partnership or
              endorsement.
            </span>
          </p>
        </Reveal>
      </Section>

      <CtaBand
        title="Explore more for your campus"
        sub="Pair a Centre of Excellence with Placement & Industry Connect or Digital Campus 365."
        primary={{ label: "Placement & Industry Connect", href: "/placement-industry-connect" }}
        secondary={{ label: "Digital Campus 365", href: "/digital-campus-365" }}
      />
    </>
  );
}
