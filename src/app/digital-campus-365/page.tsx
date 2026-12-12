import type { Metadata } from "next";
import {
  Accessibility,
  BookOpen,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  Cloud,
  CloudCog,
  Compass,
  GitBranch,
  GraduationCap,
  Layers,
  LayoutGrid,
  Lightbulb,
  MonitorCog,
  Network,
  Presentation,
  Radar,
  RefreshCw,
  Route,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHero, CtaBand } from "@/components/blocks";
import { DcHeroVisual, EnvironmentVisual, FacultyVisual, LearningTimeline, StakeholderGrid } from "@/components/digital-campus/dc-visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { site } from "@/data/site";

/*
 * Copy source: "Digital Campus 365 – Integrated Digital Campus Programme | Public Website Content".
 * Client guidelines: position it as digital campus enablement (not a licensing offer); never publish
 * licensing details, account quantities, storage capacities, pricing, configuration or implementation
 * methodology. Licensing-related benefits stay "subject to applicable eligibility".
 * Status: pending client review before final implementation.
 */

export const metadata: Metadata = {
  title: "Digital Campus 365",
  description:
    "Digital Campus 365 by EduEncrafters: an integrated digital campus programme bringing together the Microsoft technology ecosystem, a three-year digital learning journey and faculty enablement.",
};

type Item = { icon: React.ElementType; title: string; text: string };

const pillars = [
  { id: "environment", n: "01", icon: Cloud, title: "Microsoft Digital Campus Environment", tagline: "Enabling a Microsoft-Powered Academic Ecosystem" },
  { id: "learning", n: "02", icon: BookOpenCheck, title: "Microsoft Digital Learning Programme", tagline: "Building Technology Skills Through Structured Learning" },
  { id: "faculty", n: "03", icon: Presentation, title: "Faculty Enablement Programme", tagline: "Empowering Educators Through Digital Technology" },
];

const envValues: Item[] = [
  { icon: Network, title: "Microsoft Technology Ecosystem", text: "Exposure to a comprehensive range of Microsoft technology solutions." },
  { icon: Building2, title: "Digital Campus Environment", text: "A technology-oriented approach to modern academic environments." },
  { icon: CloudCog, title: "Cloud-Powered Capabilities", text: "Access to relevant cloud-based productivity, communication and storage resources, subject to applicable eligibility." },
  { icon: Accessibility, title: "Digital Accessibility", text: "Promoting technology access across the academic community." },
  { icon: TrendingUp, title: "Institutional Digital Transformation", text: "Encouraging a progressive approach to campus technology adoption." },
];
const envBenefits = [
  "Strengthens the institution's digital campus proposition.",
  "Encourages technology adoption across the academic community.",
  "Promotes access to relevant digital resources.",
  "Supports an evolving technology-enabled academic environment.",
];

const learnValues: Item[] = [
  { icon: Route, title: "Three-Year Learning Framework", text: "A progressive learning journey aligned with academic progression." },
  { icon: BookOpen, title: "Microsoft Learn Integration", text: "Exposure to Microsoft's technology learning ecosystem." },
  { icon: GitBranch, title: "Curated Learning Pathways", text: "Organised learning opportunities across relevant technology domains." },
  { icon: Radar, title: "Emerging Technology Exposure", text: "Opportunities to explore Cloud, AI, Data and other evolving technologies." },
  { icon: Compass, title: "Flexible Learning", text: "Encouraging independent and self-paced learning." },
];
const studentBenefits = [
  "Progressive technology knowledge development.",
  "Exposure to relevant Microsoft learning resources.",
  "Opportunities to explore emerging technology domains.",
  "Greater familiarity with industry-relevant technologies.",
  "A foundation for continuous professional development.",
];
const learnInstBenefits = [
  "An additional technology learning proposition for students.",
  "Structured supplementary learning opportunities.",
  "Greater integration of digital learning resources.",
  "A progressive approach to technology-oriented education.",
];

const facultyValues: Item[] = [
  { icon: Lightbulb, title: "Faculty Technology Awareness", text: "Exposure to relevant Microsoft technologies and resources." },
  { icon: MonitorCog, title: "Digital Resource Utilisation", text: "Encouraging effective use of available digital resources." },
  { icon: Layers, title: "Academic Technology Integration", text: "Promoting technology-supported academic practices." },
  { icon: RefreshCw, title: "Continuous Development", text: "Encouraging ongoing technology learning and knowledge enhancement." },
  { icon: Sparkles, title: "Emerging Technology Awareness", text: "Opportunities to explore evolving technology domains." },
];
const facultyBenefits = [
  "Greater familiarity with Microsoft technologies.",
  "Exposure to digital productivity and collaboration resources.",
  "Opportunities for continuous technology learning.",
  "Awareness of emerging technology domains.",
  "Greater alignment with structured student learning pathways.",
];
const facultyInstBenefits = [
  "Encourages a technology-oriented academic culture.",
  "Promotes faculty engagement with digital resources.",
  "Supports technology adoption across academic departments.",
  "Strengthens the institution's digital learning ecosystem.",
];

const why: Item[] = [
  { icon: LayoutGrid, title: "Integrated Digital Ecosystem", text: "Connecting the Microsoft technology environment, student learning and faculty enablement." },
  { icon: Route, title: "Structured Learning Progression", text: "A three-year learning framework designed around the academic journey." },
  { icon: Network, title: "Microsoft Technology Exposure", text: "Promoting access to relevant Microsoft technologies and learning resources." },
  { icon: GraduationCap, title: "Student-Centric Development", text: "Encouraging continuous technology learning and exposure to emerging domains." },
  { icon: Users, title: "Faculty Empowerment", text: "Promoting digital awareness and technology adoption among educators." },
  { icon: TrendingUp, title: "Institutional Digital Advancement", text: "Encouraging institutions to embrace evolving digital education practices." },
];

function ValueGrid({ items }: { items: Item[] }) {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2">
      {items.map((v, i) => (
        <StaggerItem key={v.title} className={items.length % 2 && i === items.length - 1 ? "sm:col-span-2" : ""}>
          <div className="group flex h-full items-start gap-4 rounded-3xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_50px_-28px_rgb(var(--glow)/0.6)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand-gradient group-hover:text-white">
              <v.icon className="size-5" />
            </span>
            <div>
              <h4 className="font-display font-bold leading-snug">{v.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
            </div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

function BenefitCard({ title, items, tone = "plain" }: { title: string; items: string[]; tone?: "plain" | "brand" }) {
  const brand = tone === "brand";
  return (
    <div className={`relative h-full overflow-hidden rounded-3xl p-7 ${brand ? "bg-brand-gradient animate-gradient text-white shadow-[0_30px_60px_-30px_rgb(var(--glow)/0.8)]" : "border border-line bg-surface"}`}>
      {brand && <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/10" />}
      <h4 className="relative font-display text-lg font-bold">{title}</h4>
      <ul className="relative mt-5 space-y-3">
        {items.map((t) => (
          <li key={t} className={`flex gap-3 text-sm leading-relaxed ${brand ? "text-white/90" : "text-muted"}`}>
            <CheckCircle2 className={`mt-0.5 size-5 shrink-0 ${brand ? "text-white" : "text-brand"}`} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Heading block for a pillar: big number, icon, title, tagline and intro. */
function PillarHead({ n, icon: Icon, title, tagline, children, center }: { n: string; icon: React.ElementType; title: string; tagline: string; children: React.ReactNode; center?: boolean }) {
  return (
    <Reveal>
      <div className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float">
          <Icon className="size-7" />
        </span>
        <span className="font-display text-5xl font-extrabold text-brand/20">{n}</span>
      </div>
      <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand">Pillar {n}</div>
      <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 font-display text-lg font-semibold text-fg/80">{tagline}</p>
      <div className="mt-4 space-y-3 leading-relaxed text-muted">{children}</div>
    </Reveal>
  );
}

export default function DigitalCampusPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital Campus 365 · An Integrated Digital Campus Programme"
        title="Transforming Campuses into Digitally Empowered Learning Ecosystems"
        highlight="Digitally Empowered"
        sub="Digital Campus 365 by EduEncrafters is an integrated digital campus programme designed to help educational institutions embrace technology, encourage progressive learning and promote faculty development."
        primary={{ label: "Enquire About Digital Campus 365", href: "#enquire" }}
        secondary={{ label: "Explore the Three Pillars", href: "#pillars" }}
        badges={["Build a Smarter Campus", "Enable Better Learning", "Empower Future-Ready Talent"]}
        note="Combining the Microsoft technology ecosystem, structured digital learning pathways and faculty enablement, Digital Campus 365 brings together the essential elements of a technology-enabled academic environment."
        visual={<DcHeroVisual />}
      />

      {/* three pillars overview */}
      <Section id="pillars" className="bg-surface-2/50">
        <SectionHeading eyebrow="Our Three Pillars" title={<>One programme, <span className="text-gradient">three integrated pillars</span></>} />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <StaggerItem key={p.id}>
              <a href={`#${p.id}`} className="spin-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(var(--glow)/0.45)]">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg">
                    <p.icon className="size-6" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-line transition-colors group-hover:text-brand/25">{p.n}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.tagline}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-brand">Explore pillar →</span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* pillar 1 */}
      <Section id="environment">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <PillarHead n="01" icon={Cloud} title="Microsoft Digital Campus Environment" tagline="Enabling a Microsoft-Powered Academic Ecosystem">
            <p>Create a technology-enabled campus environment with access to relevant Microsoft technologies, digital resources and cloud-based capabilities.</p>
            <p>Digital Campus 365 promotes an integrated approach to institutional technology adoption, helping educational institutions embrace a digitally connected academic ecosystem.</p>
          </PillarHead>
          <Reveal delay={0.1}>
            <EnvironmentVisual />
          </Reveal>
        </div>
        <h3 className="mt-14 font-display text-xl font-bold">What Makes It Valuable</h3>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <ValueGrid items={envValues} />
          <Reveal delay={0.1}>
            <BenefitCard title="Institutional Benefits" items={envBenefits} tone="brand" />
          </Reveal>
        </div>
      </Section>

      {/* pillar 2 */}
      <Section id="learning" className="bg-surface-2/50">
        <div className="mx-auto max-w-3xl text-center">
          <PillarHead center n="02" icon={BookOpenCheck} title="Microsoft Digital Learning Programme" tagline="Building Technology Skills Through Structured Learning">
            <p>
              Technology is constantly evolving. Students need opportunities to explore emerging technologies and progressively strengthen their
              knowledge. Microsoft Digital Learning Programme introduces a structured three-year technology learning journey through Microsoft
              Learn and curated learning pathways.
            </p>
            <p>The framework encourages students to progress from foundational concepts to intermediate and advanced technology learning.</p>
          </PillarHead>
        </div>
        <h3 className="mt-14 text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-muted">The Three-Year Learning Journey</h3>
        <LearningTimeline />
        <h3 className="mt-16 font-display text-xl font-bold">What Makes It Valuable</h3>
        <div className="mt-5">
          <ValueGrid items={learnValues} />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <BenefitCard title="Student Benefits" items={studentBenefits} tone="brand" />
          </Reveal>
          <Reveal delay={0.1}>
            <BenefitCard title="Institutional Benefits" items={learnInstBenefits} />
          </Reveal>
        </div>
      </Section>

      {/* pillar 3 */}
      <Section id="faculty">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal delay={0.1} className="order-2 lg:order-1">
            <FacultyVisual />
          </Reveal>
          <div className="order-1 lg:order-2">
            <PillarHead n="03" icon={Presentation} title="Faculty Enablement Programme" tagline="Empowering Educators Through Digital Technology">
              <p>
                Faculty members play an important role in shaping the future of education. The Faculty Enablement Programme encourages educators to
                embrace digital technologies, explore relevant Microsoft resources and incorporate technology-enabled practices into academic
                environments.
              </p>
              <p>The focus is on promoting digital awareness, technology adoption and continuous faculty development.</p>
            </PillarHead>
          </div>
        </div>
        <h3 className="mt-14 font-display text-xl font-bold">What Makes It Valuable</h3>
        <div className="mt-5">
          <ValueGrid items={facultyValues} />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <BenefitCard title="Faculty Benefits" items={facultyBenefits} tone="brand" />
          </Reveal>
          <Reveal delay={0.1}>
            <BenefitCard title="Institutional Benefits" items={facultyInstBenefits} />
          </Reveal>
        </div>
      </Section>

      {/* why */}
      <Section id="why" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Why Digital Campus 365?"
          title={<>One Programme. Three Integrated Pillars. <span className="text-gradient">A Progressive Digital Campus.</span></>}
          sub="Digital Campus 365 brings together technology, learning and faculty enablement under one institutional framework."
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <StaggerItem key={w.title}>
              <div className="spin-border group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float" style={{ animationDelay: `${-i * 1.1}s` }}>
                    <w.icon className="size-6" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-line transition-colors group-hover:text-brand/25">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* who benefits */}
      <Section id="who">
        <SectionHeading eyebrow="Who Benefits from Digital Campus 365?" title={<>Value for <span className="text-gradient">every stakeholder</span></>} sub="Hover or tap a stakeholder to see the value proposition." />
        <StakeholderGrid />
      </Section>

      {/* enquiry */}
      <Section id="enquire" className="bg-surface-2/50">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Building the Future of Digital Education</div>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Let&apos;s Build a <span className="text-gradient">Digitally Empowered Campus</span> Together.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              The future of education requires more than access to technology. It requires an ecosystem that encourages technology adoption,
              continuous learning and academic engagement.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Digital Campus 365 brings these elements together through an integrated institutional programme designed for the evolving needs of
              higher education.
            </p>
            <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">For institutional decision-makers</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["College Management", "Principals", "Directors", "Institutional Leadership"].map((t) => (
                  <span key={t} className="rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <LeadForm
              title="Enquire About Digital Campus 365"
              sub="Share a few details and our institutional team will get in touch to discuss the programme."
              to={site.email}
              subject="Digital Campus 365 Enquiry"
              submitLabel="Enquire About Digital Campus 365"
              fields={[
                ...baseFields(),
                { name: "interest", label: "Pillar of Interest", type: "select", options: [...pillars.map((p) => p.title), "The complete programme"] },
                { name: "message", label: "Message (optional)", type: "textarea", full: true },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Digital Campus 365"
        title="Build a Smarter Campus. Enable Better Learning. Empower Future-Ready Talent."
        primary={{ label: "Enquire About Digital Campus 365", href: "#enquire" }}
        secondary={{ label: "Contact Us", href: "/contact?type=college" }}
      />
    </>
  );
}
